// Exact arithmetic checks for ELEVEN.md. The rank tests are in VerifyEleven.ps1.
import assert from 'node:assert/strict';
import {small} from './triple-series.mjs';
import {parameters} from './eleven-data.mjs';
const H=100000000, N=4999, s=710, box=14000000;
const tri=x=>x*(x+1)/2;
const vars=tri(N)-tri(s+5), equations=tri(N-1)-tri(s-2);
assert.deepEqual([vars,equations],[12241530,12241515]);
assert.ok((vars-equations)*box>16*equations);
assert.ok(13*N+7*(box+100)===98065687 && 98065687<H);
assert.ok((500*s-N*71)*H>500*(box+100+N));

// Compute C(49t) exactly as a series in t and U to check powers of seven.
const f=[1n,-14n,49n,-36n];
const C=Array.from({length:8},()=>Array.from({length:15},(_,n)=>Array(n+1).fill(0n)));
for(const c of C)c[0][0]=1n;
function multiply(n){
  for(let k=2;k<=7;k++){
    C[k][n].fill(0n);
    for(let i=0;i<=n;i++)for(let j=0;j<=i;j++)for(let h=0;h<=n-i;h++)
      C[k][n][j+h]+=C[1][i][j]*C[k-1][n-i][h];
  }
}
function defect(n,j){
  let x=j===0 && n<=3 ? f[n]*49n**BigInt(n) : 0n;
  for(let i=0;i<=Math.min(j,3);i++)x-=f[i]*49n**BigInt(i)*C[7-2*i][n-i][j-i];
  return x;
}
let bits=16,total=0,J=0;
for(let n=0;n<=14;n++){
  if(n){
    multiply(n);
    for(let j=0;j<=n;j++){
      const x=defect(n,j);assert.equal(x%7n,0n);
      C[1][n][j]=x/7n;
    }
    multiply(n);
  }
  for(let j=0;j<=n;j++)assert.equal(defect(n,j),0n);
  const a=Math.floor(n/3);
  for(const power of C)for(const y of power[n])assert.equal(y%7n**BigInt(2*n-a),0n);
  const h=n<=10?n:[8,5,1,0][n-11],q=49*tri(h+1);
  const D=7n**BigInt(a)*60n**BigInt(Math.ceil((2*n+18)/7));
  bits+=q*(7*n+18+D.toString(2).length+(n>=11?25:0)+8);
  total+=q;
  if(n>10)for(let j=0;j<=h;j++)J+=49*(j+1)*(n-j);
}
assert.deepEqual([bits,total,J],[2229810,17444,23912]);
assert.ok(120*2**14<2**25 && total<2**16);
const p=small.map(([a,b,c,u,v,w])=>7*(u+v+w)+18-a-b-c);
const sum=p.reduce((a,b)=>a+b,0);
assert.deepEqual([sum,Math.max(...p),p.length],[740220,102,17576]);
assert.ok(Math.min(...p)>=0);
const saved=sum-(p.length-total+1)*Math.max(...p);
assert.equal(bits-saved,1503156);
console.log({vars,equations,total,bits,J,saved});

for(const [delta,R,bound] of [[600,10000000,26],[625,3000000,51]]){
  // delta and the table bounds are measured in thousandths.
  const tests=[
    [9,14,[8,5,1,0],bits-saved+2*J,4*J,bound],
    [11,17,[8,2,0],7199145+2*38612,4*38612,600],
    [13,20,[15,5,0],14693989+40*7742,80*7742,600]
  ];
  for(const [d,L,orders,B,A,limit] of tests){
    assert.equal(3*d-2*L,-1);
    const cost=BigInt(B+1000)*BigInt(R)+BigInt(A)*BigInt(H);
    const margin=BigInt(limit)*BigInt(R)*BigInt(H)-1000n*cost;
    assert.ok(margin>0n && limit<=delta);
    const powers=orders.map((order,i)=>1000*(2*(orders.length-1-i)-1)-426-delta*order);
    assert.ok(Math.max(...powers)<=-limit);
    console.log({d,delta,R,limit,powers,upperCostBitsAtCutoff:Number(cost/BigInt(R))+1});
  }
}
const Q=11*31*37;
assert.equal(Q,12617);
const starts=D=>Array.from({length:D},(_,i)=>i+D).filter(d=>(d*d-D*D)%Q===0);
assert.deepEqual(starts(345),[345,469,678]);
assert.ok(Q%3 && Q%5 && Q%23 && 2*345<=2**10);
const D=400000*Q+1;
assert.equal(D,5046800001);
assert.ok((2n*BigInt(D))**3n<2n**100n);
const roots=Array.from({length:Q},(_,x)=>x).filter(x=>(x*x-1)%Q===0);
assert.equal(roots.length*400000+1,3200001);
console.log({Q,D,roots});

// These samples also check all valuations and the 49-element bases.
for(const prime of [31,37]){
  const indices=Array.from({length:40},(_,k)=>k+1);
  const jobs=parameters(prime,indices);
  assert.ok(jobs.every(j=>j.sums.length===16));
  const top=Math.max(...jobs.flatMap(j=>j.data.slice(0,3)));
  assert.equal(top,prime===31?30:32);
  assert.ok(15*7*top*36**2<2**31 && 7*36**4<2**31 && 120*36**3<2**31);
  assert.ok(384*36**2+36<2**31 && 2*36**2<32767);
  console.log({prime,top,sampleRows:16*jobs.length});
}
