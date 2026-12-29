// FOUR-JETS.md. Certify the action of the shifted Euler operator on layer 50.
import assert from 'node:assert/strict';
const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const columns=[];
for(let a=0;a<=15;a++)for(let b=0;b<=16;b++)for(let c=0;c<=16;c++){
  const d=50-a-b-c;
  if(d<0||d>16)continue;
  const ex=[a,b,c,d],degrees=ex.map((l,i)=>32-Number(i===0)-2*l);
  if(degrees.reduce((s,x)=>s+Math.max(0,6-x),0)<=6)columns.push(ex);
}
assert.equal(columns.length,216);
const multi=[];
for(let k=0;k<=8;k++)for(let a=0;a<=k;a++)for(let b=0;b<=k-a;b++)multi.push([a,b,k-a-b]);
const higher=multi.slice(0,120).map(v=>v.map((_,j)=>multi.findIndex(u=>u.every((x,i)=>x===v[i]+Number(i===j)))));
const sums=multi.map(([a,b,c])=>a+b+c);
function certificate(p,ratios,sign){
  assert.ok(p>5 && p<=10007 && (p-1)%7!==0);
  const mod=x=>((x%p)+p)%p;
  function pow(a,n){
    let r=1;
    for(let e=modExp(n);e>0;e>>=1){
      if(e&1)r=r*a%p;
      a=a*a%p;
    }
    return r;
  }
  function modExp(n){return (n%(p-1)+p-1)%(p-1);}
  let inv=1;
  while(7*inv%(p-1)!==1)inv++;
  const alpha=ratios.map(([a,b])=>pow(a*pow(b,-1)%p,inv));
  const points=orders.map(order=>{
    const z=[0,0,0];let root=1;
    for(const i of order){
      const neg=i===2&&sign<0;
      if(!neg)z[i]=pow(root,-2);
      root=root*pow(alpha[i],neg?-1:1)%p;
      if(neg)z[i]=pow(root,-2);
    }
    assert.equal(root,alpha[3]);
    return z;
  });
  const matrix=[];
  for(const z of points){
    const table=z.map(q=>{
      const t=[[1,0,0,0,0,0,0,0,0]];
      for(let l=0;l<16;l++)t.push(t[l].map((x,i)=>(q*x+(i?t[l][i-1]:0))%p));
      return t;
    });
    const rows=Array.from({length:35},()=>new Float64Array(columns.length));
    const J=new Float64Array(multi.length);
    let index=0;
    for(const [a,b,c] of columns){
      // Taylor coefficients at z. Write jets in increasing total order.
      for(let i=0;i<multi.length;i++){
        const v=multi[i];
        J[i]=table[0][a][v[0]]*table[1][b][v[1]]*table[2][c][v[2]]%p;
      }
      for(let r=47;r<=50;r++){
        const count=[120,84,56,35][r-47];
        for(let i=0;i<count;i++){
          let x=(sums[i]-r)*J[i];
          for(let l=0;l<3;l++)x+=(multi[i][l]+1)*(z[l]-1)*J[higher[i][l]];
          J[i]=mod(x);
        }
      }
      for(let i=0;i<35;i++)rows[i][index]=J[i];
      index++;
    }
    matrix.push(rows);
  }
  const pivots=[],ranks=[];
  let rank=0;
  for(let i=0;i<35;i++){
    for(const block of matrix){
      const row=block[i];
      for(let j=0;j<row.length;j++){
        row[j]=mod(row[j]);
        if(!row[j])continue;
        if(!pivots[j]){
          const scale=pow(row[j],-1);
          pivots[j]=row.map(x=>mod(x)*scale%p);
          rank++;
          break;
        }
        const lead=row[j];
        for(let l=j;l<row.length;l++)row[l]-=lead*pivots[j][l];
      }
    }
    if([0,3,9,19,34].includes(i))ranks.push(rank);
  }
  return ranks;
}

// All 22 allowed ratios, with no choice between 2 and 4 needed.
const labels=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
  const v=[i,j,k];
  const part=t=>v.reduce((m,x,h)=>m*[2,3,5][h]**Math.max(0,t*x),1);
  if(part(1)>part(-1))labels.push({v,r:[part(1),part(-1)]});
}
assert.equal(labels.length,22);
const byVector=new Map(labels.map(x=>[x.v.join(),x]));
function det([a,b,c],[d,e,f],[g,h,i]){
  return a*(e*i-f*h)+b*(f*g-d*i)+c*(d*h-e*g);
}
const primes=[10007,101,103,107,109,31];
for(const p of primes)for(let t=2;t*t<=p;t++)assert.notEqual(p%t,0);
// Products of three residues and at most 216 unreduced elimination terms.
assert.ok(10007**3+216*10007**2<Number.MAX_SAFE_INTEGER);
for(const sign of [1,-1]){
  const tally={};
  let total=0;
  for(const a of labels)for(const b of labels)for(const c of labels){
    if(det(a.v,b.v,c.v)%7===0)continue;
    const d=byVector.get(a.v.map((x,j)=>x+b.v[j]+sign*c.v[j]).join());
    if(!d)continue;
    const ratios=[a.r,b.r,c.r,d.r];
    const prime=primes.find(p=>certificate(p,ratios,sign)[4]===210);
    assert.ok(prime,JSON.stringify({sign,ratios}));
    tally[prime]=(tally[prime]||0)+1;
    total++;
  }
  assert.equal(total,sign>0?846:1944);
  console.log({sign,total,tally});
}
