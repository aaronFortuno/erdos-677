// Check the outer subdivisions used for order 20 and the invocation
// of the previously certified inner blocks. Run with Node.js 24.
import assert from 'node:assert/strict';
const sum=v=>v.reduce((a,b)=>a+b,0);
const indices=[0,1,2,3];
for(const start of [29,28]){
 const N=50-start,A=start===29?39:40;
 const M=start===29?[32,32,32,32]:[32,33,33,33];
 const levels=start===29?[[8,8,8,8],[9,9,9,9]]:[[7,8,8,8],[8,8,8,8],[9,9,9,9]];
 function inRegion(v){
   const n=50-sum(v);
   return n>=0&&n<=N&&v.every((x,i)=>x>=(i?5:4)&&x+n<=M[i]&&
     v.every((y,j)=>j<=i||x+y+n<=(i?40:A)));
 }
 const labels=new Map();
 let full=0,used=0,inner=0;
 for(let n=0;n<=N;n++)for(let a=4;a<=M[0]-n;a++)
 for(let b=5;b<=M[1]-n;b++)for(let c=5;c<=M[2]-n;c++){
   const v=[a,b,c,50-n-a-b-c];
   if(!inRegion(v))continue;
   if(!n){full++;if(Math.max(...v)<=32)used++;}
   if(n)for(const i of indices){
     const x=v.slice();x[i]++;
     assert.ok(inRegion(x));
   }
   for(let l=0;l<levels.length;l++){
     const B=levels[l],f=B.map((x,i)=>Math.min(v[i],x));
     const I=indices.filter(i=>B[i]===f[i]);
     if(I.length>=3){
       if(l+1<levels.length)continue;
       // Entire threshold-nine block is in the start-31 region.
       assert.ok(n<=19&&v.every((x,i)=>x+n<=30&&v.every((y,j)=>j<=i||x+y+n<=(i?39:38))));
       inner++;break;
     }
     const id=[l,...f].join();
     if(!labels.has(id))labels.set(id,{l,I,q:50-sum(f),actual:[]});
     labels.get(id).actual.push(I.map(i=>v[i]-f[i]).join());
     break;
   }
 }
 const maxima={};
 for(const {l,I,q,actual} of labels.values()){
   if(!I.length){assert.deepEqual(actual,['']);continue;}
   const odd=I.includes(0), pair=I.length===2;
   const top=!l?(pair?(odd?(start===29?23:25):24):(start===29?24:25)):
     levels[l][0]===8?22:pair?20:21;
   assert.ok(q<=top);
   const id=[l,I.length,odd?'odd':'even'].join();
   maxima[id]=Math.max(maxima[id]||0,q);
   const want=[];
   for(let d=Math.max(0,q-N);d<=q;d++){
     if(pair)for(let i=0;i<=d;i++)want.push([i,d-i].join());
     else want.push(String(d));
   }
   assert.deepEqual(actual.sort(),want.sort());
 }
 assert.equal(used,start===29?5767:5842);
 console.log({start,labels:labels.size,inner,full,used,maxima});
}
