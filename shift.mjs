// Recompute sample rows independently, using an unreduced formal variable U.
// U will be the inverse square of the relevant seventh root.
import assert from 'node:assert/strict';
const mod=x=>((x%11)+11)%11;
const W=20, dim=49, base=62279, count=62391;
const sample=[0,1,46,293,927,1234,3456,6999,9790,13773,15203,19991,27763,32971,37456,41003,48382,55011,60123,62399];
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
  for(let j=0;j<=n;j++)C[1][n][j]=mod(8*defect(n,j));
  multiply(n);
  for(let j=0;j<=n;j++)assert.equal(defect(n,j),0);
}
function power(a,k){let x=1;for(let i=0;i<(k%10+10)%10;i++)x=mod(x*a);return x}
function terms(r,e,n){
  const row=Array(7).fill(0);
  for(let j=0;j<=n;j++){
    const m=e-2*j,q=Math.floor(m/7);
    row[m-7*q]=mod(row[m-7*q]+C[e][n][j]*power(r,q));
  }
  return row.map((x,i)=>[i,x]).filter(([,x])=>x!==0);
}
function choose(n,k){
  if(k>n)return 0;
  let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;
  return mod(c);
}
const rows=[];
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)
for(let u=0;u<=(13-a)/2;u++)for(let v=0;v<=(13-b)/2;v++)for(let w=0;w<=(13-c)/2;w++)
  if(a||u!==6)rows.push([a,b,c,u,v,w]);
assert.equal(rows.length,62400);
function checksums(p,q,z){
  const r=mod(q*q*power(p,-1));
  assert.equal(power(z,7),p);
  const F=[p,q,r].map(t=>Array.from({length:7},(_,e)=>Array.from({length:21},(_,n)=>terms(t,e,n))));
  return sample.map(index=>{
    const dst=new Int32Array(count);
    function add([a,b,c,u,v,w],sign){
      let pos=0,more=base;
      for(let n=0;n<=20;n++){
        const h=n<18?n:n===18?15:n===19?3:0;
        const layer=[];
        for(let i=u;i<=n-v-w;i++)for(let j=v;j<=n-i-w;j++){
          const d=new Int32Array(dim);
          for(const [x,X] of F[0][a][i-u])for(const [y,Y] of F[1][b][j-v])for(const [t,Z] of F[2][c][n-i-j-w]){
            const m=x-t,l=y+2*t,ex=Math.floor(m/7),ey=Math.floor(l/7);
            d[7*(m-7*ex)+l-7*ey]+=sign*X*Y*Z*power(p,ex)*power(q,ey);
          }
          layer.push([i,j,d.map(mod)]);
        }
        for(let k=0;k<=h;k++)for(let l=0;l<=h-k;l++){
          const out=new Int32Array(dim);
          for(const [i,j,d] of layer){
            const factor=n<18 ? +(i===k&&j===l) : mod(choose(i,k)*choose(j,l));
            if(factor)for(let t=0;t<dim;t++)out[t]+=factor*d[t];
          }
          if(n===18&&k+l===15){
            for(let j=0;j<7;j++,more++)for(let i=0;i<7;i++)dst[more]+=power(z,i)*out[7*i+j];
          }else for(const v of out)dst[pos++]+=v;
        }
      }
      assert.equal(pos,base);assert.equal(more,count);
    }
    const row=rows[index];
    add(row,1);add([0,row[1],row[2],6,row[4],row[5]],-1);
    let sum=0;
    for(const x of dst)sum=(257*sum+mod(x))%1000000007;
    return sum;
  });
}
const sums=[checksums(4,3,9),checksums(2,4,8)];
assert.deepEqual(sums,[[242221024,468476362,671461338,196891015,404721794,654613063,13285222,388459580,191749298,240527618,602843051,501902036,976836728,555680440,791887737,824780491,805002196,410097977,182760764,248405485],[242221024,468476362,671461338,196891015,588691634,813129499,901204055,629212245,509576549,138645809,616974152,82076757,118448953,121740822,539081429,847702477,858473581,33727206,602029302,520156086]]);
console.log('Recomputed 20 shifted row checksums for each group.');

// Hadamard exponents in SHIFT.md. Count one more bit per row
// for the differences and a final bit for expansion into monomials.
let baseBits=17,extendedBits=17,baseRows=0,newRows=0;
for(let n=0;n<=20;n++){
  const h=n<=17?n:n===18?14:n===19?3:0;
  const q=49*(h+1)*(h+2)/2, p=n===18?112:0;
  const D=7n**BigInt(2*n)*15n**BigInt(Math.floor((2*n+12)/7))*16n*
    2n**BigInt(Math.ceil(4*n/7));
  const b=7*n+18+D.toString(2).length+(n>=18?28:0);
  baseRows+=q; newRows+=p;
  baseBits+=q*(b+9); extendedBits+=q*(b+9)+p*(b+30);
}
assert.deepEqual([baseRows,newRows,baseBits,extendedBits],[62279,112,14323746,14362050]);
assert.equal(rows.length-baseRows,121);
assert.equal(rows.length-count,9);
const B=14370000;
assert.ok(extendedBits<B);
for(const [H,d,scale,embeddings,simple] of [
    [100000000,14,1040000,1,825],
    [650000000,15,1000000,7,845]]){
  // Deviation exponent 23/(10d), divisor exponent 7/10.
  assert.ok((embeddings*B+510-scale)*10*d<23*H);
  assert.ok(B+1000<d*scale);
  assert.ok((B+1000-3*scale)*10*d<(69-3*d)*H);
  assert.ok(B+1000<H);
  assert.ok(((1000-simple)*d-2300)*H>=1000*d*scale);
}
console.log({baseRows,newRows,baseBits,extendedBits,remaining:rows.length-count});
