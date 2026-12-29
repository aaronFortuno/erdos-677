// Cover certificate. Use a separate formal variable U and reduce by prime valuations.
// U will be the inverse square of the relevant seventh root.
import assert from 'node:assert/strict';
const cases=[[15,4,20,1,6,5,1,-2,2,1],[5,3,10,1,60,1,-1,2,1,1],[10,3,12,5,20,3,-1,-2,2,1],[4,3,12,1,2,1,2,2,1,2],[4,3,4,1,12,1,-1,2,1,1],[15,4,60,1,15,2,-1,2,1,2],[5,3,6,5,12,5,1,2,1,1],[5,4,10,1,20,1,2,-1,2,1],[5,2,10,1,20,1,3,-2,2,1],[15,2,3,1,6,5,-1,2,1,1],[15,4,3,1,12,5,-1,2,1,1],[3,2,6,1,12,1,3,-2,2,1],[15,2,20,1,12,5,1,-2,2,1],[3,2,6,1,4,3,2,-3,2,1],[10,3,6,5,20,3,-2,-3,2,1],[5,3,3,1,15,1,1,2,1,1]];
const primes=[2,3,5], seven=k=>((k%7)+7)%7;
function exponents(x,y){
  const ans=primes.map(p=>{
    let i=0;
    while(x%p===0){i++;x/=p;}
    while(y%p===0){i--;y/=p;}
    return i;
  });
  assert.equal(x*y,1);return ans;
}
function monomials(degree){
  const rows=[];
  for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)
  for(let u=0;u<=(degree-a)/2;u++)for(let v=0;v<=(degree-b)/2;v++)for(let w=0;w<=(degree-c)/2;w++)
    rows.push([a,b,c,u,v,w]);
  return rows;
}
const large=monomials(11),small=monomials(9);
assert.equal(large.length,35937);
assert.equal(small.length,17576);
function compute(prime,indices){
  const mod=x=>((x%prime)+prime)%prime;
  function radical(ex){
    const rem=ex.map(seven);
    const fac=ex.reduce((a,x,i)=>mod(a*power(primes[i],(x-rem[i])/7)),1);
    return [rem[0]*49+rem[1]*7+rem[2],fac];
  }
  function choose(n,k){
    if(k>n)return 0;
    let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;
    return mod(c);
  }
  const W=17, dim=49;
  const bigSample=[0,998,3382,5086,6370,9217,12123,15912,18901,20937,23870,25913,28551,30003,33142,35936];
  const C=Array.from({length:8},()=>Array.from({length:W+1},(_,n)=>new Int32Array(n+1)));
  for(let e=0;e<=7;e++)C[e][0][0]=1;
  function multiply(n){
    for(let e=2;e<=7;e++){
      const row=C[e][n];
      row.fill(0);
      for(let i=0;i<=n;i++)for(let j=0;j<=i;j++)for(let k=0;k<=n-i;k++)
        row[j+k]+=C[1][i][j]*C[e-1][n-i][k];
      for(let l=0;l<=n;l++)row[l]=mod(row[l]);
    }
  }
  const f=[1,-14,49,-36];
  function defect(n,j){
    let x= j===0 && n<=3 ? f[n] : 0;
    for(let l=0;l<=Math.min(3,j);l++)x-=f[l]*C[7-2*l][n-l][j-l];
    return mod(x);
  }
  for(let n=1;n<=W;n++){
    multiply(n);
    for(let j=0;j<=n;j++)C[1][n][j]=mod(power(7,-1)*defect(n,j));
    multiply(n);
    for(let j=0;j<=n;j++)assert.equal(defect(n,j),0);
  }
  function power(a,k){let x=1;const l=prime-1;for(let i=0;i<(k%l+l)%l;i++)x=mod(x*a);return x}
  function sumsFor(spec,number){
    const high=number<5, rows=high?large:small;
    const count=high?35868:17444, full=high?14:10;
    const sample=high?bigSample:[0,325,941,1957,2281,3575,4927,5763,6589,7361,8742,9988,11100,12005,14235,17575];
    const [a,b,c]=[0,2,4].map(i=>exponents(spec[i],spec[i+1]));
    const [r,s,m,t]=spec.slice(6);
    assert.deepEqual(c,exponents(m,t).map((x,i)=>7*x+r*a[i]+s*b[i]));
    const inverse=new Map();
    for(let i=0;i<7;i++)for(let j=0;j<7;j++){
      const [key,fac]=radical(a.map((x,h)=>i*x+j*b[h]));
      inverse.set(key,[7*i+j,power(fac,-1)]);
    }
    assert.equal(inverse.size,49);
    // Work with integer powers of the three radicals until the last reduction.
    const table=new Map();
    function position(i,j,k){
      const id=(i+34)*41*41+(j+34)*41+k+34;
      if(!table.has(id)){
        const [key,fac]=radical(a.map((x,h)=>x*i+b[h]*j+c[h]*k));
        const [index,d]=inverse.get(key);
        table.set(id,[index,mod(fac*d)]);
      }
      return table.get(id);
    }
    return sample.map(index=>{
      const [a,b,c,u,v,w]=rows[index];
      let hash=0,length=0;
      for(let n=0;n<=(high?17:14);n++){
        const cut=high?(n<=14?n:n===15?8:n===16?2:0):(n<=10?n:n===11?8:n===12?5:n===13?1:0);
        const out=new Int32Array(dim*(cut+1)*(cut+2)/2);
        for(let i=u;i<=n-v-w;i++)for(let j=v;j<=n-i-w;j++){
          const d=new Int32Array(dim);
          const X=C[a][i-u],Y=C[b][j-v],Z=C[c][n-i-j-w];
          for(let l=0;l<X.length;l++)if(X[l])
          for(let m=0;m<Y.length;m++)if(Y[m])
          for(let t=0;t<Z.length;t++)if(Z[t]){
            const [k,f]=position(a-2*l,b-2*m,c-2*t);
            d[k]=mod(d[k]+f*X[l]*Y[m]*Z[t]);
          }
          let offset=0;
          for(let p=0;p<=cut;p++)for(let q=0;q<=cut-p;q++,offset+=dim){
            const z=n<=full ? +(p===i && q===j) : mod(choose(i,p)*choose(j,q));
            if(z)for(let k=0;k<dim;k++)out[offset+k]+=z*d[k];
          }
        }
        length+=out.length;
        for(const x of out)hash=(hash*257+mod(x))%1000000007;
      }
      assert.equal(length,count);
      return hash;
    });
  }
  return indices.map(i=>sumsFor(cases[i-1],i-1));
}
const sums=compute(31,cases.map((_,i)=>i+1));
assert.deepEqual(sums,[[633472912,526812089,892032578,716843626,669571772,854314254,957589092,9022982,948371486,331136823,558858869,678942141,184109384,24566580,331977787,951869446],[633472912,395614269,412070806,237022403,929879000,753720208,124729528,752451718,316045675,406456013,625493835,483450720,519353513,298296993,199141506,971761902],[633472912,577866417,12504422,871880989,738402842,39870495,387677589,275443259,868337823,567853161,619456902,414158552,30345942,780584682,693787793,181415776],[633472912,911754240,151118279,415795472,326494206,558452419,318970995,788416966,650501280,991511876,440226101,89153812,606639857,881321720,517785259,958517849],[633472912,263174339,538009508,455529490,784245805,837330223,418436963,143500101,141524670,458276258,690311002,395503123,242745551,119406335,250284929,387859658],[565191505,367788748,196866801,547189965,208708625,979634340,875787762,231397870,495357241,693394674,262120128,273625523,159928884,948910075,192434869,191128620],[565191505,456983192,96465982,530587825,720998926,767912267,608641972,674556440,291872964,411097658,569857634,177648272,172190447,14791506,225401204,886661320],[565191505,6603975,443564454,32823764,154608741,327872484,638955994,448214878,962360546,164231559,476872271,847495751,806635813,777764418,587694793,515847564],[565191505,557268928,326846542,140668529,888447763,881378473,264113507,684818821,126820576,173076548,196731230,132711316,78502115,801296860,986837987,319061300],[565191505,506392589,483576405,13769711,76982863,986237472,162696673,813279438,368366019,848060853,719156271,931815719,818539438,310397677,350721788,944957259],[565191505,748417963,535607804,168973332,288046166,206334599,642500796,742491989,557440209,579550039,78887142,532590513,250100360,563890358,192434869,106772644],[565191505,65479710,381233594,218185639,711574477,444693260,224010055,926077126,313770528,359083297,259106399,201327283,585625766,222148906,327395159,176618408],[565191505,824511565,114480461,871749786,880560239,186284454,121466625,977213227,522051304,954588121,548802350,527307241,301412294,54456844,350721788,788292093],[565191505,734044637,50825397,234479917,98872288,550069366,798182702,926077126,279971854,359083297,360693967,201327283,133323354,648802000,327395159,815274888],[565191505,981441219,943500520,980702503,212041049,350286261,393492749,62403283,195039324,178460817,256418755,433948217,760471582,220178844,657343378,740485902],[565191505,912151973,919931610,267716153,591973064,859681536,750284340,917728867,804044712,80054580,79062262,825442107,585772666,675459338,225401204,661547828]]);
assert.deepEqual(compute(37,[6]),[[565191505,363177177,70921797,86548563,523218590,912510890,93492597,62049477,453024169,624139608,617426540,394619348,820406196,100604449,526593738,319260994]]);
console.log('Recomputed 16 row checksums per matrix, including the second prime.');

