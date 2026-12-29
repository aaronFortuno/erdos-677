// Order ten. Check Hilbert-function sums and the layer-49 overlap count.
import assert from 'node:assert/strict';
function capacity(d){
  let sum=0;
  for(let i=0;i<=6;i++)for(let j=0;j<=6-i;j++)for(let k=0;k<=6-i-j;k++){
    const t=d-i-2*j-3*k;
    sum+=t<0?0:Math.min(2*t+1,6);
  }
  return sum;
}
assert.deepEqual([17,18].map(capacity),[484,494]);
for(const sign of [1,-1]){
  const histogram=Array(8).fill(0);
  const capped=v=>v.reduce((t,x)=>t+Math.min(x,6),0);
  let live=0,restricted=0,missing=0;
  for(let a=1;a<=29;a+=2)for(let b=0;b<=29-a;b+=2)for(let c=0;c<=29-a-b;c+=2){
    const d=29-a-b-c;
    const groups=Array.from({length:343},()=>[]);
    for(let i=0;i<=Math.min(a,6);i++)for(let j=0;j<=Math.min(b,6);j++)
    for(let k=0;k<=Math.min(c,6);k++)for(let l=0;l<=Math.min(d,6);l++)
      groups[49*((i+l)%7)+7*((j+l)%7)+(k+sign*l+7)%7].push([i,j,k,l]);
    for(const g of groups){
      histogram[g.length]++;
      if(g.length!==2)continue;
      // If both terms for each variable already occur at layer 50,
      // this pair contributes nothing new.
      if([a,b,c,d].some((x,i)=>g.every(e=>e[i]<2)||g.every(e=>e[i]>x-2))){
        live++;
        if(capped([a,b,c,d])===19)restricted++;
      }
    }
  }
  assert.deepEqual(histogram,[60900,76027,30471,34027,12411,12544,3430,3430]);
  assert.equal(live,28287);
  // Contributions from capped sum 19 have to fit in child sum 17.
  for(let a=-1;a<=27;a+=2)for(let b=0;b<=27-a;b+=2)for(let c=0;c<=27-a-b;c+=2){
    const d=27-a-b-c;
    if(capped([a,b,c,d])!==17)continue;
    const support=new Set();
    for(let i=0;i<=Math.min(a,6);i++)for(let j=0;j<=Math.min(b,6);j++)
    for(let k=0;k<=Math.min(c,6);k++)for(let l=0;l<=Math.min(d,6);l++)
      support.add(49*((i+l)%7)+7*((j+l)%7)+(k+sign*l+7)%7);
    missing+=343-support.size;
  }
  const upper=136178+live-restricted+missing;
  assert.deepEqual([restricted,missing,upper],[10857,9975,163583]);
  console.log({sign,histogram,live,restricted,missing,upper,needed:504*343});
}

// Distinct leading classes where e_j can take all the required values.
// Other coordinates traverse t consecutive residues, with either orientation.
function choices(b,t){
  const n=Math.min(6,b);
  let count=0;
  for(let i=0;i<7;i++){
    let ok=true;
    for(let j=0;j<t;j++)if((i+j)%7>n)ok=false;
    if(ok)count++;
  }
  assert.equal(count,b>=6?7:Math.max(0,b+2-t));
  return count;
}
let first=0,second=0;
const extended=[0,0,0];
for(let a=0;a<=28;a+=2)for(let b=0;b<=28-a;b+=2){
  const c=28-a-b;
  first+=choices(a,2)*choices(b,2)*choices(c,2);
  const term=choices(a+1,3)*choices(b,3)*choices(c,3);
  if(b>=4&&c>=4)second+=term;
  // Smallest even-degree index with initial cap b_i=2.
  extended[0]+=term;
  if(b>=4)extended[1]+=term;
  if(b>=4&&c>=4)extended[2]+=term;
}
assert.deepEqual([first,second],[14427,11732]);
const lower49=136178+first,lower48=lower49+3*second;
assert.deepEqual([lower49,lower48],[150605,185801]);
assert.deepEqual(extended,[12649,12187,11732]);
const extendedLower=extended.reduce((x,y)=>x+y,lower49);
assert.equal(extendedLower,187173);
console.log({first,second,lower49,lower48,extended,extendedLower});
