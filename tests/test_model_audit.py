"""Check later-period membership, independent metrics, and exact explanations."""
import hashlib
import json
from pathlib import Path
import sys
import unittest
import numpy as np
from scipy.special import expit

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import build_model_audit as audit

class ModelAuditChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data=json.loads((ROOT/'public/data/model-audit.json').read_text())
        cls.game=json.loads((ROOT/'public/data/movies.json').read_text())

    def test_protocol_membership_and_incumbent_integrity(self):
        d=self.data
        self.assertEqual(hashlib.sha256((ROOT/'research/later-period-protocol.md').read_bytes()).hexdigest(),d['protocolSha256'])
        for name,expected in d['incumbentSha256'].items():
            self.assertEqual(hashlib.sha256((ROOT/'public/data'/name).read_bytes()).hexdigest(),expected)
        self.assertEqual(len(d['predictions']),256)
        self.assertEqual(len({r['tmdb'] for r in d['predictions']}),256)
        self.assertTrue(all(r['year'] in [2014,2015] and r['budget']>0 and r['gross']>0 for r in d['predictions']))
        self.assertTrue(all(r['year']<=2013 for r in self.game))
        coverage=d['cohort']['financialCoverage']
        self.assertEqual(sum(c['catalog'] for c in coverage.values()),454)
        self.assertEqual(sum(c['excludedMissingFinances'] for c in coverage.values()),198)
        current=json.loads((ROOT/'public/data/model-report.json').read_text())
        self.assertEqual(d['modelNames'],{k:v['name'] for k,v in current['enhancedModels'].items()})

    def test_all_metrics_and_target_consistency(self):
        rows=self.data['predictions']
        for row in rows:
            for arm in audit.ARMS:
                p=[row['probabilities'][arm][k] for k in audit.KEYS]
                self.assertTrue(1>=p[0]>=p[1]>=p[2]>=0)
        for key,t in self.data['thresholds'].items():
            y=np.array([r['gross']/r['budget']>=float(key) for r in rows],dtype=int)
            self.assertEqual(int(y.sum()),t['hits'])
            for arm in audit.ARMS:
                p=np.array([r['probabilities'][arm][key] for r in rows])
                self.assertAlmostEqual(float(np.mean((y-p)**2)),t['evaluation'][arm]['brier'],places=7)
                self.assertAlmostEqual(float(np.mean((p>=.5)==y)),t['evaluation'][arm]['accuracy'],places=7)
                self.assertEqual(sum(b['n'] for b in t['calibration'][arm]),256)

    def test_exact_paths_against_independent_dot_product(self):
        method=self.data['explanationMethod'];catalog=audit.load_catalog()
        chosen=[r for r in self.game if r['title'] in ['Inception','Moneyball','Bridesmaids','John Carter']]
        x,names=audit.feature_rows(chosen,catalog,2.5,history_limit=2008)
        self.assertEqual(names,method['features'])
        standardized=(x-np.array(method['trainingMean']))/np.array(method['trainingScale'])
        scores=method['intercept']+standardized@np.array(method['coefficients'])
        for r,score in zip(chosen,scores):
            p=self.data['explanations'][r['id']]
            self.assertAlmostEqual(float(expit(score)),p['rawProbability'],places=12)
            self.assertAlmostEqual(p['referenceLogOdds']+sum(s['logOddsContribution'] for s in p['steps']),score,places=12)
            self.assertAlmostEqual(p['rawProbability']+p['targetOrderAdjustment'],r['probabilities']['2.5'],places=12)
        self.assertEqual(set(self.data['explanations']),{r['id'] for r in self.game})

    def test_later_financial_outcomes_cannot_enter_frozen_features(self):
        catalog=audit.load_catalog();later=audit.to_rows(catalog)
        before,names=audit.feature_rows(later[:3],catalog,2.5,history_limit=2008)
        for c in catalog:
            if c['year']>2008:c['gross']=c['budget']*1000+1
        after,_=audit.feature_rows(later[:3],catalog,2.5,history_limit=2008)
        np.testing.assert_allclose(before,after,atol=0,rtol=0)

if __name__=='__main__':unittest.main()
