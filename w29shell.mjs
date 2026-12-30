// Check the supports of the new faces at starts 29 and 31 and
// the four-variable subdivision at start 30.
// The active tests referred to in W29SHELL.md supply the ranks.
import assert from 'node:assert/strict';
const sum = v => v.reduce((a,b)=>a+b,0);
const indices = [0,1,2,3];
for(const [start,M,A,B] of [[29,32,39,40],[31,30,38,39]]) {
  const N=50-start;
  // base=true is the previously certified region, with a possible four
  // only at the first exponent.
  function inside(v,base=false) {
    const n=50-sum(v);
    return n>=0 && n<=N && v.every((x,i) =>
      x>=(base && i>0 ? 5 : 4) && x+n<=M &&
      v.every((y,j)=>j<=i || x+y+n<=(i===0 ? A : B)));
  }
  const labels=new Map();
  let total=0,terminal=0,old=0,oldTerminal=0;
  const faces=[0,0,0,0],ends=[0,0,0,0];
  for(let n=0;n<=N;n++) for(let a=4;a<=M-n;a++)
  for(let b=4;b<=M-n;b++) for(let c=4;c<=M-n;c++) {
    const v=[a,b,c,50-n-a-b-c];
    if(!inside(v)) continue;
    total++;
    if(n===0) terminal++;
    const p=v.findIndex((x,i)=>i>0 && x===4);
    if(n>0) for(const i of indices) {
      const w=v.slice(); w[i]++;
      assert.ok(inside(w));
      if(p<0 || i===p) assert.ok(inside(w,true));
      else assert.equal(w[p],4);
    }
    if(inside(v,true)) {
      assert.equal(p,-1);
      old++;
      if(n===0) oldTerminal++;
      continue;
    }
    assert.ok(p>0);
    faces[p]++;
    if(n===0) ends[p]++;
    assert.ok(v.every((x,i)=>i===p || x>=46-(i===0 ? B : A)));
    const b0=start===29 && v.some((x,i)=>i!==p && x<8) ? 8 : 9;
    const f=v.map(x=>Math.min(x,b0));
    const active=indices.filter(i=>f[i]===b0);
    const key=[p,b0,...f].join();
    if(!labels.has(key)) labels.set(key,{p,b0,q:50-sum(f),active,actual:[]});
    labels.get(key).actual.push(active.map(i=>v[i]-f[i]).join());
  }
  const perFace=Array.from({length:4},()=>[]);
  for(const {p,b0,q,active,actual} of labels.values()) {
    const h=active.length, odd=active.includes(0), skip=Math.max(0,q-N);
    assert.ok(h>=1 && h<=3);
    if(h===3) {
      assert.deepEqual([b0,q,skip,actual.length],[9,19,0,1540]);
    } else {
      // Available diagonal tests (maximum allowed excess, minimum tested).
      // Output projection can reduce the maximum. Restore lower starts
      // by the seven leading powers, provided their caps are sufficient.
      let hi,lo;
      if(b0===8) {
        assert.equal(start,29);
        [hi,lo]=(h===2 && odd) ? [23,2] : [24,3];
      } else {
        [hi,lo]=h===1 ? [21,3] : (odd ? [20,2] : [21,2]);
      }
      assert.ok(q<=hi && skip<=lo);
      for(const i of active)
        assert.ok((i===0 ? 31 : 32)-2*(b0+lo-1)>=6);
    }
    const expected=[];
    for(let d=skip;d<=q;d++) {
      if(h===1) expected.push(String(d));
      else for(let x=0;x<=d;x++) {
        if(h===2) expected.push([x,d-x].join());
        else for(let y=0;y<=d-x;y++) expected.push([x,y,d-x-y].join());
      }
    }
    assert.deepEqual(actual.sort(),expected.sort());
    perFace[p].push([b0,h,odd,skip,q].join());
  }
  for(const p of [1,2,3]) {
    assert.deepEqual(perFace[p].sort(),perFace[1].sort());
    assert.deepEqual([faces[p],ends[p],perFace[p].length],
      start===29 ? [3575,376,14] : [2540,298,8]);
  }
  assert.deepEqual([total,terminal,old,oldTerminal],
    start===29 ? [58982,6895,48257,5767] : [50355,6294,42735,5400]);
  console.log({start,total,terminal,old,oldTerminal,addedPerFace:faces[1],
    terminalPerFace:ends[1],blocksPerFace:perFace[1].length});
}

// At start 30 collect all outer positions, including the interior
// with no exponent four. At nine, take all blocks with at least
// three active indices from the closed region at start 31.
const labels30 = new Map();
let cells30=0,terminal30=0,inner30=0;
function inside30(v) {
  const n=50-sum(v);
  return n>=0 && n<=20 && v.every((x,i) =>
    x>=4 && x+n<=31 && v.every((y,j)=>j<=i || x+y+n<=39));
}
for(let n=0;n<=20;n++) for(let a=4;a<=31-n;a++)
for(let b=4;b<=31-n;b++) for(let c=4;c<=31-n;c++) {
  const v=[a,b,c,50-n-a-b-c];
  if(!inside30(v)) continue;
  cells30++;
  if(!n) terminal30++;
  else for(const i of indices) {
    const w=v.slice(); w[i]++;
    assert.ok(inside30(w));
  }
  const b0=v.filter(x=>x>=8).length>=3 ? 9 : 8;
  const f=v.map(x=>Math.min(x,b0));
  const active=indices.filter(i=>f[i]===b0);
  if(active.length>=3) {
    assert.ok(b0===9 && n<=19 && v.every((x,i)=>x+n<=30 &&
      v.every((y,j)=>j<=i || x+y+n<=(i===0?38:39))));
    inner30++; continue;
  }
  const key=[b0,...f].join();
  if(!labels30.has(key)) labels30.set(key,{b0,q:50-sum(f),active,actual:[]});
  labels30.get(key).actual.push(active.map(i=>v[i]-f[i]).join());
}

for(const {b0,q,active,actual} of labels30.values()) {
  const h=active.length, odd=active.includes(0), skip=Math.max(0,q-20);
  if(!h) {assert.deepEqual(actual,['']);continue;}
  assert.ok(h<=2);
  const [hi,lo]=b0===8 ? (h===1 || !odd ? [24,3] : [23,3]) : (h===1 ? [21,3] : [20,2]);
  for(const i of active) assert.ok((i===0?31:32)-2*(b0+lo-1)>=6);
  assert.ok(q<=hi && skip<=lo);
  const expected=[];
  for(let d=skip;d<=q;d++) {
    if(h===1) expected.push(String(d));
    else for(let x=0;x<=d;x++) expected.push([x,d-x].join());
  }
  assert.deepEqual(actual.sort(),expected.sort());
}
assert.deepEqual([cells30,terminal30,inner30,labels30.size],[55055,6630,26240,215]);
console.log({start:30,cells30,terminal30,inner30,outerLabels:labels30.size});