// Check the two complete partitions and all arithmetic margins of COVER.md.
const previous=[[5,4,5,2,5,1],[3,2,3,1,6,1],[15,2,15,1,30,1]];
const tag=(a,b)=>a+'/'+b;
const all=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
  const ex=[i,j,k];
  const value=sgn=>ex.reduce((n,x,l)=>n*primes[l]**Math.max(0,sgn*x),1);
  if(value(1)>value(-1))all.push(tag(value(1),value(-1)));
}
assert.equal(all.length,22);
for(const last of [3,4]){
  const partition=[...previous,...cases.slice(0,3),cases[last]];
  const labels=partition.flatMap(t=>[0,2,4].map(i=>tag(t[i],t[i+1])));
  assert.deepEqual(labels.sort(),all.filter(t=>t!==tag(last===3?4:2,1)).sort());
}
let bits=16,total=0,cost=0;
for(let n=0;n<=17;n++){
  const h=n<=14?n:n===15?8:n===16?2:0;
  const q=49*(h+1)*(h+2)/2;
  const D=7n**BigInt(2*n)*60n**BigInt(Math.ceil((2*n+18)/7));
  const b=7*n+18+D.toString(2).length+(n>=15?25:0);
  bits+=q*(b+8);total+=q;
  if(n>=15)cost+=n*q;
}
assert.ok(171*2**17<2**25);
assert.deepEqual([bits,total,cost],[7199145,35868,38612]);
assert.ok(18*7*29*30**2<2**31 && 7*30**4<2**31 && 171*30**3<2**31);
assert.ok(15*7*26*36**2<2**31 && 7*36**4<2**31 && 120*36**3<2**31);
assert.ok(384*36**2+36<2**31 && 2*36**2<32767);
const H=100000000, den=12500000;
const bCover=bits+2*cost;
const bOld=14693989+40*7742;
const loss=4*cost,oldLoss=80*7742;
assert.ok((bCover+1000+loss*(H/den))*150<13*H);
assert.ok((bOld+1000+oldLoss*(H/den))*3<H);
assert.equal(3*50*3-21*3-8*50,-13);
assert.equal(3*50-21*3-2*50,-13);
assert.ok(2*122<=2**(H/den));
const indices=Array.from({length:122},(_,i)=>122+i).filter(i=>(i*i-122*122)%341===0);
assert.deepEqual(indices,[122,153,188,219]);
assert.ok(12**3*2<16**3);
console.log({monomials:large.length,total,bits,cost,indices,labels:21,maximum:14});

