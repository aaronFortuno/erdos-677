// Support check for the order-22 tangent at pair (2,3).
import assert from 'node:assert/strict';
const ids=[0,1,2,3];
const sum=v=>v.reduce((x,y)=>x+y,0);
function base(v){
  const n=50-sum(v);
  return n>=0 && n<=22 && v[0]>=3 && v.slice(1).every(x=>x>=4)
    && v.every((z,i)=>z+n<=(i?33:32))
    && ids.every(i=>ids.every(j=>i===j||v[i]+v[j]+n<=40));
}
function sector(v){
  return sum(v)>=24 && sum(v)<=50 && v[0]>=3 && v[1]>=7 &&
    v[2]>=7 && v[3]>=4 && v[0]+v[3]>=8;
}
const groups=new Map();
let cells=0,tail=0,low=0,high=0,strip=0;
for(let a=3;a<=32;a++)for(let d=4;d<=33;d++)
for(let b=7;b<=36;b++)for(let c=7;c<=36;c++){
  const v=[a,b,c,d],l=sum(v);
  if(l>50||l<24)continue;
  if(a+d===7){
    strip++;
    for(let i=1;i<=50-l;i++)for(let u=0;u<=i;u++){
      assert.ok(sector([a+u,b,c,d+i-u]));tail++;
    }
    continue;
  }
  assert.ok(sector(v));cells++;
  for(const i of ids){
    if(l<50){const w=v.slice();w[i]++;assert.ok(sector(w))}
    for(const j of ids)if(i!==j)assert.ok(v[i]+v[j]+50-l<=42);
  }
  if(a<7&&d<7){
    const key=a+','+d;
    if(!groups.has(key))groups.set(key,{q:36-a-d,values:[]});
    groups.get(key).values.push([b-7,c-7].join());
  }else if(l<28){
    assert.ok(Math.max(...v)<=10);low++;
  }else{
    assert.ok(base(v));high++;
  }
}
for(const {q,values} of groups.values()){
  assert.ok(q<=28);
  const target=[];
  for(let l=Math.max(0,q-26);l<=q;l++)for(let d=0;d<=l;d++)target.push([d,l-d].join());
  assert.deepEqual(values.sort(),target.sort());
}
assert.equal(groups.size,11);
console.log({cells,strip,tail,groups:groups.size,low,high});
