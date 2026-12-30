// Rational pair contributions with every terminal exponent at least five.
// Run with Node.js 24. This uses the original branch series, without Faber
// polynomials, and a single elimination for the prefix and all ten traces.
import assert from 'node:assert/strict';

const p=process.argv.includes('--second')?82013:72661;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
const mod=x=>(x%p+p)%p;
function pow(x,k){
  let r=1;
  for(let n=(k%(p-1)+p-1)%(p-1);n;n>>=1){
    if(n&1)r=r*x%p;
    x=x*x%p;
  }
  return r;
}
function root(a,b=1,start=1){
  for(let z=start;z<p;z++)if(pow(z,7)*b%p===a)return z;
  throw Error('missing root');
}
const omega=root(1,1,2);
assert.equal(pow(omega,7),1);
assert.ok(p**3+2000*p*p<Number.MAX_SAFE_INTEGER);

// For u=X^(-2), S=Y/X, solve S^7-14u S^5+49u² S^3-36u³ S
// = z^7(1-14u+49u²-36u³), starting at S(0)=z.
function branch(z){
  const n=19;
  const c=Array.from({length:8},()=>new Float64Array(n+1));
  for(let e=0;e<=7;e++)c[e][0]=pow(z,e);
  const a=[1,-14,49,-36],r=pow(z,7),inv=pow(7*c[6][0]%p,-1);
  function update(t){
    for(let e=2;e<=7;e++){
      let v=0;
      for(let j=0;j<=t;j++)v+=c[1][j]*c[e-1][t-j];
      c[e][t]=v%p;
    }
  }
  function residual(t){
    let u=-r*(a[t]||0);
    for(let j=0;j<=Math.min(t,3);j++)u+=a[j]*c[7-2*j][t-j];
    return mod(u);
  }
  for(let t=1;t<=n;t++){
    update(t);
    c[1][t]=mod(-residual(t)*inv);
    update(t);
    assert.equal(residual(t),0);
  }
  return c;
}

function insert(basis,row,end=row.length){
  for(let k=0;k<end;k++){
    const c=mod(row[k]);
    if(!c)continue;
    const w=basis[k];
    if(w){
      for(let j=1;j<w.length;j++)row[k+j]-=c*w[j];
      continue;
    }
    const inv=pow(c,-1);
    let last=row.length-1;
    while(last>k&&!mod(row[last]))last--;
    const b=basis[k]=new Uint32Array(last-k+1);
    for(let j=k;j<=last;j++)b[j-k]=mod(row[j])*inv%p;
    return true;
  }
  return false;
}

function single(root,i,lo,hi,expected){
  const c=branch(root),basis=[];
  let inputs=0;
  for(let a=lo;a<=hi;a++)for(let e=0;e<=Math.min(6,(i?32:31)-2*a);e++){
    const row=new Float64Array(hi-lo+1);
    for(let t=a;t<=hi;t++)row[t-lo]=c[e][t-a];
    insert(basis,row);
    inputs++;
  }
  assert.equal(inputs,expected);
  assert.equal(basis.filter(Boolean).length,inputs);
}

const choose=Array.from({length:32},(_,m)=>Array.from({length:10},(_,r)=>{
  let w=1;
  for(let i=1;i<=r;i++)w=w*(m+1-i)/i;
  assert.ok(Number.isInteger(w));
  return mod(w);
}));

const configurations=[
  {start:33,E:38,x:9,y:9,inputs:1466,prefix:1428,active:[ [0,1],[0,2],[0,3] ]},
  {start:32,E:39,x:9,y:9,inputs:1642,prefix:1575,active:[ [1,2],[1,3],[2,3] ]},
  {start:31,E:39,x:8,y:9,inputs:1774,prefix:1729,active:[ [0,1],[0,2],[0,3] ]}
];

function pair(R,sign,i,j,{start,E,x,y,inputs,prefix}){
  const s=[1,1,sign,-1];
  const low=E-(50-start);
  const offsets=[];
  let size=0;
  for(let d=low;d<E;d++){
    offsets[d]=size;
    size+=7*(d-x-y+1);
  }
  assert.equal(size,prefix);
  const phases=Array.from({length:7},(_,h)=>{
    const a=R[i]*pow(omega,h)%p,b=R[j]*pow(omega,-s[i]*s[j]*h)%p;
    const Lx=mod(s[i]*(pow(a,-2)-1)),Ly=mod(s[j]*(pow(b,-2)-1));
    assert.ok(Lx&&Ly);
    const tau=mod(-Ly*pow(Lx,-1));
    const W=Array.from({length:E-y+1},(_,u)=>u<x?[]:
      choose[u-5].map((c,r)=>c*pow(tau,u-5-r)%p));
    return {A:branch(a),B:branch(b),W};
  });
  const basis=[],traces=[],principal=[];
  const terminal=E-x-y+1;
  let count=0;
  for(let d=E;d>=low;d--)for(let a=x;a<=d-y;a++){
    const b=d-a;
    for(let e=0;e<=Math.min(6,(i?32:31)-2*a);e++)
    for(let f=0;f<=Math.min(6,32-2*b);f++){
      const row=new Float64Array(size+70+terminal);
      for(let h=0;h<7;h++){
        const {A,B,W}=phases[h];
        const c=A[e],g=B[f];
        for(let u=0;u<=E-d;u++){
          if(!c[u])continue;
          for(let v=0;v<E-d-u;v++){
            row[offsets[d+u+v]+7*(a+u-x)+h]=c[u]*g[v]%p;
          }
          const w=c[u]*g[E-d-u]%p;
          if(!w)continue;
          if(h===0)row[size+70+a+u-x]=w;
          for(let r=0;r<10;r++)row[size+7*r+h]+=w*W[a+u][r];
        }
      }
      if(!insert(basis,row,size)){
        insert(traces,row.subarray(size,size+70));
        insert(principal,row.subarray(size+70));
      }
      count++;
    }
  }
  const first=basis.filter(Boolean).length;
  const ranks=Array.from({length:11},(_,k)=>first+traces.slice(0,7*k).filter(Boolean).length);
  const n=principal.filter(Boolean).length;
  console.log({p,sign,start,indices:[i+1,j+1],count,ranks,n,terminal});
  assert.equal(count,inputs);
  assert.equal(ranks[0],prefix);
  assert.equal(ranks[10],inputs);
  assert.equal(n,terminal);
}

for(const sign of [1,-1]){
  const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
  R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
  for(let i=0;i<4;i++)single(R[i],i,13,29,i?16:12);
  single(R[0],0,12,30,19);
  for(const cfg of configurations)for(const [i,j] of cfg.active)pair(R,sign,i,j,cfg);
}