// The degree-nine rows have a different last four layers.
let totalSmall=0,bitsSmall=16,costSmall=0;
for(let n=0;n<=14;n++){
  const h=n<=10?n:n===11?8:n===12?5:n===13?1:0;
  const q=49*(h+1)*(h+2)/2;
  const D=7n**BigInt(2*n)*60n**BigInt(Math.ceil((2*n+18)/7));
  const b=7*n+18+D.toString(2).length+(n>=11?25:0);
  bitsSmall+=q*(b+8);totalSmall+=q;
  if(n>=11)costSmall+=n*q;
}
assert.deepEqual([bitsSmall,totalSmall,costSmall],[2921347,17444,39200]);
assert.ok((bitsSmall+2*costSmall+1000+4*costSmall*(H/den))*200<9*H);
for(const [excess,h] of [[5,8],[3,5],[1,1],[-1,0]])
  assert.ok(200*excess-84-125*h<=-9);
assert.ok(12**8*2**5<32**8);

// Exhaust all subsets of the available labels, including cases with no 2 or 4.
const earlier=[[15,1,30,1,60,1],[5,3,10,3,20,3]];
for(const last of [3,4]){
  const names=all.filter(t=>t!==tag(last===3?4:2,1));
  const groups=[...previous,...cases.slice(0,3),cases[last],...earlier,...cases.slice(5)];
  const masks=groups.map(t=>[0,2,4].reduce((x,i)=>{
    const bit=names.indexOf(tag(t[i],t[i+1]));
    assert.ok(bit>=0 && !(x&(1<<bit)));
    return x|(1<<bit);
  },0));
  const maxima=[0,0,0],ways=[0,0,0];
  const sizes=[9,13,20];
  for(let subset=0;subset<1<<21;subset++){
    let first=0;
    while(first<masks.length && (subset&masks[first])!==masks[first])first++;
    if(first<9)continue;
    let size=0;
    for(let x=subset;x;x&=x-1)size++;
    for(let i=0;i<3;i++)if(first>=sizes[i]&&size>=maxima[i]){
      if(size>maxima[i]){maxima[i]=size;ways[i]=0;}
      ways[i]++;
    }
  }
  console.log({last:last===3?2:4,maxima,ways});
  assert.deepEqual(maxima,[14,13,12]);
  assert.equal(ways[0],1296);
}

assert.ok(2*115<=2**(H/den));
assert.deepEqual(Array.from({length:115},(_,i)=>115+i).filter(i=>(i*i-115*115)%(341*37)===0),[115,226]);
