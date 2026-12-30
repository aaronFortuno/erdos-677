// Order 21 at start 27, active sum 41. Ordinary branches and
// elimination as in strips20.mjs. Use --second to change prime.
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
assert.ok(p**3+3000*p*p<Number.MAX_SAFE_INTEGER);

// The branch S=Y/X is determined by F(Y)=F(X)S(0)^7.
function branch(z){
  const n=23;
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
  const low=18;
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
    const rho=mod(-gx*pow(gz,-1)), z=35;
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
          if(i===0){
            for(let r=0;r<depth;r++)row[size+7*r+h]+=w*W[a+u][r];
          } else row[size+7*(a+u-x)+h]+=w;
        }
      }
      insert(basis,row);
      count++;
    }
  }
  console.log({sign,pair:[i+1,j+1],E,count,prefix:rank(basis.slice(0,size)),rank:rank(basis)});
  assert.equal(count,inputs);
  assert.equal(rank(basis),prefix+7*depth);
}

// Check all possible positive shifts at the passive indices, including
// the case where index 1 stays at exponent three.
function supports(){
  const ids=[0,1,2,3], sum=v=>v.reduce((a,b)=>a+b,0);
  function base(v){
    const n=50-sum(v);
    return 0<=n && n<=22 && ids.every(i=>v[i]>=(i?4:3)&&v[i]+n<=(i?33:32)
      && ids.every(j=>i===j||v[i]+v[j]+n<=40));
  }
  for(const start of [28,27])for(const odd of [false,true]){
    if(odd && start===28)continue;
    const support=new Set();let shifted=0;
    for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
      if((i===0)!==odd)continue;
      const [k,l]=ids.filter(h=>h!==i&&h!==j);
      for(let c=k===0?3:4;c<=5;c++){
        const d=9-c;
        for(let n=0;n<=50-start;n++)for(let a=7;a<=41-n-(odd?8:7);a++){
          const v=[];
          v[i]=a;v[j]=41-n-a;v[k]=c;v[l]=d;
          if(!n)support.add(v.join());
          for(let t=1;t<=n;t++)for(let r=0;r<=t;r++){
            const w=v.slice();w[k]+=r;w[l]+=t-r;
            assert.ok(base(w));
            shifted++;
          }
        }
      }
    }
    const expected=new Set();
    for(let a=3;a<=33;a++)for(let b=4;b<=34;b++)for(let c=4;c<=34;c++){
      const d=50-a-b-c;
      if(d<4||d>34)continue;
      const x=a+Math.max(b,c,d),y=Math.max(b+c,b+d,c+d);
      if(odd?x===41&&y<=40&&a>=7:y===41&&x<=40)expected.add([a,b,c,d].join());
    }
    assert.deepEqual(support,expected);
    console.log({start,odd,shifted,terminals:support.size});
  }
}
supports();

if(!process.argv.includes('--supports-only'))for(const sign of [1,-1]){
  const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
  R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
  for(let j=1;j<=3;j++){
    test(R,sign,0,j,41,7,8,6,2460,2415);
    for(let i=1;i<j;i++)test(R,sign,i,j,41,7,7,28,2874,2576);
  }
}
