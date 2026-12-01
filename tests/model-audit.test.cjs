const assert=require('node:assert/strict');
const {probabilityScore}=require('../public/model-audit.js');
assert.equal(probabilityScore(0),100);
assert.equal(probabilityScore(1),0);
assert.equal(probabilityScore(.25),75);
for(const invalid of [NaN,Infinity,-.01,1.01,'0.25'])assert.throws(()=>probabilityScore(invalid),RangeError);
console.log('Readable probability-score endpoints and invalid-input checks passed.');
