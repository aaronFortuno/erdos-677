// Order-13 rational boundary for start 44. Variable indices are zero-based.
import assert from 'node:assert/strict';
for(const p of [72661,82013])verify(p);
function verify(p){
const mod=x=>(x%p+p)%p;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
function power(x,t){
  let y=1;
  for(let n=(t%(p-1)+p-1)%(p-1);n>0;n>>=1){
    if(n&1)y=y*x%p;
    x=x*x%p;
  }
  return y;
}
function root(a,b=1,start=1){
  for(let x=start;x<p;x++)if(power(x,7)*b%p===a)return x;
  throw Error('missing root');
}
const omega=root(1,1,2);
assert.ok(p**3+5000*p*p<Number.MAX_SAFE_INTEGER);

function insert(basis,row){
  for(let k=0;k<row.length;k++){
    const c=mod(row[k]);
    if(!c)continue;
    const w=basis[k];
    if(w){
      for(let j=1;j<w.length;j++)row[k+j]-=c*w[j];
      continue;
    }
    const inv=power(c,-1);
    let last=row.length-1;
    while(last>k&&!mod(row[last]))last--;
    const b=basis[k]=new Uint32Array(last-k+1);
    for(let j=k;j<=last;j++)b[j-k]=mod(row[j])*inv%p;
    return 1;
  }
  return 0;
}
function branches(a){
 const F=[1,-14,49,-36], B=[1,0,0,0,0,0,0,0];
 function series(){
   const S=[[...B].map((x,i)=>+(i===0))];
   for(let j=1;j<=7;j++){
     const C=Array(8).fill(0);
     for(let r=0;r<8;r++)for(let d=0;d<=r;d++)C[r]+=B[d]*S[j-1][r-d];
     S.push(C.map(mod));
   }
   return S;
 }
 for(let r=1;r<8;r++){
   const S=series();let v=F[r]||0;
   for(let h=0;h<=Math.min(r,3);h++)v-=F[h]*power(a,-2*h)*S[7-2*h][r-h];
   B[r]=mod(mod(v)*power(7,-1));
 }
 return series().map((row,e)=>row.map(c=>c*power(a,e)%p));
}
const cache=new Map();
function branch(x){
 if(!cache.has(x))cache.set(x,branches(x));
 return cache.get(x);
}
function base(sign){
 const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
 R.push(R[0]*R[1]%p*power(R[2],sign)%p);
 return R;
}

function mod7(n){return (n%7+7)%7}
function cap44(R,sign,i,j){
 const sigma=[1,1,sign,-1];
 const C=[i,j].map(a=>Array.from({length:7},(_,h)=>branch(R[a]*power(omega,(i===a?1:-sigma[i]*sigma[j])*h)%p)));
 const Z=Array.from({length:7},(_,h)=>{
   const gi=mod(sigma[i]*(power(R[i]*power(omega,h)%p,-2)-1));
   const gj=mod(sigma[j]*(power(R[j]*power(omega,-sigma[i]*sigma[j]*h)%p,-2)-1));
   assert.ok(gi && gj);
   return [mod(-gi*power(gj,-1)),power(gj,4)*power(gi,-7)%p];
 });
 const basis=[];
 for(let l=1;l<=7;l++)for(let a=0;a<=l;a++){
   const b=l-a;
   for(let e=0;e<=Math.min(6,6-2*a);e++)for(let f=0;f<=Math.min(6,6-2*b);f++){
     const row=new Float64Array(210);
     for(let u=0;u<=7-l;u++)for(let v=0;v<=7-l-u;v++)for(let h=0;h<7;h++){
       const m=l+u+v,value=C[0][h][e][u]*C[1][h][f][v]%p;
       if(m<7)row[(m*(m+1)/2-1+a+u)*7+h]=value;
       else {
         const [z,w]=Z[h],d=11-a-u;
         row[189+h]+=value*power(z,d);
         row[196+h]+=(value*power(z,d-1)%p)*d;
         row[203+h]+=((value*power(z,d-2)%p)*w%p)*(d*(d-1)/2);
       }
     }
     insert(basis,row);
   }
 }

 assert.equal(basis.slice(0,203).filter(Boolean).length,203);
 const tails=[];
 basis.slice(203).forEach((w,i)=>{
   const t=new Float64Array(7);
   t.set(w,i);
   tails.push(t);
 });
 assert.equal(tails.length,4);
 return tails;
}
function passive(R,sigma,k){
 const L=R.map((x,i)=>mod(sigma[i]*(x*x-1)));
 const t=mod(-L[k]*power(L[0],-1));
 const basis=[];
 for(let x=6;x<=8;x++){
   const row=new Float64Array(3);
   for(let b=0;b<=4;b++){
     let f=[1,4,6,4,1][b];
     for(let u=0;u<b;u++)f*=x-u;
     for(let u=0;u<4-b;u++)f*=17-x-u;
     const d=24-x+b;
     row[0]+=f*power(t,d);
     row[1]+=f*d*power(t,d-1);
     row[2]+=f*d*(d-1)/2*power(t,d-2);
   }
   insert(basis,row);
 }
 assert.equal(basis.filter(Boolean).length,3);
}
for(const sign of [1,-1]){
 const R=base(sign),sigma=[1,1,sign,-1];
 const basis=[];
 for(const [i,j,k] of [[1,2,3],[1,3,2],[2,3,1]]){
   passive(R,sigma,k);
   for(let g=0;g<7;g++){
     const w=[0,0,0,0];
     w[k]=g; w[j]=mod7(-sigma[k]*sigma[j]*g);
     const S=R.map((v,r)=>v*power(omega,w[r])%p);
     for(const t of cap44(S,sign,i,j)){
       const row=new Float64Array(49);
       for(let h=0;h<7;h++){
         const a=w.slice();
         a[i]=h;
         a[j]=mod7(w[j]-sigma[i]*sigma[j]*h);
         row[7*a[1]+a[2]]=t[h];
       }
       insert(basis,row);
     }
   }
   const rank=basis.filter(Boolean).length;
   assert.equal(rank,k===3?28:49);
   console.log({p,sign,i:i+1,j:j+1,rank});
 }
}
}
