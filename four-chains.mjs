// Six chains, FOUR-CHAINS.md. No matrix of the original polynomial is built.
// With --pivots the output is a JSON list of recoverable coefficient coordinates.
import assert from 'node:assert/strict';
const mod=(a,p=7)=>(a%p+p)%p;
const sum=v=>v.reduce((a,b)=>a+b,0);
const vector=k=>[Math.floor(k/49),Math.floor(k/7)%7,k%7];
const key=([a,b,c])=>a*49+b*7+c;
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function tests(g){
  assert.ok(g>0);
  let rows=0,values=0,edges=0,repeated=0;
  const byIndex=Array.from({length:343},(_,k)=>{
    const v=vector(k),value=sum(v)>g;
    const shifted=[0,1,2,3].filter(h=>{
      const w=v.map((a,j)=>mod(a-Number(j+1===h || j+1===(h+1)%4)));
      return sum(w)>g+5;
    });
    const wanted=[];
    if(value){values++;wanted.push([-1,rows++]);}
    edges+=shifted.length;
    if(value && shifted.length===4){shifted.pop();repeated++;}
    for(const h of shifted)wanted.push([h,rows++]);
    return wanted;
  });
  assert.equal(rows,values+edges-repeated);
  return {byIndex,rows,values,edges,repeated};
}
for(const [g,...wanted] of [[16,4,0,0],[14,20,0,0],[12,56,4,0],[10,117,40,1]]){
  const t=tests(g);assert.deepEqual([t.values,t.edges,t.repeated],wanted);
}
const counts=[];
for(let d=9;d<=33;d+=2){
  let raw=0,last=0,recovered=0;
  for(let n=0;n<=2*d;n++){
    const h=Math.min(n,Math.ceil((2000*(2*d-n)-568+16)/590));
    raw+=343*(h+1)*(h+2)*(h+3)/6;
    if(h!==n)continue;
    last=n;
    const g=4*d-2*n;
    if(g>=18)continue;
    const t=tests(g);
    assert.ok(n>=(t.edges?11:5));
    recovered+=6*t.rows;
  }
  counts.push({d,last,g:4*d-2*last,recovered,raw,left:raw-recovered});
}
assert.equal(counts[0].left,1141093);
assert.deepEqual(counts.map(t=>t.recovered),[1440,1440,504,144,24,0,0,0,0,0,0,0,0]);
assert.ok(2360*19-76>17*2590);

// Exact rational coefficients reduced modulo 31. Each basis element stays
// formal: we never replace a seventh root by a scalar in the residue field.
const p=31;
function pow(a,n){
  let x=1;assert.ok(a>0 && a<p);
  for(let i=0;i<mod(n,p-1);i++)x=x*a%p;
  return x;
}
function makeChain(ratios,sign,order){
  const r=ratios.map(([a,b])=>a*pow(b,-1)%p);
  const orient=[1,1,sign],origin=[0,0,0,0],lambda=[1];
  for(let j=0;j<3;j++){
    const i=order[j];
    origin[i]=orient[i]===1?j:j+1;
    lambda.push(lambda[j]*pow(r[i],orient[i])%p);
  }
  assert.equal(lambda[3],r[3]);
  // Coordinates of alpha^a * product lambda_origin^(9-2*l)
  // in the chain basis indexed by lambda_1, lambda_2, lambda_3.
  return (a,l)=>{
    const ex=[0,0,0,0],weights=l.map(t=>9-2*t);
    for(let j=0;j<3;j++){
      const i=order[j],signed=orient[i]*a[i];
      ex[j+1]+=signed;ex[j]-=signed;
    }
    for(let i=0;i<4;i++)ex[origin[i]]+=weights[i];
    let factor=1;
    for(let j=1;j<=3;j++)factor=factor*pow(lambda[j],Math.floor(ex[j]/7))%p;
    const index=key(ex.slice(1).map(x=>mod(x)));
    return {factor,index,multipliers:[...order.map(i=>weights[i]),weights[3]]};
  };
}

function recover(chains,n){
  const g=36-2*n,t=tests(g),size=t.rows*6;
  const pivots=Array(size),answer=[];
  // Scan H_n columns by total degree away from t4. Univariate field
  // exponents are in the order alpha1, alpha2, alpha3.
  for(let m=0;m<=n;m++)for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++){
    const l=[a,b,m-a-b,n-m];
    for(let k=0;k<343;k++){
      const u=vector(k),v=new Int32Array(size);
      for(let j=0;j<6;j++){
        const {factor,index,multipliers}=chains[j](u,l);
        for(const [h,row] of t.byIndex[index])
          v[j*t.rows+row]=mod(factor*(h===-1?1:multipliers[h]),p);
      }
      for(let i=0;i<size;i++){
        const lead=v[i]%p;
        if(!lead)continue;
        if(!pivots[i]){
          const inv=pow(lead,-1);
          for(let j=i;j<size;j++)v[j]=v[j]%p*inv%p;
          pivots[i]=v;
          answer.push([...l,...u]);
          break;
        }
        const row=pivots[i];
        for(let j=i;j<size;j++)v[j]+=(p-lead)*row[j];
      }
      if(answer.length===size)return answer;
    }
  }
  throw Error('Could not exhibit independent columns modulo '+p);
}
assert.ok(30+936*30**2<2**31);
const cases=[
  {sign:1,ratios:[[5,4],[5,2],[6,5],[15,4]]},
  {sign:-1,ratios:[[6,1],[12,1],[6,5],[60,1]]}
];
const report=[];
for(const {sign,ratios} of cases){
  const chains=permutations.map(order=>makeChain(ratios,sign,order));
  const layers=[10,11,12,13].map(n=>({n,columns:recover(chains,n)}));
  assert.deepEqual(layers.map(l=>l.columns.length),[24,120,360,936]);
  report.push({sign,ratios,layers});
}
if(process.argv.includes('--pivots'))console.log(JSON.stringify(report));
else {
  console.log(counts);
  for(const {sign,layers} of report)console.log({sign,ranks:layers.map(l=>l.columns.length),
    maxAffineDegree:layers.map(l=>Math.max(...l.columns.map(c=>l.n-c[3])))});
}
