// Order 20 at start 28. Check supports and block dimensions only.
// The tests of linear independence are separate from this enumeration.
import assert from 'node:assert/strict';
const sum = v => v.reduce((a,b) => a+b, 0);
const indices = [0,1,2,3], M = [32,33,33,33];
const levels = [[7,8,8,8],[8,8,8,8],[9,9,9,9]];

// Exponents may be four on the first r coordinates. Both pair caps are 40.
function inRegion(v,r) {
  const n = 50-sum(v);
  return n>=0 && n<=22 && v.every((x,i) =>
    x>=(i<r ? 4 : 5) && x+n<=M[i] && v.every((y,j) => j<=i || x+y+n<=40));
}
function* positions(r) {
  for(let n=0;n<=22;n++) for(let a=4;a<=M[0]-n;a++)
  for(let b=4;b<=M[1]-n;b++) for(let c=4;c<=M[2]-n;c++) {
    const v=[a,b,c,50-n-a-b-c];
    if(inRegion(v,r)) yield v;
  }
}
function shifted(v,i) {
  const w=v.slice();
  w[i]++;
  return w;
}
function label(v,p) {
  for(const [stage,b] of levels.entries()) {
    const f=v.map((x,i) => Math.min(x,b[i]));
    const active=indices.filter(i=>i!==p && f[i]===b[i]);
    if(active.length<3 || stage===2) return {stage,f,active,q:50-sum(f)};
  }
}
function* vectors(length,d) {
  if(!length) {
    if(!d) yield [];
    return;
  }
  for(let j=0;j<=d;j++) for(const rest of vectors(length-1,d-j)) yield [j,...rest];
}
for(const p of [1,2,3]) {
  const labels=new Map();
  let face=0,terminal=0,inner=0;
  for(const v of positions(p+1)) {
    if(inRegion(v,p)) continue;
    assert.equal(v[p],4);
    assert.ok(v.every((x,i)=>i===p || x>=6));
    face++;
    if(sum(v)===50) terminal++;
    else for(const i of indices) {
      const w=shifted(v,i);
      assert.ok(inRegion(w,p+1));
      if(i===p) assert.ok(inRegion(w,1));
    }
    const info=label(v,p), key=[info.stage,...info.f].join();
    if(!labels.has(key)) labels.set(key,{...info,actual:[]});
    labels.get(key).actual.push(info.active.map(i=>v[i]-info.f[i]).join());
  }
  for(const {stage,f,active,q,actual} of labels.values()) {
    const h=active.length, odd=active.includes(0);
    if(stage===0) {
      if(h===1) assert.equal(q,25);
      else {
        assert.equal(h,2);
        assert.ok(q===24 || (odd && q===25));
      }
    } else if(stage===1) {
      assert.deepEqual([h,odd,q],[2,false,23]);
    } else {
      assert.equal(q,22-h);
      if(h===3) inner+=actual.length;
    }
    assert.ok(f.every((x,i)=>active.includes(i) || 31+Number(i>0)-2*x>=6));
    const expected=[];
    for(let d=Math.max(0,q-22);d<=q;d++)
      for(const u of vectors(h,d)) expected.push(u.join());
    assert.deepEqual(actual.sort(),expected.sort());
  }
  assert.deepEqual([labels.size,face,terminal,inner],[17,4324,430,1540]);
  console.log({passive:p+1,blocks:labels.size,face,terminal,inner});
}

// For either orientation of (4,5), the extra pair has bases (7,7).
// Allow an endpoint 34 before a positive passive shift. Check every
// possible shifted term against the region to which it is to be returned.
for(const p of [1,2,3]) for(const four of [0,p]) {
  const [i,j]=indices.filter(x=>x!==0 && x!==p);
  const r=four===0 ? 1 : p+1;
  let cells=0,returns=0;
  for(let d=5;d<=27;d++) for(let x=0;x<=d;x++) {
    const v=[5,5,5,5];
    v[four]=4; v[i]=7+x; v[j]=7+d-x;
    const n=50-sum(v);
    assert.ok(0<=n && n<=22 && v[i]+v[j]+n===41);
    cells++;
    for(let a=0;a<=n;a++) for(let b=0;b<=n-a;b++) if(a+b) {
      const w=v.slice(); w[0]+=a; w[p]+=b;
      assert.ok(inRegion(w,r));
      returns++;
    }
  }
  assert.equal(cells,391);
  console.log({passive:[1,p+1],four:four+1,cells,returns});
}

// Check the six successive frozen planes and the remaining central block.
// Index 0 is odd. The even coordinates are frozen first in each pass.
const width=(i,u)=>Math.max(0,Math.min(7,(i===0?32:33)-2*u));
function block(active,b,q) {
  let positions=0,inputs=0;
  for(let d=0;d<=q;d++) for(const u of vectors(active.length,d)) {
    positions++;
    inputs+=active.reduce((a,i,k)=>a*width(i,b[i]+u[k]),1);
  }
  return [inputs,positions*7**(active.length-1)];
}
const triple=[0,1,2], b=[9,9,9];
assert.deepEqual(block(triple,b,19),[77438,75460]);
let inputs=0,outputs=0,free=0;
const expected=[[1760,1470],[1480,1330],[1369,1197],[1221,1071],[990,952],[900,840]];
for(const i of [1,2,0,1,2,0]) {
  const active=triple.filter(j=>j!==i);
  const [columns,rows]=block(active,b,46-sum(b));
  assert.deepEqual([columns,rows],expected.shift());
  assert.equal(width(i,b[i]),7);
  inputs+=7*columns;
  outputs+=7*rows;
  free+=7*(columns-rows);
  b[i]++;
}
const [centerIn,centerOut]=block(triple,b,13);
assert.deepEqual([centerIn,centerOut,free],[23398,27440,6020]);
assert.deepEqual([inputs+centerIn,outputs+centerOut],[77438,75460]);
console.log({centerIn,centerOut,free});
