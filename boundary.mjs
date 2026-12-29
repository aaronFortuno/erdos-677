// Exact local expansion tests for the equality case in ANCHOR.md.
// Output concerns only the low-degree forms. Torsion-freeness is a separate input.
const p=10007;
function check(b){if(!b)throw Error('check failed');}
for(let j=2;j*j<=p;j++)check(p%j!==0);
function inv(x){
  let r=1;
  for(let n=p-2;n>0;n>>=1){
    if(n&1)r=r*x%p;
    x=x*x%p;
  }
  check(r!==0);
  return r;
}
function mul(A,B){
  const c=A.map(()=>0);
  for(let i=0;i<A.length;i++)for(let j=0;i+j<A.length;j++)
    c[i+j]=(c[i+j]+A[i]*B[j])%p;
  return c;
}
function F(x){
  let res=x;
  for(const s of [1,4,9]){
    const f=mul(x,x);f[0]-=s;
    res=mul(res,f);
  }
  return res;
}
function local(r,a,b,n,d){
  const one=Array(n).fill(0);one[0]=1;
  const x=Array(n).fill(0), y=Array(n).fill(0);
  x[0]=a;x[1]=1;y[0]=b;
  const t=F(x).map(z=>r*z%p);
  const deriv=7*b**6-70*b**4+147*b*b-36;
  for(let i=1;i<n;i++) y[i]=((t[i]-F(y)[i])*inv(deriv))%p;
  check(F(y).every((z,i)=>(t[i]-z)%p===0));
  const M=Array.from({length:n},()=>[]);
  for(let i=0,X=one;i<=d;i++,X=mul(X,x)){
    for(let j=0,w=X;j<=d-i;j++,w=mul(w,y))
      w.forEach((v,l)=>M[l].push(v));
  }
  return M;
}
function rank(rows){
  const piv=[];
  for(const row of rows)for(let i=0;i<row.length;i++){
    const z=row[i];
    if(z===0)continue;
    if(!piv[i]){const a=inv(z);piv[i]=row.map(v=>v*a%p);break;}
    for(let j=i;j<row.length;j++)row[j]=(row[j]-z*piv[i][j])%p;
  }
  return piv.filter(Boolean).length;
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
let count=0;
for(let a=1;a*a<60;a++)for(let b=a+1;a*b<=60;b++){
  if(60%(a*b)!==0||gcd(a,b)!==1)continue;
  const r=b*inv(a)%p;
  const first=rank(local(r,0,0,14,2)), rows=[];
  for(const u of [-2,2])for(const v of [-2,2])rows.push(...local(r,u,v,7,4));
  const second=rank(rows);
  check(first===6 && second===15);
  count++;
}
check(count===22);
console.log('Full column rank for all 22 ratios: 6 for conics and 15 for quartics.');
