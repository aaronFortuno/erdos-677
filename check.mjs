// Node.js 20+ (ES module). No packages or network needed.
// These are finite cross-checks. The proof does not extrapolate their outputs.
import assert from 'node:assert/strict';

function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
const lcm=(a,b)=>a/gcd(a,b)*b;
const big=x=>BigInt(x);
const lo=(a,b)=>a<b?a:b;
const hi=(a,b)=>a>b?a:b;
function block(x,k) {
  let z=1n;
  for (let i=1;i<=k;i++) z=lcm(z,big(x+i));
  return z;
}
function primesThrough(n) {
  const composite=new Uint8Array(n+1), primes=[];
  for(let p=2;p<=n;p++) {
    if(composite[p]) continue;
    primes.push(p);
    for(let i=p*p;i<=n;i+=p) composite[i]=1;
  }
  return primes;
}
const floorHit=(x,k,p)=>Math.floor((x+k)/p)>Math.floor(x/p);

// Independent integration by sweeping ALL discontinuities of the floors.
// The common scale makes endpoints integral, even when the location is rational.
function sweep(m,n,k,U,V,scale) {
  const cuts=new Set([U,V]);
  for(const z of [n,n+k,m,m+k]) {
    const top=big(z)*scale;
    for(let j=1n; j*U<=top; j++) {
      assert.equal(top%j,0n);
      if (top/j<=V) cuts.add(top/j);
    }
  }
  const sorted=[...cuts].sort((a,b)=>a<b?-1:a>b?1:0);
  let length=0n;
  for (let i=1;i<sorted.length;i++) {
    const u=sorted[i-1], v=sorted[i];
    const hit=x=>big(x+k)*2n*scale/(u+v)>big(x)*2n*scale/(u+v);
    if(hit(m)&&hit(n)) length+=v-u;
  }
  return length;
}

// Equation (3) by primitive directions, independent of the endpoint sweep.
function byRays(m,n,k,U,V,scale) {
  let length=0n;
  for(let s=2n;s*U<=big(m+k)*scale;s++)
    for(let r=1n;r<s;r++) {
      if(gcd(r,s)!==1n) continue;
      const left=hi(big(m)*scale/s,big(n)*scale/r);
      const right=lo(big(m+k)*scale/s,big(n+k)*scale/r);
      if (left>=right) continue;
      for(let h=1n;h*U<=right;h++) {
        assert.equal(left%h,0n);
        assert.equal(right%h,0n);
        length+=hi(0n,lo(right/h,V)-hi(left/h,U));
      }
    }
  return length;
}

function finite() {
  const primes=primesThrough(70);
  let scale=1n;
  for(let j=1n;j<=70n;j++) scale=lcm(scale,j);
  let pairs=0, incidences=0, nonzero=0, collisions=0;
  for(let k=1;k<=8;k++) {
    const blocks=Array.from({length:61},(_,x)=>block(x,k));
    const cap=block(0,k-1);
    const defects=blocks.map((z,x)=>{
      let product=1n;
      for(let j=1;j<=k;j++) product*=big(x+j);
      assert.equal(product%z,0n);
      return product/z;
    });
    for(let m=k;m<=60;m++) for(let n=0;n<=m-k;n++) {
      pairs++;
      const g=gcd(defects[m],defects[n]);
      assert.equal(cap%(defects[m]/g),0n);
      assert.equal(cap%(defects[n]/g),0n);
      if(blocks[m]===blocks[n]) collisions++;
      const U=big(2*k)*scale, V=big(7*k)*scale;
      const exact=sweep(m,n,k,U,V,scale);
      assert.equal(byRays(m,n,k,U,V,scale),exact);
      if(exact>0n) nonzero++;
      for(const p of primes) {
        if(p<=k) continue;
        const test=floorHit(m,k,p)&&floorHit(n,k,p);
        assert.equal(test,blocks[m]%big(p)===0n&&blocks[n]%big(p)===0n);
        incidences++;
      }
    }
  }
  // Non-vacuous controls outside the disjoint, equal-length theorem.
  assert.equal(block(4,3),block(13,2));
  assert.equal(block(2,3),block(3,3));
  assert.equal(collisions,0);
  assert(nonzero>0);
  console.log({pairs,nonzero,incidences,collisions});
}

function constants() {
  // sum_{i=0}^8 3^i/i! > 20, so exp(-3) < 1/20.
  let f=1n, partial=1n;
  for(let i=1n;i<=8n;i++) {f*=i; partial=partial*i+3n**i;}
  assert(partial>20n*f);
  // (1/12 - 1/40) / 144 = 7 / 17280.
  assert(7n*2600n>17280n);
  assert(1000000n>47n*8n*2600n);
  assert(47-4>2*20);
  // Two independent evaluations of the discrete triangle, for integer a.
  // Splitting at j=a+floor(a/3) gives floor(a^2/3) for twice the sum.
  for(let a=1;a<=1200;a++) {
    let twice=0;
    for(let j=a;j<=2*a;j++) twice+=Math.min(2*(j-a),2*a-j);
    assert.equal(twice,Math.floor(a*a/3));
  }
  console.log('Constant inequalities and discrete triangles passed.');
}

// The full upper cutoff k*(log k)^8 is not needed for this small illustration.
// For an exact interval endpoint p the floor test is exact in this range.
// Logs and the two real cutoffs use binary64. No floating-point proof is claimed.
function sample() {
  for(const k of [2048,8192,32768,131072]) {
    const L=Math.log(k), U=k*L, V=Math.floor(k*L*L), m=6*k*k;
    assert(Number.isSafeInteger(m+k));
    const ps=primesThrough(V).filter(p=>p>U&&floorHit(m,k,p));
    const total=ps.reduce((a,p)=>a+Math.log(p),0);
    const cases=[
      ['aligned 1/2',m/2],
      ['half-overlap 1/2',m/2+k/4],
      ['displaced 1/2',m/2-k],
      ['aligned 2/3',2*m/3],
      ['adjacent',m-k],
      ['initial',0],
    ];
    console.log('k='+k+'  later hits='+ps.length+'  Wm/(k log L)='+
                (total/(k*Math.log(L))).toFixed(5));
    for(const [name,n] of cases) {
      const both=ps.filter(p=>floorHit(n,k,p));
      const mass=both.reduce((a,p)=>a+Math.log(p),0);
      console.log('  '+name.padEnd(19)+' '+String(both.length).padStart(6)+
                  '  shared/Wm='+(mass/total).toFixed(5));
    }
  }
}

function obstruction() {
  // Both intervals end at multiples of every tested prime.
  // Equality of these signatures need not imply equality of LCMs.
  const k=12, ps=primesThrough(70).filter(p=>p>k);
  const modulus=ps.reduce((a,p)=>a*big(p),1n);
  const n=modulus-big(k), m=2n*modulus-big(k);
  assert(n+big(k)<=m);
  const multiple=(x,p)=>(x+big(k))/p>x/p;
  assert(ps.every(p=>multiple(m,big(p))&&multiple(n,big(p))));
  const M=x=>Array.from({length:k},(_,i)=>x+big(i+1)).reduce(lcm,1n);
  assert.notEqual(M(n),M(m));
  console.log('Finite prime test fooled by aligned blocks for '+ps.length+' primes.');
}
constants();
finite();
obstruction();
sample();
