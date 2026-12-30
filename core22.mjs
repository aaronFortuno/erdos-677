// Support enumeration and a separate check of the four derivative steps.
import assert from 'node:assert/strict';
const p=72661,mod=x=>(x%p+p)%p;
const sum=v=>v.reduce((x,y)=>x+y,0);
function tuples(d){
 const out=[];
 for(let a=0;a<=d;a++) for(let b=0;b<=d-a;b++) for(let c=0;c<=d-a-b;c++)
   out.push([a,b,c,d-a-b-c]);
 return out;
}
const groups=Array.from({length:10},()=>[]);
for(const v of tuples(50)){
 const [a,b,c,d]=v;
 if(a<3||b<3||c<4||d<4)continue;
 const x=a+Math.max(b,c,d),y=50-a-Math.min(b,c,d);
 let h=-1;
 if(Math.max(x,y)<=42&&a<=32&&Math.max(b,c,d)<=33){
   if(Math.max(x,y)<=40)h=b>=4?0:1;
   else if(Math.max(x,y)<=41)h=2;
   else h=x===42?4:3;
 }else if(y===43&&x<=42){
   for(const [i,j,z] of [[1,2,5],[1,3,6],[2,3,a===3?7:8]]){
     if(v[i]+v[j]===43&&v[i]>=6&&v[j]>=7){
       assert.equal(h,-1);h=v[i]===6?9:z;
     }
   }
 }
 if(h>=0)groups[h].push(v);
}
let n=0;
assert.deepEqual(groups.map(g=>n+=g.length),[7534,7911,8371,8546,8666,8696,8726,8756,8786,8790]);
const choose=Array.from({length:51},()=>Array(52).fill(0));
for(let d=0;d<=50;d++){
 choose[d][0]=1;
 for(let a=1;a<=d;a++)choose[d][a]=mod(choose[d-1][a]+choose[d-1][a-1]);
}
const powers=x=>{let w=[1];for(let i=1;i<=50;i++)w.push(mod(x*w[i-1]));return w};
const alpha=tuples(22).map(v=>v.slice(0,3)).sort((a,b)=>sum(a)-sum(b)),D4=tuples(4);
const key=([i,j,k])=>i*600+j*24+k,ids=new Map(alpha.map((r,l)=>[key(r),l]));
const succ=alpha.map(r=>[600,24,1].map(t=>ids.get(key(r)+t)));
const deg=alpha.map(sum);
const count=d=>(d+1)*(d+2)*(d+3)/6;
let entries=0;
for(const pt of [[11,162,21003],[1,0,72660]]){
 const pts=pt.map(powers);
 const term=(v,r)=>{
   let z=1;
   for(let i=0;i<3;i++){
     if(v[i]<r[i])return 0;
     z=mod(z*choose[v[i]][r[i]]);z=mod(z*pts[i][v[i]-r[i]]);
   }
   return z;
 };
 for(const g of groups)for(const v of [g[0],g.at(-1)]){
   let a=alpha.map(r=>term(v,r));
   for(let t=0;t<4;t++){
     const next=Array(count(21-t));
     for(let l=0;l<next.length;l++){
       let z=(deg[l]-47-t)*a[l];
       for(let j=0;j<3;j++)z+=(alpha[l][j]+1)*(pt[j]-1)*a[succ[l][j]];
       next[l]=mod(z);
     }
     a=next;
   }
   // Direct Leibniz expansion. Each weight is 4! times four binomial factors.
   const terms=D4.map(q=>[v.map((d,i)=>d-q[i]),q.reduce((z,r,i)=>mod(z*choose[v[i]][r]),24)]).filter(x=>x[1]);
   for(let l=0;l<count(18);l++){
     let z=0;for(const [w,m] of terms)z+=m*term(w,alpha[l]);
     assert.equal(a[l],mod(z));entries++;
   }
 }
}
console.log({counts:groups.map(g=>g.length),entries});
