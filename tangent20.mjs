// Order 20 at start 29. Ordinary branch coefficients as in pairs41.mjs.
// The prefix and both tangent columns are tested at each active pair.
import assert from 'node:assert/strict';
const p=process.argv.includes('--second')?82013:72661;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
const mod=x=>(x%p+p)%p;
function pow(x,n){
  let a=1;
  for(let m=(n%(p-1)+p-1)%(p-1);m;m>>=1){
    if(m&1)a=a*x%p;
    x=x*x%p;
  }
  return a;
}
function inv(x){assert.ok(mod(x));return pow(mod(x),-1);}
function root(a,b=1,start=1){
  for(let x=start;x<p;x++)if(pow(x,7)*b%p===a)return x;
  throw Error('missing seventh root');
}
const omega=root(1,1,2);
assert.ok(p**3+3000*p*p<Number.MAX_SAFE_INTEGER);

// Coefficients of S^e through shift 21, S(0)=z and F(XS)=z^7 F(X).
function branch(z){
  const c=Array.from({length:8},()=>new Float64Array(22));
  for(let e=0;e<=7;e++)c[e][0]=pow(z,e);
  const a=[1,-14,49,-36],r=pow(z,7),scale=inv(7*c[6][0]);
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
  for(let t=1;t<=21;t++){
    update(t);
    c[1][t]=mod(-residual(t)*scale);
    update(t);
    assert.equal(residual(t),0);
  }
  return c;
}

function insert(basis,row){
  for(let k=0;k<row.length;k++){
    const c=mod(row[k]);
    if(!c)continue;
    const w=basis[k];
    if(w){
      for(let j=1;j<w.length;j++)row[k+j]-=c*w[j];
      continue;
    }
    const scale=inv(c);
    let last=row.length-1;
    while(last>k&&!mod(row[last]))last--;
    const b=basis[k]=new Uint32Array(last-k+1);
    for(let j=k;j<=last;j++)b[j-k]=mod(row[j])*scale%p;
    return;
  }
}

function tails(j,k,l){
  // x,y already include all active shifts. A passive shift is positive.
  for(let x=7;x<=32;x++)for(let y=Math.max(8,19-x);x+y<=39;y++)
  for(let a=0;x+y+a<=40;a++)for(let b=0;x+y+a+b<=40;b++){
    if(!a&&!b)continue;
    const v=[x],n=40-x-y-a-b;
    v[j]=y;v[k]=5+a;v[l]=5+b;
    assert.ok(n>=0 && n<=21);
    for(let i=0;i<4;i++){
      assert.ok(v[i]>=4 && v[i]+n<=32);
      for(let r=i+1;r<4;r++)assert.ok(v[i]+v[r]+n<=(i?40:39));
    }
  }
}

function rankPair(R,s,j){
  const offset=[];
  let prefix=0;
  for(let d=19;d<40;d++){offset[d]=prefix;prefix+=7*(d-14);}
  assert.equal(prefix,2205);
  const phases=Array.from({length:7},(_,h)=>{
    const x=R[0]*pow(omega,h)%p,z=R[j]*pow(omega,-s[j]*h)%p;
    const rho=mod(-(pow(x,-2)-1)*inv(s[j]*(pow(z,-2)-1)));
    assert.ok(rho);
    // At active exponents (u,40-u), inversion gives x^(35-u) z^(u-5).
    const value=[],slope=[];
    for(let u=7;u<=32;u++){
      value[u]=pow(rho,35-u);
      slope[u]=(35-u)*pow(rho,34-u)%p;
    }
    return {A:branch(x),B:branch(z),value,slope};
  });
  const basis=[];
  let inputs=0;
  for(let d=31;d>=19;d--)for(let a=7;a<=d-8;a++){
    const b=d-a;
    for(let e=0;e<=Math.min(6,31-2*a);e++)
    for(let f=0;f<=Math.min(6,32-2*b);f++){
      const row=new Float64Array(prefix+14);
      for(let h=0;h<7;h++){
        const {A,B,value,slope}=phases[h];
        const c=A[e],g=B[f];
        for(let u=0;u<=40-d;u++){
          if(!c[u])continue;
          for(let v=0;v<40-d-u;v++)
            row[offset[d+u+v]+7*(a+u-7)+h]=c[u]*g[v]%p;
          const w=c[u]*g[40-d-u]%p;
          row[prefix+h]+=w*value[a+u];
          row[prefix+7+h]+=w*slope[a+u];
        }
      }
      insert(basis,row);
      inputs++;
    }
  }
  const ranks=[prefix,prefix+7,prefix+14].map(n=>basis.slice(0,n).filter(Boolean).length);
  assert.equal(inputs,2264);
  assert.deepEqual(ranks,[2205,2212,2219]);
  return {inputs,ranks};
}

function check(sign){
  const s=[1,1,sign,-1];
  const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
  R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
  const L=R.map((r,i)=>mod(s[i]*(pow(r,2)-1)));
  const Q=R.map((r,i)=>mod(s[i]*(pow(r,4)-1)));
  const g=R.map((r,i)=>mod(s[i]*(pow(r,-2)-1)));
  assert.ok([...L,...g].every(Boolean));
  // Each pair of surviving coordinates gives one marked point.
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const t=mod(-L[j]*inv(L[i]));
    assert.ok(mod(Q[i]*pow(t,2)+Q[j]));
  }
  let compatibility=0;
  for(let j=1;j<4;j++){
    const [k,l]=[1,2,3].filter(h=>h!==j);
    const t=mod(-L[l]*inv(L[k]));
    const q=mod(Q[k]*pow(t,2)+Q[l]),dq=mod(2*Q[k]*t);
    let A=0,B=0;
    for(let b=0;b<=4;b++){
      let c=[1,4,6,4,1][b];
      for(let a=0;a<b;a++)c*=5-a;
      for(let a=0;a<4-b;a++)c*=5-a;
      A+=c*pow(t,30+b);
      B+=c*(30+b)*pow(t,29+b);
    }
    A=mod(A);B=mod(B);
    const D=mod(mod(q*mod(B*inv(A)-15*inv(t))-17*dq)*inv(L[k]));
    compatibility=mod(compatibility+(j===2?-1:1)*D*inv(L[l]));
    tails(j,k,l);
    console.log({p,sign,pair:[1,j+1],passiveValue:A,D,...rankPair(R,s,j)});
  }
  assert.ok(compatibility);
  console.log({p,sign,compatibility});
}
for(const sign of [1,-1])check(sign);
