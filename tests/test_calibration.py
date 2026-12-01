"""Check chronology, probability consistency, and independently reproduce a mapping."""
import hashlib
import json
from pathlib import Path
import sys
import unittest
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.isotonic import IsotonicRegression

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import build_calibration as calibration

class CalibrationChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report=json.loads((ROOT/'public/data/calibration-experiment.json').read_text())

    def test_chronology_and_incumbent_unchanged(self):
        for stage in self.report['protocol']['selection'],self.report['protocol']['final']:
            self.assertLess(stage['baseEnd'],stage['mappingStart'])
            self.assertLess(stage['mappingEnd'],stage['evaluationStart'])
        self.assertEqual(self.report['protocol']['final']['counts'],[840,348,538])
        for name,expected in self.report['incumbentSha256'].items():
            self.assertEqual(hashlib.sha256((ROOT/'public/data'/name).read_bytes()).hexdigest(),expected)

    def test_every_exported_metric_and_target_order(self):
        rows=self.report['predictions'];self.assertEqual(len(rows),538)
        for row in rows:
            self.assertTrue(2009<=row['year']<=2013)
            for arm in ['unchanged','selected']:
                p=[row[arm][k] for k in calibration.KEYS]
                self.assertTrue(1>=p[0]>=p[1]>=p[2]>=0)
        for k,t in self.report['thresholds'].items():
            self.assertEqual(t['selected'],min(t['selectionMetrics'],key=lambda n:t['selectionMetrics'][n]['brier']))
            y=np.array([r['multiple']>=float(k) for r in rows],dtype=int)
            for arm in ['unchanged','selected']:
                measured=calibration.metrics(y,[r[arm][k] for r in rows])
                for metric,value in measured.items():self.assertAlmostEqual(value,t['evaluation'][arm][metric],places=7)
                self.assertEqual(sum(b['n'] for b in t['calibration'][arm]),538)

    def test_sigmoid_mapping_and_endpoint_log_loss(self):
        p=np.array([.1,.2,.3,.5,.6,.7,.8,.9]);y=np.array([0,0,1,0,1,0,1,1])
        maps=calibration.fit_mappings(p,y)
        logits=np.log(p/(1-p)).reshape(-1,1)
        independent=LogisticRegression(C=1,max_iter=2000).fit(logits,y)
        np.testing.assert_allclose(maps['Sigmoid mapping'](p),independent.predict_proba(logits)[:,1])
        self.assertTrue(np.isfinite(calibration.metrics([1,0],[0,1])['logLoss']))
        with self.assertRaises(ValueError):calibration.fit_mappings([.2,.3],[0,0])

    def test_independent_final_fits_and_projection(self):
        _,rows,_=calibration.clean_rows();catalog=calibration.load_catalog();calibration.enrich(rows,catalog)
        parts=calibration.partition(rows,2004,2008,2013)
        raw=[]
        for key in calibration.KEYS:
            threshold=float(key)
            pm,pt=calibration.base_predictions(parts,catalog,threshold,2004)
            method=self.report['thresholds'][key]['selected']
            raw.append(calibration.fit_mappings(pm,[r['multiple']>=threshold for r in parts[1]])[method](pt))
        # Use sklearn's independent decreasing-isotonic implementation for the ordering check.
        projected=np.array([IsotonicRegression(increasing=False).fit_transform([1,2,3],row) for row in np.array(raw).T])
        exported=np.array([[r['selected'][k] for k in calibration.KEYS] for r in self.report['predictions']])
        np.testing.assert_allclose(projected,exported,atol=1e-8)

if __name__=='__main__':unittest.main()
