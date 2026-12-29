// Integer checks of all box and height inequalities in FOUR-AFFINE.md.
// Units for exponents of A are twentieths. No floating estimates are needed.
import assert from 'node:assert/strict';
const D=23, cap=12, v=233, J=150, Bweight=33;
let C=0, sum=0;
const powers=Array(D+1).fill(-Infinity);
const leadOnly=Array(D+1).fill(-Infinity);
for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)
for(let c=0;c<=6;c++)for(let d=0;d<=6;d++){
  const f=b+c+d;
  if(f>11)continue;
  for(let j=0;j+a+f<=D;j++){
    const k=j+a,w=f+Math.max(0,k-cap);
    assert.ok(w<=11 && a+f<=17);
    C++;sum+=w;
    for(let p=0;p<=k+f;p++){
      const m=k+f-p;
      const leading=Math.min(f,m)-w, correction=m-2-w;
      assert.ok(leading<=Math.min(0,cap-p) && correction<=cap-p-2);
      powers[p]=Math.max(powers[p],leading,correction);
      leadOnly[p]=Math.max(leadOnly[p],m-w); // comparison with an unsplit estimate
    }
  }
}
assert.deepEqual([C,sum],[24402,192129]);
const M=343*(D+1);
const exponents=powers.map((x,p)=>{
  const y=Math.max(Math.min(0,cap-p),cap-p-2);
  assert.ok(x<=y && v+20*y>0);
  return y;
});
const add=list=>list.reduce((x,y)=>x+y,0);
assert.deepEqual([M,add(exponents),add(leadOnly)],[8232,-11,12]);
assert.ok(7n**23n*60n**7n<2n**107n);
assert.ok(256<961-128 && 17*2**16*2**17<=2**38);
assert.ok(C<2**15 && 38+5*23+1+107+15+2<=280);
const diff=(list)=>v*(C-M)-20*sum-20*343*add(list);
const margins=[J*(C-M)-280*M,Bweight*(C-M)-343*add(exponents.map((_,p)=>17+4*(D-p))),diff(exponents)];
assert.deepEqual(margins,[120540,14994,490]);
assert.ok(diff(leadOnly)<0);
console.log({C,M,sum,exponents,margins,unsplitTwentieths:diff(leadOnly)});
assert.equal(1+J+15+34+5*(D+1),320);
assert.ok(J+15+4*17+72<=310 && Bweight+6===39 && Bweight+17===50);

const H=100000000n;
for(const [b,r] of [[28200,0],[28500,10000000],[29000,5000000],[30000,2000000]]){
  // r=0 means B=1. Use 20*b*(r or 1) as the common denominator.
  const scale=20n*BigInt(b)*BigInt(r||1);
  const a=scale+H*(scale/BigInt(b));
  const l=r?H*(scale/BigInt(r)):0n;
  assert.ok(l<=a && (H-1n)*scale>=6n*scale+a);
  const tail=320n*scale+50n*l+(BigInt(v)+480n)*a/20n;
  const norm=2401n*(310n*scale+39n*l+BigInt(v)*a/20n);
  assert.ok(tail<130000n*scale && norm<99970000n*scale);
  assert.ok(norm<(H-1n)*scale && tail<(H-1n)*scale);
  console.log({b,r,intervals:2**(r?Number(H)/r:0),
    tailCeiling:Number((tail+scale-1n)/scale),normCeiling:Number((norm+scale-1n)/scale)});
}
