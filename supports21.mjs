// Order 21. Check low-exponent blocks, all positive passive shifts,
// the two types of boundary strips and the projection batches.
import assert from 'node:assert/strict';
const ids=[0,1,2,3], sum=v=>v.reduce((x,y)=>x+y,0);
const through=[[0,1],[0,2],[0,3]], other=[[1,2],[1,3],[2,3]], all=through.concat(other);
function base(v){
  const n=50-sum(v);
  return n>=0 && n<=22 && v[0]>=3 && v.slice(1).every(x=>x>=4)
    && v.every((z,i)=>z+n<=(i?33:32))
    && all.every(([i,j])=>v[i]+v[j]+n<=40);
}
const blocks=new Map();
let cells=0,terminal=0,center=0,centerIn=0;
for(let n=0;n<=22;n++)for(let a=4;a<=33;a++)for(let b=4;b<=33;b++){
  const w=[a,b,47-n-a-b];
  if(!base([3,...w]))continue;
  assert.ok(Math.min(...w)>=7);
  for(let t=1;t<=n;t++)assert.ok(base([3+t,...w]));
  cells++; if(!n)terminal++;
  const f=w.map((x,i)=>Math.min(x,i===2?9:8));
  if(f[0]>=8&&f[1]>=8&&f[2]>=9){
    center++;
    centerIn+=w.reduce((t,y)=>t*Math.max(0,Math.min(7,33-2*y)),1);
    continue;
  }
  const freezes=w.map((x,i)=>x===7?i:-1).filter(i=>i>=0);
  if(!freezes.length){assert.equal(w[2],8);freezes.push(2)}
  const active=w.map((_,i)=>i).filter(i=>!freezes.includes(i));
  const q=47-sum(freezes.map(i=>w[i]))-8*active.length;
  assert.ok(active.length===1?q===25:active.length===2&&(q===24||q===23));
  const label=freezes.map(i=>i+'='+w[i]).join();
  if(!blocks.has(label))blocks.set(label,{q,active,excess:[]});
  blocks.get(label).excess.push(active.map(i=>w[i]-8).join());
}
for(const {q,active,excess} of blocks.values()){
  const want=[];
  for(let d=Math.max(0,q-22);d<=q;d++){
    if(active.length===1)want.push(String(d));
    else for(let j=0;j<=d;j++)want.push([j,d-j].join());
  }
  assert.deepEqual(excess.sort(),want.sort());
}
assert.deepEqual([blocks.size,terminal,49*center,centerIn],[7,378,112700,114443]);
console.log({cells,terminal,blocks:blocks.size,center,centerIn});
const strips=new Set();
for(const [i,j] of all){
  const [k,l]=ids.filter(z=>z!==i&&z!==j);
  const from=i?3:4,N=i?22:23,y=i?7:8;
  let tails=0;
  for(let c=from;c<=5;c++)for(let n=0;n<=N;n++)for(let u=7;u<=41-n-y;u++){
    const v=[];v[i]=u;v[j]=41-n-u;v[k]=c;v[l]=9-c;
    if(!n){
      assert.ok(all.every(([a,b])=>(a===i&&b===j)||v[a]+v[b]<=40));
      strips.add(v.join());
    }
    for(let d=1;d<=n;d++)for(let z=0;z<=d;z++){
      const w=v.slice();w[k]+=z;w[l]+=d-z;
      assert.ok(base(w));tails++;
    }
  }
  console.log({pair:[i+1,j+1],tails});
}
const counts=Array(6).fill(0);
for(let a=3;a<=34;a++)for(let b=4;b<=34;b++)for(let c=4;c<=34;c++){
  const d=50-a-b-c;
  if(d<4||d>34)continue;
  const v=[a,b,c,d],x=a+Math.max(b,c,d),y=Math.max(b+c,b+d,c+d);
  let t=-1;
  if(x<=40&&y<=40&&a<=32&&Math.max(...v)<=33)t=a>=4?0:Math.min(b,c,d)>=8?1:2;
  else if(y===41&&x<=40)t=a===3?4:3;
  else if(x===41&&y<=40&&a>=7&&a<=33)t=5;
  assert.equal(t>=0,base(v)||strips.has(v.join()));
  if(t>=0)for(let l=t;l<6;l++)counts[l]++;
}
assert.deepEqual(counts,[7156,7456,7534,7702,7786,7948]);
console.log({counts});
