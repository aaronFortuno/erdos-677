// Small, exact checks for PROGRESSIONS.md. Run the separate PowerShell
// verifier for the finite rank certificate.
import assert from 'node:assert/strict';

const P = 11;
function mod(x) { return ((x % P) + P) % P; }
function inv(x) {
  for (let i=1;i<P;i++) if (mod(x*i)===1) return i;
  throw Error('zero residue');
}
const labels=new Set();
for (const [a,b,sigma,tau] of [[5,4,1,-1],[3,2,-1,1],[15,1,1,-1]]) {
  const values=[1,2,4].map(f=>mod(f*a*inv(b)));
  assert.deepEqual(values, [mod(4*sigma),mod(3*tau),mod(5*sigma)]);
  for (const f of [1,2,4]) {
    const r=f*a/b; // denominator divides 4
    let matches=0;
    for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++) for(let k=-1;k<=1;k++){
      const ex=[i,j,k], primes=[2,3,5];
      let num=1,den=1;
      for(let h=0;h<3;h++){
        num*=primes[h]**Math.max(0,ex[h]);
        den*=primes[h]**Math.max(0,-ex[h]);
      }
      if (num*b===den*f*a) matches++;
    }
    assert.equal(matches,1);
    assert.ok(r>1 && r!==2 && r!==4 && r<=60);
    labels.add(r);
  }
  // Factor exponents in the rational coordinates after reducing the radicals.
  for(let n=0;n<=19;n++) for(let j=0;j<=n;j++)
    for(let k=0;k<=n-j;k++) for(let l=0;l<=n-j-k;l++){
      const lo=-2*(j+k+l);
      assert.ok(Math.ceil((lo-12)/7)>=-Math.floor((2*n+12)/7));
      assert.ok(Math.floor((-2*k-4*l)/7)>=-Math.ceil(4*n/7));
    }
}
assert.equal(labels.size,9);
assert.equal(mod(3*3*inv(4)),5);
assert.ok(60n*11n**7n < 20n**7n);
function count(d){
  let ans=0;
  for(let b=0;b<=6;b++) for(let u=0;2*u+b<=d;u++) ans++;
  return ans;
}
assert.equal(count(12)**2*count(13),54760);
let rows=0,partial=0,bits=16;
for(let n=0;n<=19;n++){
  const h=n<=16?n:n===17?14:n===18?5:0;
  const q=49*(h+1)*(h+2)/2;
  const D=7n**BigInt(2*n)*15n**BigInt(Math.floor((2*n+12)/7))*16n*
    2n**BigInt(Math.ceil(4*n/7));
  const b=7*n+18+D.toString(2).length+(n>=17?27:0);
  bits+=(b+8)*q; rows+=q;
  if(n>=17) partial+=q;
}
assert.ok(210*2**19<2**27);
assert.deepEqual([rows,partial,bits],[54439,6958,12006339]);
const cutoff=100000000, cost=12100500, scale=1050000;
assert.ok(bits<12100000);
assert.ok(cost<14*scale && 14*(cost-5*scale)<cutoff);
assert.ok(14*(cost+6)<3*cutoff && cost<cutoff);
assert.equal(11*40-31*14,6);
assert.ok(280*scale<3*cutoff);
assert.ok(bits+38*partial<12400000 && 38*partial*1000<53*5000000);
assert.ok(1000*(12400500+6)<(200-53)*cutoff);
assert.ok(23<2**(cutoff/5000000) && mod(23-12)===0);
assert.ok(10*5<cutoff); // 20 L^3 < L^(31/10) at the control scale
assert.ok(4*14>5*11);
console.log({rows,partial,bits,labels:labels.size,local:21-labels.size/3});
console.log('Small arithmetic checks passed. Run VerifyProgressions.ps1 for the rank.');
