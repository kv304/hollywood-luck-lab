"""Separate chronological calibration experiment; never rewrites the incumbent model.

Select mapping: base <=2000, mapping 2001-04, selection 2005-08.
Evaluate selected mapping: base <=2004, mapping 2005-08, test 2009-13.
The reused historical test is descriptive, not a new external benchmark.
"""
import hashlib
import json
from pathlib import Path
import numpy as np
from sklearn.isotonic import IsotonicRegression
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from build_research import clean_rows, load_catalog, enrich, feature_rows, consistent_probabilities

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/data'
METHODS=('Unchanged estimate','Sigmoid mapping','Isotonic mapping')
KEYS=('1.0','2.5','5.0')

def metrics(outcomes,probabilities):
    y=np.asarray(outcomes,dtype=float);p=np.asarray(probabilities,dtype=float)
    safe=np.clip(p,1e-15,1-1e-15)
    return {'brier':float(np.mean((p-y)**2)),
        'logLoss':float(-np.mean(y*np.log(safe)+(1-y)*np.log(1-safe))),
        'accuracy':float(np.mean((p>=.5)==y))}

def logit(p):
    p=np.clip(np.asarray(p,dtype=float),1e-6,1-1e-6)
    return np.log(p/(1-p)).reshape(-1,1)

def fit_mappings(probabilities,outcomes):
    p=np.asarray(probabilities,dtype=float);y=np.asarray(outcomes,dtype=int)
    if len(p)!=len(y) or len(p)==0 or len(np.unique(y))<2:raise ValueError('Calibration requires aligned probabilities and both outcome classes.')
    sigmoid=LogisticRegression(C=1,max_iter=2000).fit(logit(p),y)
    isotonic=IsotonicRegression(out_of_bounds='clip').fit(p,y)
    return {'Unchanged estimate':lambda values:np.asarray(values,dtype=float),
        'Sigmoid mapping':lambda values:sigmoid.predict_proba(logit(values))[:,1],
        'Isotonic mapping':lambda values:isotonic.predict(values)}

def select_mapping(mappings,validation_probabilities,validation_outcomes):
    results={name:metrics(validation_outcomes,fn(validation_probabilities)) for name,fn in mappings.items()}
    return min(results,key=lambda name:results[name]['brier']),results

def partition(rows,base_end,mapping_end,evaluation_end):
    return ([r for r in rows if r['year']<=base_end],
        [r for r in rows if base_end<r['year']<=mapping_end],
        [r for r in rows if mapping_end<r['year']<=evaluation_end])

def base_predictions(parts,catalog,threshold,base_end):
    base,mapping,evaluation=parts
    x,_=feature_rows(base,catalog,threshold,history_limit=base_end)
    xm,_=feature_rows(mapping,catalog,threshold,history_limit=base_end)
    xe,_=feature_rows(evaluation,catalog,threshold,history_limit=base_end)
    clf=make_pipeline(StandardScaler(),LogisticRegression(C=.1,max_iter=2000))
    clf.fit(x,[r['multiple']>=threshold for r in base])
    return clf.predict_proba(xm)[:,1],clf.predict_proba(xe)[:,1]

def bands(p,y):
    result=[]
    for i in range(5):
        mask=(p>=i/5)&((p<(i+1)/5) if i<4 else p<=1)
        if mask.any():result.append({'low':i/5,'high':(i+1)/5,'n':int(mask.sum()),'predicted':float(p[mask].mean()),'observed':float(y[mask].mean())})
    return result

