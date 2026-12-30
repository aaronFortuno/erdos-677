// Verify supports for E=41,42,43 in STRIPS22.md.
import assert from 'node:assert/strict';
const ids=[0,1,2,3], sum=v=>v.reduce((x,y)=>x+y,0);
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
for(const mu of [[3,3,4,4],[3,3,3,4]]){
  let count=0,base=0,high=0,inner=0;
  const M=[32,33,33,33];
  function stage(v){
    const n=50-sum(v);
    assert.ok(n>=0 && n<=26 && v.every((x,i)=>x>=mu[i]));
    if(n<=25&&pairs.every(([i,j])=>v[i]+v[j]+n<=40)){
      if(v.every((x,i)=>x+n<=M[i]))return 0;
      if(n<=24&&v.every((x,i)=>x+n<=M[i]+1))return 1;
    }
    const match=(E,x,y,limit)=>pairs.some(([i,j])=>v[i]>=x&&v[j]>=y
      &&v[i]+v[j]+n===E&&n<=limit(i));
    if(match(41,7,7,()=>25))return 2;
    if(match(41,6,7,i=>i?24:25))return 3;
    if(match(42,6,7,i=>i?25:26))return 4;
    if(n<=26&&pairs.some(([i,j])=>i&&v[i]>=6&&v[j]>=7&&v[i]+v[j]+n===43))return 5;
    return Infinity;
  }
  for(const [i,j] of pairs){
    const [k,l]=ids.filter(t=>t!==i&&t!==j);
    for(const [target,E,x,N] of [[2,41,7,25],[3,41,6,i?24:25],[4,42,6,i?25:26],[5,43,6,26]]){
      if(target===5&&i===0)continue;
      for(let c=mu[k];c<=50-E-mu[l];c++){
        const d=50-E-c;
        for(let n=0;n<=N;n++)for(let u=x;u<=E-n-7;u++){
          const v=[];
          v[i]=u;v[j]=E-u-n;v[k]=c;v[l]=d;
          assert.ok(stage(v)<=target);
          for(let t=1;t<=n;t++)for(let a=0;a<=t;a++){
            const w=v.slice();w[k]+=a;w[l]+=t-a;
            assert.ok(stage(w)<target,JSON.stringify({target,v,w}));
            count++;
          }
        }
      }
    }
  }
  // Recover every terminal of the larger support by the tested strips.
  for(let a=mu[0];a<=33;a++)for(let b=mu[1];b<=33;b++)for(let c=mu[2];c<=33;c++){
    const d=50-a-b-c;
    if(d<mu[3]||d>33)continue;
    const v=[a,b,c,d];
    if(pairs.some(([i,j])=>v[i]+v[j]>42))continue;
    const z=stage(v);
    assert.ok(z<=4,JSON.stringify({v,z}));inner++;
    if(z===0)base++;
    if(z===1)high++;
  }
  console.log({mu,checkedShifts:count,base,high,inner});
}
