// Scope of the triple method. No claim that untested triples are impossible.
import assert from 'node:assert/strict';
const ratios=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
  const e=[i,j,k];
  const part=s=>e.reduce((v,x,l)=>v*[2,3,5][l]**Math.max(0,s*x),1);
  const a=part(1),b=part(-1);
  if(a>b)ratios.push({a,b,e,name:b===1?String(a):a+'/'+b});
}
const old=['5/4 5/2 5','3/2 3 6','15/2 15 30','15/4 20 6/5','5/3 10 60','10/3 12/5 20/3',
           '15 30 60','5/3 10/3 20/3','15/4 60 15/2','5/3 6/5 12/5','5/4 10 20','5/2 10 20',
           '15/2 3 6/5','15/4 3 12/5','3/2 6 12','15/2 20 12/5','3/2 6 4/3','10/3 6/5 20/3','5/3 3 15'];
import {plan} from './eleven-data.mjs';
function collinear([a,b,c],[d,e,f],[g,h,i]){
  return (a*(e*i-f*h)+b*(f*g-d*i)+c*(d*h-e*g))%7===0;
}
function product(x,y,z){return x.a*y.a*z.b===x.b*y.b*z.a;}
const todo=new Map();
for(const star of ['2','4']){
  const labels=ratios.filter(r=>r.name!==(star==='2'?'4':'2'));
  const all=[],other=[];
  for(let i=0;i<21;i++)for(let j=i+1;j<21;j++)for(let k=j+1;k<21;k++){
    const [x,y,z]=[labels[i],labels[j],labels[k]];
    if(!collinear(x.e,y.e,z.e))continue;
    const mask=(1<<i)|(1<<j)|(1<<k);
    all.push(mask);
    if(!product(x,y,z)&&!product(y,z,x)&&!product(x,z,y))other.push(mask);
  }
  assert.equal(all.length,152);
  const maskOf=s=>s.split(' ').reduce((m,t)=>{
    const i=labels.findIndex(l=>l.name===t);
    assert.ok(i>=0 && !(m&(1<<i)));return m|(1<<i);
  },0);
  const current=[...old,'4/3 12 '+star].map(maskOf);
  const next=plan.map(maskOf);
  assert.equal(new Set([...current,...next]).size,60);
  assert.ok([...current,...next].every(t=>other.includes(t)));
  function maxima(forbidden){
    let best=0,sets=[];
    function visit(mask,size,start){
      if(size>best){best=size;sets=[];}
      if(size===best)sets.push(mask);
      if(size+21-start<best)return;
      for(let j=start;j<21;j++){
        const trial=mask|(1<<j);
        if(!forbidden.some(t=>(t&trial)===t))visit(trial,size+1,j+1);
      }
    }
    visit(0,0,0);return {best,sets};
  }
  const exact=maxima(current);
  assert.equal(exact.best,12);assert.equal(exact.sets.length,1868);
  let live=exact.sets;
  const path=next.slice(0,14).map(t=>{live=live.filter(m=>(m&t)!==t);return live.length});
  assert.deepEqual(path,[1413,1057,729,503,295,207,152,97,61,37,20,9,2,0]);
  console.log({star,remainingTwelves:path});
  const summary=forbidden=>{
    const {best,sets}=maxima(forbidden);return [best,sets.length];
  };
  const first=[...current,...next.slice(0,14)];
  const second=[...current,...next.slice(0,25),next[26]];
  // Never use new case 26 (zero-based index 25).
  const proved=[...current,...next.filter((_,k)=>k!==25)];
  const results=[first,second,[...second,next[34]],proved].map(summary);
  assert.deepEqual(results,[[11,731],[11,2],[10,768],[9,1981]]);
  console.log({star,results});

  // Rebuild every exclusion of the four-group proof, independently of maxima().
  const groups=['5/4 5/2 5 10 20','15/4 15/2 15 30 60','5/3 10/3 20/3 6/5 12/5',
                '3/2 3 6 4/3 12 '+star];
  assert.equal(maskOf(groups.join(' ')),(1<<21)-1);
  const oldIndices=[[1,11,12],[3,7,9],[6,8,10,18],[2,15,17,20]];
  const newIndices=[[2,5,23,24,28,32,39],[25,27,29,30,31,33,34],
                    [14,35,36,37,38,40],[7,8,11,13]];
  const used=groups.flatMap((group,k)=>{
    const entries=group.split(' '),wanted=[];
    for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++)
      for(let l=j+1;l<entries.length;l++){
        if(k===3 && !(j<3 && l<5 || i===3))continue;
        wanted.push(maskOf([entries[i],entries[j],entries[l]].join(' ')));
      }
    const got=[...oldIndices[k].map(i=>current[i-1]),...newIndices[k].map(i=>next[i-1])];
    assert.deepEqual(got.sort(),wanted.sort());
    assert.ok(got.every(t=>proved.includes(t)));
    return got;
  });
  assert.equal(new Set(used).size,38);
  assert.equal(maxima(used).best,9);

  // The next two tests are hypothetical, not additional rank assertions.
  const optimistic=maxima(other);
  assert.deepEqual([other.length,optimistic.best,optimistic.sets.length],
                   star==='2'?[98,9,24]:[102,9,16]);
  // Minimum number of additional product exclusions in this hypothetical test.
  const productMasks=all.filter(t=>!other.includes(t));
  const options=optimistic.sets.map(m=>productMasks.filter(t=>(t&m)===t));
  assert.ok(options.every(row=>row.length>0));
  const solutions=new Set();
  let best=Infinity;
  function branch(chosen){
    if(chosen.length>best)return;
    const unmet=options.filter(row=>!row.some(t=>chosen.includes(t)));
    if(!unmet.length){
      if(chosen.length<best){best=chosen.length;solutions.clear();}
      solutions.add([...chosen].sort((a,b)=>a-b).join(','));
      return;
    }
    if(chosen.length===best)return;
    const row=unmet.reduce((a,b)=>a.length<=b.length?a:b);
    for(const t of row)branch([...chosen,t]);
  }
  branch([]);
  assert.deepEqual([best,solutions.size],star==='2'?[4,5]:[2,1]);
  const name=t=>labels.filter((r,i)=>t&(1<<i)).map(r=>r.name).sort().join(' ');
  console.log({star,hypotheticalMinimum:best,
    options:[...solutions].map(key=>key.split(',').map(Number).map(name).join(' | '))});

  // A different, sufficient plan starting from the 59 proved exclusions.
  const last=maskOf(groups[3]);
  const pending=all.filter(t=>(last&t)===t && !proved.includes(t));
  assert.equal(pending.length,12);
  for(const t of pending)todo.set(name(t),productMasks.includes(t));
  assert.equal(maxima([...proved,...pending]).best,8);
  const witness=maskOf(star==='2'?'5/4 15/4 5/2 15/2 3 10/3 2 6 20/3':
                                   '5/4 15/4 3/2 5 15 10/3 6/5 6 4');
  assert.ok(optimistic.sets.includes(witness));
  assert.ok((witness&maskOf('3 5 15'))!==maskOf('3 5 15'));
  assert.deepEqual(summary(all),[8,9]);
  console.log({star,hypotheticalNonProductTriples:other.length,
    remainingNines:optimistic.sets.length,maximumAvoidingAll152:8,
    example:labels.filter((r,i)=>witness&(1<<i)).map(r=>r.name)});
}
assert.equal(todo.size,21);
assert.equal([...todo.values()].filter(Boolean).length,7);
console.log('Conditional plan for eight. No additional exclusions asserted.');
for(const [triple,chain] of todo)console.log(chain?'product':'nonproduct',triple);
