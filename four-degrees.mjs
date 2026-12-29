// Enumerate all total degrees through 128 and all admissible parities.
// For each (D,o) use even an optimistic allowance for chain derivatives.
import assert from 'node:assert/strict';
const count=d=>{
  let s=0;
  for(let e=0;e<=Math.min(d,6);e++)s+=1+Math.floor((d-e)/2);
  return s;
};
const missing=Array(18).fill(0);
for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++)
  for(let g=0;g<i+j+k;g++)missing[g]++;
function bound(D,o,margin){
  const L=Math.floor(D/2)+Number(D%2===1 || o===0);
  let rows=0,net=0,last=-1;
  for(let n=0;n<=L;n++){
    const g=D-2*n;
    const h=Math.min(n,Math.max(0,Math.ceil((1000*g-142*o+margin)/590)));
    const block=343*(h+1)*(h+2)*(h+3)/6;
    let saving=0;
    if(h===n){
      last=n;
      assert.ok(g>=0);
      // Six chains times binom(k+3,3) derivative multiindices.
      for(let k=0;g+5*k<18;k++)saving+=(k+1)*(k+2)*(k+3)*missing[g+5*k];
    }
    rows+=block;
    net+=Math.max(0,block-saving);
  }
  return {D,o,L,last,rows,net};
}
let dp=[{D:0,o:0,cols:1,degrees:[]}];
for(let step=1;step<=4;step++){
  const temp=new Map();
  for(const entry of dp)for(let d=0;d<=128-entry.D;d++){
    const D=entry.D+d,o=entry.o+d%2,cols=entry.cols*count(d);
    const key=D*5+o;
    if(!temp.has(key)||cols>temp.get(key).cols)
      temp.set(key,{D,o,cols,degrees:[...entry.degrees,d]});
  }
  dp=[...temp.values()];
}
for(const margin of [1,16]){
  const tests=dp.map(t=>({...t,...bound(t.D,t.o,margin)}));
  for(const x of tests)if(x.D<127 || (x.D===127 && x.o===3))assert.ok(x.net>x.cols);
  const win=tests.find(x=>x.D===127 && x.o===1);
  assert.deepEqual(win.degrees,[31,32,32,32]);
  assert.deepEqual([win.cols,win.rows,win.net,win.last],[126179429,126140994,126140994,49]);
  assert.ok(tests.filter(x=>x.D===128).every(x=>x.net>win.rows));
  assert.ok(bound(129,3,margin).net>win.rows);
  assert.ok(590*127-2*(590+margin)>18*2590);
  console.log({margin,win,bytes:String(BigInt(win.cols)*BigInt(win.rows))});
}
assert.equal(bound(36,4,16).rows,1142533);
assert.equal(bound(132,4,16).rows,144345033);

// Check uniqueness up to permutation at the first fitting total.
let runner=0;
for(let a=1;a<=127;a+=2)for(let b=0;b<=127-a;b+=2)for(let c=b;c<=127-a-b;c+=2){
  const d=127-a-b-c;
  if(d<c || (a===31 && b===32 && c===32 && d===32))continue;
  runner=Math.max(runner,count(a)*count(b)*count(c)*count(d));
}
assert.equal(runner,125939000);
