// Shared independent series calculation for the cover certificates.
import assert from 'node:assert/strict';
const primes=[2,3,5], seven=k=>((k%7)+7)%7;
function exponents(x,y){
  const ans=primes.map(p=>{
    let i=0;
    while(x%p===0){i++;x/=p;}
    while(y%p===0){i--;y/=p;}
    return i;
  });
  assert.equal(x*y,1);return ans;
}
function monomials(degree,second=degree){
  const rows=[];
  for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)
  for(let u=0;u<=(degree-a)/2;u++)for(let v=0;v<=(second-b)/2;v++)for(let w=0;w<=(degree-c)/2;w++)
    rows.push([a,b,c,u,v,w]);
  return rows;
}
const large=monomials(11),small=monomials(9);
assert.equal(large.length,35937);
assert.equal(small.length,17576);
const mixed=monomials(10,9);
assert.equal(mixed.length,23400);
// Identify omitted coordinates by the two chain images, independently of
// the C# offsets. Arguments of the predicate are (layer,l,m,a,b).
export function skipChain(n,l,m,a,b){
  if(n<9 || n>11)return false;
  const i=seven(a+9-2*m-b), j=seven(b+10-2*l-a), d=29-2*n;
  if(m===0 && l<7 && j===0 && i+b>d)return true;
  if(l===0 && m<7 && i===0 && j+a>d)return true;
  return n===11 && ((l===0 && m===2 && a===1 && (b===6||b===5)) ||
                    (l===6 && m===0 && a===6 && b===1));
}
export function compute(prime,indices,cases,degreeNine=false,productCount=0){
  const mod=x=>((x%prime)+prime)%prime;
  function radical(ex){
    const rem=ex.map(seven);
    const fac=ex.reduce((a,x,i)=>mod(a*power(primes[i],(x-rem[i])/7)),1);
    return [rem[0]*49+rem[1]*7+rem[2],fac];
  }
  function choose(n,k){
    if(k>n)return 0;
    let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;
    return mod(c);
  }
  const W=17, dim=49;
  const bigSample=[0,998,3382,5086,6370,9217,12123,15912,18901,20937,23870,25913,28551,30003,33142,35936];
  const C=Array.from({length:8},()=>Array.from({length:W+1},(_,n)=>new Int32Array(n+1)));
  for(let e=0;e<=7;e++)C[e][0][0]=1;
  function multiply(n){
    for(let e=2;e<=7;e++){
      const row=C[e][n];
      row.fill(0);
      for(let i=0;i<=n;i++)for(let j=0;j<=i;j++)for(let k=0;k<=n-i;k++)
        row[j+k]+=C[1][i][j]*C[e-1][n-i][k];
      for(let l=0;l<=n;l++)row[l]=mod(row[l]);
    }
  }
  const f=[1,-14,49,-36];
  function defect(n,j){
    let x= j===0 && n<=3 ? f[n] : 0;
    for(let l=0;l<=Math.min(3,j);l++)x-=f[l]*C[7-2*l][n-l][j-l];
    return mod(x);
  }
  for(let n=1;n<=W;n++){
    multiply(n);
    for(let j=0;j<=n;j++)C[1][n][j]=mod(power(7,-1)*defect(n,j));
    multiply(n);
    for(let j=0;j<=n;j++)assert.equal(defect(n,j),0);
  }
  function power(a,k){let x=1;const l=prime-1;for(let i=0;i<(k%l+l)%l;i++)x=mod(x*a);return x}
  function sumsFor(spec,number){
    const chain=number<productCount;
    const high=!degreeNine && number<5, rows=chain?mixed:high?large:small;
    const count=chain?21856:high?35868:17444, full=chain?11:high?14:10;
    const sample=chain?[0,325,941,1957,2281,3575,4927,5763,6589,7361,11002,13889,14901,18760,20432,23399]:high?bigSample:[0,325,941,1957,2281,3575,4927,5763,6589,7361,8742,9988,11100,12005,14235,17575];
    const [a,b,c]=[0,2,4].map(i=>exponents(spec[i],spec[i+1]));
    const [r,s,m,t]=spec.slice(6);
    assert.deepEqual(c,exponents(m,t).map((x,i)=>7*x+r*a[i]+s*b[i]));
    const inverse=new Map();
    for(let i=0;i<7;i++)for(let j=0;j<7;j++){
      const [key,fac]=radical(a.map((x,h)=>i*x+j*b[h]));
      inverse.set(key,[7*i+j,power(fac,-1)]);
    }
    assert.equal(inverse.size,49);
    // Work with integer powers of the three radicals until the last reduction.
    const table=new Map();
    function position(i,j,k){
      const id=(i+34)*41*41+(j+34)*41+k+34;
      if(!table.has(id)){
        const [key,fac]=radical(a.map((x,h)=>x*i+b[h]*j+c[h]*k));
        const [index,d]=inverse.get(key);
        table.set(id,[index,mod(fac*d)]);
      }
      return table.get(id);
    }
    return sample.map(index=>{
      const [a,b,c,u,v,w]=rows[index];
      let hash=0,length=0;
      for(let n=0;n<=(chain?15:high?17:14);n++){
        const cut=chain?(n<=11?n:[9,5,2,0][n-12]):high?(n<=14?n:n===15?8:n===16?2:0):(n<=10?n:n===11?8:n===12?5:n===13?1:0);
        const out=new Int32Array(dim*(cut+1)*(cut+2)/2);
        for(let i=u;i<=n-v-w;i++)for(let j=v;j<=n-i-w;j++){
          const d=new Int32Array(dim);
          const X=C[a][i-u],Y=C[b][j-v],Z=C[c][n-i-j-w];
          for(let l=0;l<X.length;l++)if(X[l])
          for(let m=0;m<Y.length;m++)if(Y[m])
          for(let t=0;t<Z.length;t++)if(Z[t]){
            const [k,f]=position(a-2*l,b-2*m,c-2*t);
            d[k]=mod(d[k]+f*X[l]*Y[m]*Z[t]);
          }
          let offset=0;
          for(let p=0;p<=cut;p++)for(let q=0;q<=cut-p;q++,offset+=dim){
            const z=n<=full ? +(p===i && q===j) : mod(choose(i,p)*choose(j,q));
            if(z)for(let k=0;k<dim;k++)out[offset+k]+=z*d[k];
          }
        }
        let offset=0;
        for(let l=0;l<=cut;l++)for(let m=0;m<=cut-l;m++)for(let k=0;k<dim;k++){
          const x=out[offset++];
          if(chain && skipChain(n,l,m,Math.floor(k/7),k%7))continue;
          length++;
          hash=(hash*257+mod(x))%1000000007;
        }
        assert.equal(offset,out.length);
      }
      assert.equal(length,count);
      return hash;
    });
  }
  return indices.map(i=>sumsFor(cases[i-1],i-1));
}
export {large,small,mixed,primes,exponents};
