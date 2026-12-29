// Finite cross-checks for DENSITY.md. Run with Node.js >=20.
// The finite checks use BigInt or small exact integers. Only the last illustration uses logs.
import assert from 'node:assert/strict';

function gcd(a,b){while(b) [a,b]=[b,a%b]; return a;}
const lcm=(a,b)=>a/gcd(a,b)*b;
const Z=BigInt;
const seq=(n,d)=>Array.from({length:d},(_,j)=>Z(n+j+1));
const M=xs=>xs.reduce(lcm,1n);
const P=xs=>xs.reduce((a,b)=>a*b,1n);
let blocks=0, curves=0, directions=0, pairs=0, periods=0, repeated=0;

// Equation (2) and the two monotonicities of B in section 5.
// B has numerator sum (P/(n+i))^2 and denominator (sum P/(n+i))^2.
const less=([a,b],[c,d])=>a*d<b*c;
const last=[];
for(let n=0;n<=256;n++){
  let prev;
  for(let d=1;d<=32;d++){
    const xs=seq(n,d), A=P(xs), D=A/M(xs), U=M(seq(0,d));
    assert.equal(D%(P(seq(0,d))/U),0n);
    assert.equal(P(seq(0,d-1))%D,0n);
    assert(U<=4n**Z(d));
    const ws=xs.map(x=>A/x);
    const B=[ws.reduce((a,w)=>a+w*w,0n),ws.reduce((a,w)=>a+w,0n)**2n];
    if(d>=2){
      assert(less(B,prev));
      if(n>0) {assert(less(B,last[d])); curves++;}
    }
    prev=B; last[d]=B; blocks++;
  }
}
assert.equal(M(seq(4,3)),210n);
assert.equal(M(seq(13,2)),210n); // later block shorter, outside the theorem
assert.equal(M(seq(2,3)),M(seq(3,3))); // overlapping blocks

// Stress-test (4) and the covering by multiples in section 3 even when
// the two LCMs differ. Use every pair with gcd > cutoff and the actual
// minimum denominator, since the asymptotic cutoff and b>64 need not apply.
for(let k=2;k<=10;k++) for(let n=1;n<=64;n++) for(let gap=0;gap<=36;gap+=3){
  for(const ell of [k,2*k-1]){
    const m=n+k+gap, xs=seq(n,k), ys=seq(m,ell), cutoff=Z(k+1);
    const S=new Map(), hit=new Set();
    for(const x of xs)for(const y of ys){
      const g=gcd(x,y);
      if(g>cutoff){
        S.set((y/g).toString()+'/'+(x/g).toString(),[y/g,x/g]);
        hit.add(x);
      }
    }
    const D=[...S.values()].sort((p,q)=>less(p,q)?-1:less(q,p)?1:0);
    const B=Z(n+k)/cutoff, J=Z(D.length);
    // Exact interval width numerator and denominator.
    const W=Z(ell*(n+k)+m*k), V=Z(n*(n+k));
    assert((J-1n)*V<=B*B*W);
    let covered=M(seq(0,Number(cutoff))), mults=0n;
    if(D.length){
      const den=M(D.map(([,b])=>b));
      const total=D.reduce((s,[,b])=>s+den/b,0n);
      const min=D.reduce((s,[,b])=>s<b?s:b,B);
      assert((total-den/min)*V<=B*W*den);
      assert(Z(hit.size)*den<=J*den+Z(k)*total);
      for(const [,b] of D){
        const multiples=xs.filter(x=>x%b===0n);
        if(multiples.length>=2) repeated++;
        mults+=Z(multiples.length);
        const scaled=seq(Number(Z(n)/b),multiples.length);
        assert.equal(M(multiples),b*M(scaled));
        covered=lcm(covered,M(multiples));
      }
      assert(mults>=Z(hit.size));
    }
    assert.equal(covered%gcd(M(xs),M(ys)),0n);
    pairs++; directions+=D.length;
  }
}
assert(repeated>0);

// Complete-period covariance and boundary error for powers of primes.
// center(q,j)=q*(N_q(j)-r/q). Compare integer sums with the proof of (6).
for(const q of [2,4,8,16,3,9,27,5,25,7,11,13])
for(const v of [2,4,8,16,3,9,27,5,25,7,11,13])
for(const r of [1,3,7,16,29]){
  const T=lcm(q,v), N=217;
  const center=(q,j)=>q*(Math.floor((j+r)/q)-Math.floor(j/q))-r;
  let full=0, finite=0, square=0;
  for(let j=0;j<T;j++){
    full+=center(q,j)*center(v,j);
    square+=center(q,j)**2;
  }
  for(let j=109;j<109+N;j++)finite+=center(q,j)*center(v,j);
  if(gcd(q,v)===1)assert.equal(full,0);
  assert(square<=T*r*q);
  assert(Math.abs(finite*T-full*N)<=3*r*r*q*v*T);
  periods++;
}
console.log({blocks,curves,pairs,directions,repeated,periods});

// A finite illustration of g(x) at the paper's cutoff. No inference
// about the asymptotic constants is made from the sample. Here r is free.
const X=4_000_000, Y=Math.floor(1000*Math.sqrt(X)), max=X+512;
const composite=new Uint8Array(Y+1), g=new Float64Array(max+1);
let mu=0;
for(let p=2;p<=Y;p++){
  if(composite[p])continue;
  for(let j=p*p;j<=Y;j+=p)composite[j]=1;
  for(let q=p;q<=Y;q*=p){
    const logp=Math.log(p);
    mu+=logp/q;
    for(let i=q;i<=max;i+=q)g[i]+=logp;
  }
}
console.log('Finite illustration: X =',X,'Y =',Y,'mu =',mu.toFixed(5));
for(const r of [8,32,128,512]){
  let s=0,sum=0,err=0;
  for(let i=1;i<=r;i++)s+=g[X/2+i];
  for(let j=X/2+1;j<=X;j++){
    s+=g[j+r]-g[j];
    sum+=s/r;
    err+=(s/r-mu)**2;
  }
  console.log('r =',r,'mean W_r/r =',(2*sum/X).toFixed(5),
    'root mean square deviation from mu =',Math.sqrt(2*err/X).toFixed(5));
}
