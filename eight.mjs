// Checks for EIGHT.md. For the ranks use VerifyEight.ps1 separately.
import assert from 'node:assert/strict';
import {skipChain,mixed,exponents} from './triple-series.mjs';
import {specs,parameters} from './eight-data.mjs';

const seven=x=>(x%7+7)%7;
assert.equal(specs.length,21);
assert.equal(mixed.length,23400);
for(const [k,row] of specs.entries()){
  const [a,b,c]=[0,2,4].map(i=>exponents(row[i],row[i+1]));
  const [i,j,m,l]=row.slice(6);
  assert.ok(a[2]===0 && b[2]===0 && c[2]===0);
  assert.ok(seven(a[0]*b[1]-a[1]*b[0])!==0);
  assert.deepEqual(c,a.map((v,t)=>i*v+j*b[t]+7*exponents(m,l)[t]));
  assert.equal(k<7,a.every((v,t)=>v+b[t]===c[t]));
  assert.ok(row[0]>row[1] && row[2]>row[3] && row[4]>row[5]);
  if(k<7){
    assert.deepEqual(row.slice(6),[1,1,1,1]);
    // Nonzero factors in the sign and derivative equations after clearing.
    assert.ok(row[3]**2!==row[2]**2);
    assert.ok((row[1]*row[3])**2!==(row[0]*row[2])**2);
  }
}

// Reconstruct the two basis indices and the powers of r and s for each
// omitted coordinate. A pair of indices is forbidden if their sum exceeds d.
let total=0,bits=16,J=0,omissions=0;
for(let n=0;n<=15;n++){
  const h=n<=11?n:[9,5,2,0][n-12],q=49*(h+1)*(h+2)/2,d=29-2*n;
  const D=7n**BigInt(2*n)*60n**BigInt(Math.ceil((2*n+18)/7));
  total+=q;
  bits+=q*(7*n+18+D.toString(2).length+(n>=12?25:0)+8);
  if(n>=12){J+=n*q;continue;}
  const required=[],actual=[],special=[];
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(i+j>d)required.push('A'+i+j,'B'+i+j);
  for(let l=0;l<=n;l++)for(let m=0;m<=n-l;m++)
  for(let a=0;a<7;a++)for(let b=0;b<7;b++){
    if(!skipChain(n,l,m,a,b))continue;
    omissions++;
    const p=a+9-2*m-b,q=b+10-2*l-a,i=seven(p),j=seven(q);
    assert.ok(!(i+b>d && j+a>d));
    if(i+b>d)actual.push('A'+i+b);
    else if(j+a>d)actual.push('B'+j+a);
    else special.push([l,m,a,b,i,b,(p-i)/7,j,a,(q-j)/7]);
  }
  assert.deepEqual(actual.sort(),required.sort());
  assert.deepEqual(special,n===11?[
    [0,2,1,5, 1,5,0, 0,1,2], // V
    [0,2,1,6, 0,6,0, 1,1,2], // U
    [6,0,6,1, 0,1,2, 0,6,-1] // W
  ]:[]);
}
assert.deepEqual([total,omissions,total-omissions,bits,J],[21903,47,21856,3894144,50568]);
assert.ok(136*2**15<2**25 && total<2**16);
console.log({total,omissions,retained:total-omissions,bits,J});

// Exact comparisons at H=10^8. Delta, eta and the safety exponents are
// expressed in thousandths. When R=0 the centre is exactly (1,1).
const H=100000000n;
for(const [delta,R,cProd,cNine] of [[590,0,92,16],[600,10000000,142,26],[625,3000000,142,51]]){
  const cases=[
    [[10,9,10],[9,5,2,0],bits,2*J,4*J,cProd],
    [[9,9,9],[8,5,1,0],1503156,2*23912,4*23912,cNine],
    [[11,11,11],[8,2,0],7199145,2*38612,4*38612,500],
    [[13,13,13],[15,5,0],14693989,40*7742,80*7742,500]
  ];
  for(const [degrees,orders,B,A,F,c] of cases){
    const eta=142*degrees.filter(d=>d%2).length;
    const powers=orders.map((order,i)=>1000*(2*(orders.length-1-i)-1)-eta-delta*order);
    const denominator=BigInt(R||1);
    const budget=BigInt(B+1000+(R?A:0))*denominator+(R?BigInt(F)*H:0n);
    assert.ok(1000n*budget<BigInt(c)*H*denominator);
    assert.ok(Math.max(...powers)<=-c && c<=delta);
    console.log({degrees,delta,c,powers,wholeBitsOfMargin:
      Number((BigInt(c)*H*denominator-1000n*budget)/(1000n*denominator))});
  }
}

for(const prime of [31,37]){
  const jobs=parameters(prime,specs.map((_,k)=>k+1));
  assert.ok(jobs.every(j=>j.sums.length===16));
  const top=prime-1;
  for(const b of [16*7*top**3,7*top**4,136*top**3,384*top**2+top])assert.ok(b<2**31);
  assert.ok(2*top**2<32767);
  console.log({prime,sampledRows:16*jobs.length});
}

// Exploratory dimension count only. There is no four-point rank claim.
function estimateFour(d){
  let one=0,conditions=0;
  for(let e=0;e<=Math.min(d,6);e++)one+=Math.floor((d-e)/2)+1;
  for(let n=0;n<=2*d;n++){
    const h=Math.min(n,Math.ceil((2000*(2*d-n)-568+16)/590));
    conditions+=343*(h+1)*(h+2)*(h+3)/6;
  }
  return [d,one**4,conditions];
}
const estimates=Array.from({length:17},(_,j)=>estimateFour(2*j+1));
assert.deepEqual(estimateFour(9),[9,456976,1142533]);
assert.deepEqual(estimates.find(([,m,q])=>m>=q),[33,146410000,144345033]);
console.log('First raw dimension fit for this particular four-point ansatz:',estimates.at(-1));
