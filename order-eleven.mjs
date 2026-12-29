// Order 11 on layer 50. Field ranks only, independent homogeneous formula.
import assert from 'node:assert/strict';
const p=10007;
const mod=x=>(x%p+p)%p;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
function power(x,t){
  let y=1;
  for(let n=(t%(p-1)+p-1)%(p-1);n>0;n>>=1){
    if(n&1)y=y*x%p;
    x=x*x%p;
  }
  return y;
}
function root([a,b]){
  const t=a*power(b,-1)%p;
  for(let x=1;x<p;x++)if(power(x,7)===t)return x;
  throw Error('root');
}
function points(ratios,sign){
  const [a,b,c]=ratios.map((v,i)=>power(root(v),i===2?-2*sign:-2));
  if(sign===1)return [[1,a,a*b%p],[1,a*c%p,a],[b,1,a*b%p],[b*c%p,1,b],[c,a*c%p,1],[b*c%p,c,1]];
  const z=a*b*c%p;
  return [[1,a,z],[1,a*c%p,a*c%p],[b,1,z],[b*c%p,1,b*c%p],[c,c*a%p,c],[c*b%p,c,c]];
}
const cap=[15,16,16,16],groups=Array.from({length:5},()=>[]);
for(let a=0;a<=17;a++)for(let b=0;b<=18;b++)for(let c=0;c<=18;c++){
  const v=[a,b,c,50-a-b-c];
  if(v[3]<0||v[3]>18)continue;
  const over=v.map((x,i)=>x-cap[i]),j=over.findIndex(x=>x>0);
  if(j<0)groups[0].push(v);
  else if(j===0&&over[0]===1&&v.slice(1).every(x=>x<=15))groups[1].push(v);
  else if(j>0&&over[j]===1&&v.every((x,i)=>i===j||x<=14))groups[2].push(v);
  else if(j===0&&over[0]===2&&v.slice(1).every(x=>x<=14))groups[3].push(v);
  else if(j>0&&over[j]===2&&v.every((x,i)=>i===j||x<=(i===0?11:12)))groups[4].push(v);
}

let cols=groups.flat();
const choose=Array.from({length:19},()=>new Int32Array(19));
choose[0][0]=1;
for(let i=1;i<=18;i++)for(let j=0;j<=i;j++)choose[i][j]=(choose[i-1][j]+(j?choose[i-1][j-1]:0))%p;
const multi=[];
for(let a=0;a<=7;a++)for(let b=0;b<=7-a;b++)for(let c=0;c<=7-a-b;c++)multi.push([a,b,c]);
assert.equal(multi.length,120);
function jets(q){
  const poly=[...q,1].map(x=>choose.map((row,i)=>Array.from({length:5},(_,k)=>row[k]*power(x,i-k)%p)));
  // [u^4] (q1+u)^a (q2+u)^b (q3+u)^c (1+u)^d.
  function pairs(A,B){
    return A.map(x=>B.map(y=>Array.from({length:5},(_,k)=>{
      let sum=0;
      for(let j=0;j<=k;j++)sum+=x[j]*y[k-j];
      return sum%p;
    })));
  }
  const left=pairs(poly[0],poly[1]),right=pairs(poly[2],poly[3]);
  return multi.map(([i,j,k])=>Float64Array.from(cols,([a,b,c,d])=>{
    if(a<i||b<j||c<k)return 0;
    const x=left[a-i][b-j],y=right[c-k][d];
    let z=0;
    for(let t=0;t<=4;t++)z+=x[t]*y[4-t];
    return (z%p)*(choose[a][i]*choose[b][j]*choose[c][k]%p)%p;
  }));
}
function ranks(pts){
  const M=pts.flatMap(jets);
  let stop=0,r=0;
  return groups.map(block=>{
    const start=stop;
    stop+=block.length;
    for(let j=start;j<stop&&r<M.length;j++){
      let i=r;while(i<M.length&&mod(M[i][j])===0)i++;
      if(i===M.length)continue;
      const v=M[i];M[i]=M[r];M[r++]=v;
      const inv=power(mod(v[j]),-1);
      for(let l=j;l<cols.length;l++)v[l]=mod(v[l])*inv%p;
      for(let m=r;m<M.length;m++){
        const w=M[m],f=mod(-w[j]);
        if(!f)continue;
        for(let l=j+1;l<cols.length;l++)w[l]+=f*v[l];
      }
    }
    return r;
  });
}
function upper(d){
  let total=0;
  for(let i=0;i<=7;i++)for(let j=0;j<=7-i;j++)for(let k=0;k<=7-i-j;k++)
     total+=Math.min(6,Math.max(0,2*(d-i-2*j-3*k)+1));
  return total;
}
const cases=[[1,[[5,4],[5,2],[6,5]]],[-1,[[6,1],[12,1],[6,5]]]];
assert.deepEqual(groups.map(g=>g.length),[560,78,165,55,30]);
assert.deepEqual([17,18,21,22,25].map(upper),[636,664,710,716,720]);
assert.ok(p**3+720*p**2<Number.MAX_SAFE_INTEGER);
const exportBasis=process.argv.includes('--basis');
if(!exportBasis){
   for(const [sign,ratios] of cases){
       const result=ranks(points(ratios,sign));
       assert.deepEqual(result,[555,632,710,716,720]);
       console.log({sign,result});
   }
   let cubic=0;
   for(const [a,b,c,d] of groups[3]){
     assert.equal(a,17);
     cubic+=[b,c,d].reduce((z,x)=>z*Math.min(7,32-2*x-2),1);
   }
   assert.equal(cubic,8071);
   const inputs=187173+cubic+groups[4].length*343;
   assert.equal(inputs,205534);
   assert.equal(720*343-inputs,41426);
   console.log({cubic,inputs,target:720*343,shortfall:720*343-inputs});
}

// A common K-basis. The 632 initial entries span the layer-49 image over K.
groups[0]=groups[0].filter(([a,b,c,d])=>!(a===2||b===3||c===3||d===3||a===3&&b===15));
groups[1]=groups[1].filter(([,b])=>b!==4);
groups[2]=groups[2].filter(([a,b,c,d])=>
    (a<=12&&[b,c,d].every(x=>x<=13||x===17))||
    (a===13&&b<=13&&[c,d].every(x=>x<=13||x===17))||
    (a===6&&b===13&&c===14&&d===17));
groups[3]=[];
groups[4]=groups[4].slice(0,10);
cols=groups.flat();
assert.deepEqual(groups.map(g=>g.length),[555,77,78,0,10]);
assert.equal(new Set(cols.map(v=>v.join(','))).size,720);
for(const [sign,ratios] of cases){
   const basis=ranks(points(ratios,sign));
   assert.deepEqual(basis,[555,632,710,710,720]);
   if(!exportBasis)console.log({sign,basis});
}
if(exportBasis)for(const [a,b,c] of cols)console.log((a*24+b)*24+c);
