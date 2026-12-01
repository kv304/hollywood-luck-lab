"""Frozen later-period model stress test and exact default-logistic explanations.

Read research/later-period-protocol.md before running. Never selects models on
2014-15 outcomes and never changes the incumbent game's predictions.
"""
import collections
import hashlib
import json
from pathlib import Path
import numpy as np
from build_research import clean_rows, load_catalog, enrich, feature_rows, candidates, consistent_probabilities
from build_model import predict
from build_calibration import metrics, fit_mappings, base_predictions, bands

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/data'
KEYS=('1.0','2.5','5.0')
GROUPS=('Budget and release era','Genre and language','Release timing and metadata availability','Earlier credited-film history')
ARMS=('constant','budgetYear','withoutPeopleHistory','richerContext','calibrationCandidate')

def sigmoid(z):
    return 1/(1+np.exp(-np.clip(z,-40,40)))

def group_for(name):
    if name in ['Budget (log USD)','Release year']:return GROUPS[0]
    if name=='English language' or name.startswith('Genre: '):return GROUPS[1]
    if name in ['Metadata available','Release month (sin)','Release month (cos)']:return GROUPS[2]
    if name.startswith(('Director history','Lead cast history','Production company history')):return GROUPS[3]
    raise ValueError('Unmapped feature: '+name)

def to_rows(catalog):
    result=[]
    for c in catalog:
        if c['year'] in [2014,2015] and c['budget']>0 and c['gross']>0:
            result.append({'id':'tmdb-'+str(c['id']),'tmdb':c['id'],'title':c['title'],'year':c['year'],
                'budget':c['budget'],'gross':c['gross'],'multiple':c['gross']/c['budget'],
                'metadata':{k:c[k] for k in ['id','month','genres','language','companies','cast','directors']}})
    assert len({r['id'] for r in result})==len(result)
    return sorted(result,key=lambda r:(r['year'],r['tmdb']))

def project(matrix):
    return np.array([consistent_probabilities(row) for row in np.asarray(matrix)])

def gain_interval(y,before,after):
    delta=(np.asarray(before)-y)**2-(np.asarray(after)-y)**2
    rng=np.random.default_rng(502)
    draws=np.array([delta[rng.integers(0,len(delta),len(delta))].mean() for _ in range(2000)])
    return {'mean':float(delta.mean()),'low':float(np.quantile(draws,.025)),
        'high':float(np.quantile(draws,.975)),'resamples':2000,'seed':502,
        'meaning':'Positive favors the second model. Film-level resampling cannot correct sample selection, shared franchises, or time/source changes.'}

def explain_pipeline(pipeline,x,names,displayed):
    scaler=pipeline.named_steps['standardscaler'];clf=pipeline.named_steps['logisticregression']
    contribution=scaler.transform(x)*clf.coef_[0]
    intercept=float(clf.intercept_[0])
    paths=[]
    for i,terms in enumerate(contribution):
        z=intercept;steps=[]
        for group in GROUPS:
            amount=float(sum(terms[j] for j,n in enumerate(names) if group_for(n)==group))
            before=float(sigmoid(z));z+=amount;after=float(sigmoid(z))
            steps.append({'group':group,'logOddsContribution':amount,'before':before,'after':after})
        raw=float(sigmoid(z))
        paths.append({'referenceProbability':float(sigmoid(intercept)),
            'referenceLogOdds':intercept,'steps':steps,'rawProbability':raw,'displayedProbability':float(displayed[i]),
            'targetOrderAdjustment':float(displayed[i]-raw)})
    np.testing.assert_allclose([p['rawProbability'] for p in paths],pipeline.predict_proba(x)[:,1],atol=1e-12)
    return paths

