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
const plan=["15/4 5 20/3","5/4 5/2 10","5 12/5 60","15/2 5 10/3","5/4 5/2 20","15/4 10/3 12","3/2 3 4/3","3 6 4/3","20/3 20 60","15 6 12/5","3/2 3 12","5/3 5 15","3 6 12","10/3 6/5 12/5"];
function collinear([a,b,c],[d,e,f],[g,h,i]){
  return (a*(e*i-f*h)+b*(f*g-d*i)+c*(d*h-e*g))%7===0;
}
function product(x,y,z){return x.a*y.a*z.b===x.b*y.b*z.a;}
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
  assert.equal(new Set([...current,...next]).size,34);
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
  const path=next.map(t=>{live=live.filter(m=>(m&t)!==t);return live.length});
  assert.equal(live.length,0);
  assert.equal(maxima([...current,...next]).best,11);
  const optimistic=maxima(other);
  assert.equal(optimistic.best,9);
  assert.equal(maxima(all).best,8);
  console.log({star,remainingAfterEachProposedTest:path,
    hypotheticalNonProductTriples:other.length,maximumAvoidingThem:optimistic.best,
    example:labels.filter((r,i)=>optimistic.sets[0]&(1<<i)).map(r=>r.name)});
}
console.log('Only a conditional plan. The 14 proposed exclusions require new proofs.');