def build():
    incumbent={name:hashlib.sha256((OUT/name).read_bytes()).hexdigest() for name in ['movies.json','model-report.json','model-data.js']}
    _,rows,_=clean_rows();catalog=load_catalog();enrich(rows,catalog)
    selection=partition(rows,2000,2004,2008)
    final=partition(rows,2004,2008,2013)
    report={'version':1,'date':'2026-12-01','status':'Exploratory calibration experiment; incumbent game forecasts unchanged',
        'baseModel':'Fixed richer logistic regression, C=0.1; no algorithm search in this experiment',
        'protocol':{'selection':{'baseEnd':2000,'mappingStart':2001,'mappingEnd':2004,'evaluationStart':2005,'evaluationEnd':2008,'counts':[len(p) for p in selection]},
            'final':{'baseEnd':2004,'mappingStart':2005,'mappingEnd':2008,'evaluationStart':2009,'evaluationEnd':2013,'counts':[len(p) for p in final]},
            'selectionRule':'Lowest Brier error on 2005-08, before target-order projection. Identity is a candidate.',
            'historyRule':'Strictly earlier film years, frozen at each base-model cutoff for mapping and evaluation rows.',
            'comparison':'Both experiment arms use the same base fitted through 2004. This is separate from the incumbent model refit through 2008.',
            'projection':'Equal-weight decreasing projection across the three targets for both arms; no outcomes used.'},
        'limitations':['The 538 test films were examined in earlier project versions. This is not an external or untouched benchmark.',
            'Archived budgets and final metadata are retrospective, not point-in-time greenlight records.',
            'Mapping windows are small. Isotonic can overfit, and chronological shifts can break calibration.',
            'The historical catalog is selected and incomplete. Probability estimates do not establish profit or causal credit.'],
        'references':['https://scikit-learn.org/stable/modules/calibration.html'],
        'incumbentSha256':incumbent,'thresholds':{}}
    raw_base=[];raw_selected=[]
    for key in KEYS:
        threshold=float(key)
        pm,pv=base_predictions(selection,catalog,threshold,2000)
        mappings=fit_mappings(pm,[r['multiple']>=threshold for r in selection[1]])
        name,validation=select_mapping(mappings,pv,np.array([r['multiple']>=threshold for r in selection[2]],dtype=int))
        pm,pt=base_predictions(final,catalog,threshold,2004)
        mappings=fit_mappings(pm,[r['multiple']>=threshold for r in final[1]])
        raw_base.append(pt);raw_selected.append(mappings[name](pt))
        report['thresholds'][key]={'selected':name,'selectionMetrics':validation}
        print(key,name,flush=True)
    base=np.array([consistent_probabilities(row) for row in np.array(raw_base).T])
    selected=np.array([consistent_probabilities(row) for row in np.array(raw_selected).T])
    for j,key in enumerate(KEYS):
        y=np.array([r['multiple']>=float(key) for r in final[2]],dtype=int)
        delta=(base[:,j]-y)**2-(selected[:,j]-y)**2
        rng=np.random.default_rng(502)
        draws=np.array([delta[rng.integers(0,len(y),len(y))].mean() for _ in range(2000)])
        report['thresholds'][key].update({'evaluation':{'unchanged':metrics(y,base[:,j]),'selected':metrics(y,selected[:,j])},
            'calibration':{'unchanged':bands(base[:,j],y),'selected':bands(selected[:,j],y)},
            'pairedBrierGain':{'mean':float(delta.mean()),'low':float(np.quantile(draws,.025)),'high':float(np.quantile(draws,.975)),'resamples':2000,'seed':502,
                'caveat':'Film-level resampling assumes independence. It cannot correct test reuse or selection.'}})
    report['predictions']=[{'id':r['id'],'year':r['year'],'multiple':r['multiple'],
        'unchanged':{k:round(float(base[i,j]),8) for j,k in enumerate(KEYS)},
        'selected':{k:round(float(selected[i,j]),8) for j,k in enumerate(KEYS)}} for i,r in enumerate(final[2])]
    (OUT/'calibration-experiment.json').write_text(json.dumps(report,indent=2,allow_nan=False)+'\n')
    summary={k:v for k,v in report.items() if k!='predictions'}
    (OUT/'calibration-data.js').write_text('window.CalibrationExperiment = '+json.dumps(summary,separators=(',',':'),allow_nan=False)+';\n')
    for name,expected in incumbent.items():assert hashlib.sha256((OUT/name).read_bytes()).hexdigest()==expected
    print('Saved separate experiment; incumbent files unchanged.',flush=True)

if __name__=='__main__':build()
