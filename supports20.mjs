// Exhaustive support checks for RANKS20 §§2–3. Indices start at zero.
import assert from 'node:assert/strict';
const ids=[0,1,2,3], sum=v=>v.reduce((x,y)=>x+y,0);
const through=[[0,1],[0,2],[0,3]], other=[[1,2],[1,3],[2,3]], all=through.concat(other);
const specs=[
  [31,[30,30,30,30],38,39,39,8,9,33,4,6630],
  [30,[31,31,31,31],39,39,40,8,8,33,3,6895],
  [29,[32,32,32,32],39,40,40,7,8,35,2,7156],
  [28,[32,33,33,33],40,40,41,7,7,35,1,7266]
];
for(const [row,[start,M,A,B,E,x,y,p,b,expected]] of specs.entries()){
  const N=50-start, pairs=row%2?other:through;
  const cap=i=>i?B:A;
  function base(v){
    const n=50-sum(v);
    return n>=0 && n<=N && v.every((z,i)=>z>=4&&z+n<=M[i]) &&
      all.every(([i,j])=>v[i]+v[j]+n<=cap(i));
  }
  const terminals=new Set();
  let tails=0;
  for(const [i,j] of pairs){
    const [k,l]=ids.filter(z=>z!==i&&z!==j);
    for(let c=4;c<=46-E;c++){
      const d=50-E-c;
      const min=[];
      min[i]=p-(E-y); min[j]=p-(E-x); min[k]=p-c; min[l]=p-d;
      assert.ok(min[k]>=b&&min[l]>=b&&min[i]>=0&&min[j]>=0);
      // A replacement using r factors of xz contributes at least r at
      // both active indices, losing at most r at either passive index.
      for(let r=1;r<=b;r++){
        const w=min.slice();w[i]+=r;w[j]+=r;w[k]-=r;w[l]-=r;
        assert.ok(2*p-E+r>=2*p-cap(i));
        assert.ok(2*p-c-d+4-r>=2*p-cap(k));
        for(const [a,f] of all)if([a,f].filter(z=>z===i||z===j).length===1)
          assert.ok(w[a]+w[f]>=2*p-cap(a));
      }
      for(let n=0;n<=N;n++)for(let u=x;u<=E-n-y;u++){
        const v=[];v[i]=u;v[j]=E-n-u;v[k]=c;v[l]=d;
        if(!n){
          assert.ok(all.every(([a,f])=>(a===i&&f===j)||v[a]+v[f]<=cap(a)));
          terminals.add(v.join());
        }
        for(let h=1;h<=n;h++)for(let z=0;z<=h;z++){
          const w=v.slice();w[k]+=z;w[l]+=h-z;
          assert.ok(base(w));
          tails++;
        }
      }
    }
  }
  function used(v){
    if(row<3){
      const [,m,a,b]=specs[row+1];
      return v.every((x,i)=>x<=m[i])&&all.every(([i,j])=>v[i]+v[j]<=(i?b:a));
    }
    const j=v.indexOf(4);
    return v[0]<=(j>=1?32:33) && through.every(([i,k])=>v[i]+v[k]<=40)
      && other.every(([i,k])=>v[i]+v[k]<=(j>=2?40:41));
  }
  let count=0,trimmed=0;
  const ok=v=>base(v)||terminals.has(v.join());
  for(let a=4;a<=33;a++)for(let c=4;c<=33;c++)for(let f=4;f<=33;f++){
    const d=50-a-c-f;
    if(d<4||d>33)continue;
    const v=[a,c,f,d];
    if(!used(v))continue;
    count++;
    const i=ids.find(i=>v[i]>M[i]);
    if(i===undefined){assert.ok(ok(v));continue;}
    trimmed++;
    // Every nonleading term of L_t^21 t^(v-21 e_i).
    const [j,k,l]=ids.filter(t=>t!==i);
    for(let h=1;h<=21;h++)for(let z=0;z<=h;z++)for(let g=0;g<=h-z;g++){
      const w=v.slice();w[i]-=h;w[j]+=z;w[k]+=g;w[l]+=h-z-g;
      assert.ok(ok(w));
    }
  }
  assert.equal(count,expected);
  console.log({start,tails,count,trimmed,stripMonomials:terminals.size});
}
