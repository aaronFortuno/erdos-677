// Tables and independent numerical identities for PATTERN.md.
// No branch ranks are assumed or computed by this file.
import assert from 'node:assert/strict';
const H=d=>d<0?0:d?3*d:1;
const plane=(d,m)=>d<0||m<1?0:d>=3*m?3*m*(m+1):2*d+1+plane(d-2,m-1);
const R=(d,m)=>Array.from({length:m},(_,j)=>plane(d-j,m-j)).reduce((x,y)=>x+y,0);
function projected(m,b){
  let sum=0;
  for(let s=0;s<b;s++)for(let j=0;j<=s;j++){
    const d=46-s-2*j;
    sum+=H(d)-H(d-2*(m-s));
  }
  return sum;
}
const size=(m,b)=>Array.from({length:b},(_,s)=>6*(s+1)*(m-s)).reduce((x,y)=>x+y,0);
function obstruction(k,n){
  const m=k-3,A=29+Math.ceil(n/2),B=30+Math.floor(n/2);
  const c=2*Math.floor((3*B-50)/2)-B,e=2*m+46-A-B;
  let count=0,best=0;
  for(let r=0;r<=Math.min(e,m-1,c,A+B-48);r++){
    count+=3*(r+1)*(A+B-46-r);
    const extra=r!==e?0:Array.from({length:r+1},(_,j)=>Number((c-j)%2===0)).reduce((x,y)=>x+y,0);
    best=Math.max(best,projected(m,r+1)-count+extra);
  }
  return best;
}
for(let m=1;m<=52;m++)assert.equal(projected(m,m),R(46,m));
const table=[[4,14,32,62,108],[4,13,32,63,108],[4,14,32,62,108],
             [4,13,32,62,104],[4,13,29,56,94],[2,8,19,37,67]];
for(let k=13;k<=26;k++){
  const n=2*(k-10),m=k-3,target=R(46,m);
  const loss=obstruction(k,n),later=obstruction(k,n+1);
  assert.equal(loss,k===26?2:4);
  if(k<=25){
    assert.equal(projected(m,2),size(m,2));
    assert.equal(later,1-k%2);
  }
  const start=50-n-1-Number(k%2===0&&k<=25);
  if(k<=25)assert.equal(start,68-2*k+k%2);
  console.log({k,start,loss,target});
  if(k<21)continue;
  const row=Array.from({length:5},(_,i)=>obstruction(k,n-i));
  assert.deepEqual(row,table[k-21]);
  let d=0;
  while(R(d,k+1)<target)d++;
  assert.equal(d,[35,36,38,39,40,41][k-21]);
  assert.ok(R(45,m)<target);
  console.log({row,d,below:R(d-1,k+1),at:R(d,k+1),drop:d-34});
}
assert.equal(projected(23,1),137);
// k=22 at start 24. Up to permutation of the last three coordinates.
for(const u of [[4,2,4,4],[4,3,3,4],[3,3,4,4],[2,4,4,4]]){
  let slope=0;
  for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
    const lambda=Math.max(0,50-(i===0?43:42)-u[i]-u[j]);
    slope+=lambda*(lambda+1)/2;
  }
  const rawBound=R(36,23)-10*slope;
  if(u.join('')==='4244')assert.equal(rawBound,7690);
  console.log({u,slope,rawBound});
}
