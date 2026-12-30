// Order 22 at starts 24 and 25. Ordinary branch and elimination routines as in strips21.mjs.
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
assert.ok(p**3+3500*p*p<Number.MAX_SAFE_INTEGER);

// The branch S=Y/X is determined by F(Y)=F(X)S(0)^7.
function branch(z){
  const n=26;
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

const choose=Array.from({length:37},(_,m)=>Array.from({length:13},(_,r)=>{
  let w=1;
  for(let i=1;i<=r;i++)w=w*(m+1-i)/i;
  assert.ok(Number.isInteger(w));
  return mod(w);
}));

const rank=b=>b.filter(Boolean).length;
function test(R,sign,i,j,E,x,y,depth,inputs,prefix){
  const s=[1,1,sign,-1];
  const low=E-(x===6?26:25);
  const offsets=[];
  let size=0;
  for(let d=low;d<E;d++){
    offsets[d]=size;
    size+=7*(d-x-y+1);
  }
  assert.equal(size,prefix);
  const phases=Array.from({length:7},(_,h)=>{
    const a=R[i]*pow(omega,h)%p,b=R[j]*pow(omega,-s[i]*s[j]*h)%p;
    const gx=mod(s[i]*(pow(a,-2)-1)),gz=mod(s[j]*(pow(b,-2)-1));
    assert.ok(gx&&gz);
    const rho=mod(-gx*pow(gz,-1)), z=E===43?39:38;
    const W=Array.from({length:E-y+1},(_,u)=>u<x?[]:
      choose[z-u].map((c,r)=>c*pow(rho,z-u-r)%p));
    return {A:branch(a),B:branch(b),W};
  });
  const basis=[];
  let count=0;
  for(let d=E;d>=low;d--)for(let a=x;a<=d-y;a++){
    const b=d-a;
    for(let e=0;e<=Math.min(6,(i?32:31)-2*a);e++)
    for(let f=0;f<=Math.min(6,32-2*b);f++){
      const row=new Float64Array(size+7*depth);
      for(let h=0;h<7;h++){
        const {A,B,W}=phases[h];
        const c=A[e],g=B[f];
        for(let u=0;u<=E-d;u++){
          if(!c[u])continue;
          for(let v=0;v<E-d-u;v++)row[offsets[d+u+v]+7*(a+u-x)+h]=c[u]*g[v]%p;
          const w=c[u]*g[E-d-u]%p;
          if(!w)continue;
          if((i===0&&E===42&&x===7)||E===43){
            for(let r=0;r<depth;r++)row[size+7*r+h]+=w*W[a+u][r];
          } else row[size+7*(a+u-x)+h]+=w;
        }
      }
      insert(basis,row);
      count++;
    }
  }
  console.log({sign,pair:[i+1,j+1],E,x,y,count,prefix:rank(basis.slice(0,size)),rank:rank(basis)});
  assert.equal(count,inputs);
  assert.equal(rank(basis),prefix+7*depth);
}

function single(z,first,last,d){
  const A=branch(z),basis=[];
  let inputs=0;
  for(let a=first;a<=last;a++)for(let e=0;e<=Math.min(6,d-2*a);e++){
    const row=new Float64Array(last-first+1);
    for(let b=a;b<=last;b++)row[b-first]=A[e][b-a];
    insert(basis,row);inputs++;
  }
  console.log({d,first,last,inputs,rank:rank(basis)});
  assert.equal(rank(basis),last-first+1);
}
for(const sign of [1,-1]){
  const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
  R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
  single(R[0],9,33,31);
  if(!process.argv.includes('--initial-only'))for(let j=1;j<=3;j++){
    single(R[j],10,34,32);
    test(R,sign,0,j,42,6,7,30,3244,3003);
    for(let i=1;i<j;i++)test(R,sign,i,j,43,6,7,13,3280,3185);
  }
  if(!process.argv.includes('--extension-only'))for(let j=1;j<=3;j++){
    test(R,sign,0,j,41,7,7,28,2985,2625);
    test(R,sign,0,j,42,7,7,2,2838,2800);
    for(let i=1;i<j;i++)test(R,sign,i,j,42,7,7,29,3070,2800);
  }
}
