// Dimensions over Q obtained directly from the leading monomials at n=50.
import assert from 'node:assert/strict';
for(const sign of [1,-1]){
  let full=0,all=0,direct=0,monomials=0;
  let smallest=343;
  for(let a=1;a<=27;a+=2)for(let b=0;b<=27-a;b+=2)for(let c=0;c<=27-a-b;c+=2){
    const d=27-a-b-c;
    const seen=new Set();
    for(let i=0;i<=Math.min(a,6);i++)for(let j=0;j<=Math.min(b,6);j++)
    for(let k=0;k<=Math.min(c,6);k++)for(let l=0;l<=Math.min(d,6);l++){
      seen.add(49*((i+l)%7)+7*((j+l)%7)+(k+sign*l+7)%7);
      monomials++;
    }
    const deficit=[a,b,c,d].reduce((s,x)=>s+Math.max(0,6-x),0);
    assert.equal(seen.size===343,deficit<=6);
    all++;
    if(seen.size===343)full++;
    direct+=seen.size;
    smallest=Math.min(smallest,seen.size);
  }
  assert.deepEqual([all,full,monomials,direct,smallest],[560,216,292418,136178,7]);
  console.log({sign,all,full,monomials,direct,extra:direct-343*full,smallest});
}