def build():
    source_names=['movies.json','model-report.json','model-data.js','calibration-experiment.json']
    hashes={name:hashlib.sha256((OUT/name).read_bytes()).hexdigest() for name in source_names}
    protocol=ROOT/'research/later-period-protocol.md'
    report=json.loads((OUT/'model-report.json').read_text())
    calibration=json.loads((OUT/'calibration-experiment.json').read_text())
    game=json.loads((OUT/'movies.json').read_text())
    _,rows,_=clean_rows();catalog=load_catalog();enrich(rows,catalog)
    train=[r for r in rows if r['year']<=2008]
    later=to_rows(catalog)
    # Eligibility and reporting windows are fixed in the protocol before metrics.
    assert len(later)==256
    raw={arm:[] for arm in ARMS}
    default_model=default_names=default_game_x=None
    frozen_names={}
    for key in KEYS:
        threshold=float(key)
        x,names=feature_rows(train,catalog,threshold,history_limit=2008)
        xt,_=feature_rows(later,catalog,threshold,history_limit=2008)
        selected=report['enhancedModels'][key]['name'];frozen_names[key]=selected
        clf=candidates()[selected];clf.fit(x,[r['multiple']>=threshold for r in train])
        raw['richerContext'].append(clf.predict_proba(xt)[:,1])
        mask=np.array([not n.startswith(('Director history','Lead cast history')) for n in names])
        ablated=candidates()[selected];ablated.fit(x[:,mask],[r['multiple']>=threshold for r in train])
        raw['withoutPeopleHistory'].append(ablated.predict_proba(xt[:,mask])[:,1])
        raw['budgetYear'].append(predict(report['models'][key],later))
        raw['constant'].append(np.repeat(report['models'][key]['baseRate'],len(later)))
        parts=([r for r in rows if r['year']<=2004],[r for r in rows if 2005<=r['year']<=2008],later)
        pm,pt=base_predictions(parts,catalog,threshold,2004)
        maps=fit_mappings(pm,[r['multiple']>=threshold for r in parts[1]])
        raw['calibrationCandidate'].append(maps[calibration['thresholds'][key]['selected']](pt))
        if key=='2.5':
            default_model,default_names=clf,names
            default_game_x,_=feature_rows(game,catalog,threshold,history_limit=2008)
            np.testing.assert_allclose(clf.predict_proba(default_game_x)[:,1],[r['rawProbabilities'][key] for r in game],atol=1e-8)
    predictions={arm:project(np.array(values).T) for arm,values in raw.items()}
    financial_coverage={str(year):{'catalog':sum(c['year']==year for c in catalog),
        'included':sum(r['year']==year for r in later)} for year in [2014,2015]}
    for count in financial_coverage.values():count['excludedMissingFinances']=count['catalog']-count['included']
    audit={'version':1,'date':'2026-12-01','protocolSha256':hashlib.sha256(protocol.read_bytes()).hexdigest(),
        'incumbentSha256':hashes,'status':'Later-period cross-source stress test; existing game predictions unchanged',
        'cohort':{'years':[2014,2015],'n':len(later),'financialCoverage':financial_coverage,
            'rule':'All catalog films in 2014-15 with positive reported budget and gross; unique TMDB identifiers.',
            'source':'TMDB 5000 publisher snapshot, already used in the career explorer. Financial outcomes differ in source from the original FiveThirtyEight sample.'},
        'modelNames':frozen_names,'models':{
            'constant':{'label':'Same chance for every film','baseEnd':2008},
            'budgetYear':{'label':'Budget + year','baseEnd':2008},
            'withoutPeopleHistory':{'label':'Context without earlier cast/director history','baseEnd':2008},
            'richerContext':{'label':'Current richer context','baseEnd':2008},
            'calibrationCandidate':{'label':'Earlier calibrated candidate','baseEnd':2004,'mappingYears':[2005,2008]}},
        'thresholds':{},'limitations':[
            'The catalog was already explored as career data. These are new modeling test rows, not an untouched external source.',
            'The evaluation changes both time period and financial source. Differences cannot be attributed to time alone.',
            '198 of the 454 catalog rows in the chosen years lack positive financial fields; included films are selective.',
            'Final credits, release timing, budgets, and grosses were assembled retrospectively, not at a greenlight decision.',
            'Ablation measures predictive information in this pipeline, not the causal value of star casting or talent.',
            'No timestamped expert forecasts were collected. This is not a test of expert ability.',
            'No model is promoted or tuned on this new cohort in this iteration. A genuinely independent source remains future work.'],
        'references':['https://scikit-learn.org/stable/common_pitfalls.html','https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html']}
    for j,key in enumerate(KEYS):
        y=np.array([r['multiple']>=float(key) for r in later],dtype=int)
        audit['thresholds'][key]={'observedRate':float(y.mean()),'hits':int(y.sum()),
            'evaluation':{arm:metrics(y,values[:,j]) for arm,values in predictions.items()},
            'calibration':{arm:bands(values[:,j],y) for arm,values in predictions.items()},
            'richerVsConstant':gain_interval(y,predictions['constant'][:,j],predictions['richerContext'][:,j]),
            'peopleHistoryIncrement':gain_interval(y,predictions['withoutPeopleHistory'][:,j],predictions['richerContext'][:,j])}
    audit['predictions']=[{k:r[k] for k in ['id','tmdb','title','year','budget','gross','multiple']}|
        {'probabilities':{arm:{key:round(float(values[i,j]),8) for j,key in enumerate(KEYS)} for arm,values in predictions.items()}}
        for i,r in enumerate(later)]
    paths=explain_pipeline(default_model,default_game_x,default_names,[r['probabilities']['2.5'] for r in game])
    audit['explanationMethod']={'target':'2.5','model':report['enhancedModels']['2.5']['name'],'baseEnd':2008,
        'reference':'All standardized inputs set to their training means, giving the fitted intercept. This synthetic reference is not a real film or the constant training-set rate.',
        'calculation':'Add coefficient × standardized input contributions in log-odds, then apply the logistic function. Displayed probability steps depend on group order.',
        'caveat':'Fitted associations, not causal effects. Separate target-order adjustment explains any difference between raw and game probabilities.',
        'groups':list(GROUPS),'features':default_names,
        'coefficients':default_model.named_steps['logisticregression'].coef_[0].tolist(),
        'intercept':float(default_model.named_steps['logisticregression'].intercept_[0]),
        'trainingMean':default_model.named_steps['standardscaler'].mean_.tolist(),
        'trainingScale':default_model.named_steps['standardscaler'].scale_.tolist()}
    audit['explanations']={r['id']:p for r,p in zip(game,paths)}
    (OUT/'model-audit.json').write_text(json.dumps(audit,indent=2,allow_nan=False)+'\n')
    browser={k:v for k,v in audit.items() if k not in ['predictions']}
    (OUT/'model-audit-data.js').write_text('window.ModelAudit = '+json.dumps(browser,separators=(',',':'),allow_nan=False)+';\n')
    for name,expected in hashes.items():assert hashlib.sha256((OUT/name).read_bytes()).hexdigest()==expected
    print('Later-period cohort:',len(later),financial_coverage,flush=True)
    for arm,value in audit['thresholds']['2.5']['evaluation'].items():print(arm,value,flush=True)
    inception=next(r for r in game if r['title']=='Inception')
    print('Inception reconstruction:',json.dumps(audit['explanations'][inception['id']]),flush=True)

if __name__=='__main__':build()
