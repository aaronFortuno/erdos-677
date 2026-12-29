// Exact coefficient proof for the local determinant argument in BANDS.md.
// Run with Node.js >=20. No external packages. All coefficients are BigInts.
// Flatten u^i q^j to slot 8i+j (the largest power of q below is three).
function check(ok,msg='identity failed'){ if(!ok) throw Error(msg); }
function poly(a){return Array.isArray(a)?a:[BigInt(a)];}
function plus(...terms){
  const out=[];
  for(const a of terms.map(poly))for(let i=0;i<a.length;i++)out[i]=(out[i]??0n)+a[i];
  return out;
}
function times(...args){
  return args.map(poly).reduce((a,b)=>{
    const c=Array(a.length+b.length-1).fill(0n);
    for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
    return c;
  },[1n]);
}
function div(a,n){return a.map(x=>{check(x%n===0n,'non-integral');return x/n;});}
function power(a,n){return times(...Array(n).fill(a));}
const u=[0n,0n,0n,0n,0n,0n,0n,0n,1n], q=[0n,1n], E=[1n,-1n];
const m=30240n, w=plus(1,times(-1,u));
// A,...,D below are scaled by m,m^2,m^3,m^4.
const A=times(m/6n,w);
const B=times(m**2n/60n,w,plus(3,times(-7,u)));
const C=times(m**3n/126n,w,plus(3,times(-18,u),times(31,u,u)));
const D=times(m**4n/360n,w,plus(5,times(-55,u),times(239,u,u),times(-381,u,u,u)));
// Recover the Taylor coefficients of the normalized slope, same scaling.
const a=times(-1,A);
const b=plus(div(times(E,a,a),2n),times(-1,B,plus(1,q)),times(-2,q,A,a));
const c=plus(times(E,a,b),div(times(-1,E,E,a,a,a),3n),
  times(-1,C,plus(1,q,times(q,q))),
  times(q,A,plus(times(-2,b),times(3,E,a,a))),times(-4,q,q,B,a));
const d=plus(times(E,plus(times(a,c),div(times(b,b),2n))),
  times(-1,E,E,a,a,b),div(times(E,E,E,a,a,a,a),4n),
  times(-1,D,plus(1,q,times(q,q),times(q,q,q))),
  times(q,A,plus(times(-2,c),times(6,E,a,b),times(-4,E,E,a,a,a))),
  times(q,q,B,plus(times(-4,b),times(10,E,a,a))),times(-6,q,q,q,C,a));
const P=plus(times(2,b,b),times(-1,a,c));
const Q=plus(times(5,b,b,b),times(-5,a,b,c),times(a,a,d));
// Certify sign*(Q/m^6 - (c0+c1*q)P/(1000*m^4)) > 2^-28
// by mapping each rectangle onto the positive quadrant.
function certify(lo,hi,den,c0,c1,sign){
  const G=plus(times(sign,2n**28n,plus(times(1000,Q),
    times(-1,m,m,[BigInt(c0),BigInt(c1)],P))),-1000n*m**6n);
  let checked=0;
  for(let j=0;j<8;j++){
    const col=Array(28).fill(0n);
    for(let l=0;l<G.length;l++){
      if(G[l]===0n) continue;
      const i=Math.floor(l/8), h=l%8;
      check(i<=6 && h<=3,'bidegree');
      const U=times(power([lo,hi],i),power([den,den],6-i));
      const V=times(power([BigInt(j),BigInt(j+1)],h),power([8n,8n],3-h));
      for(let y=0;y<7;y++)for(let z=0;z<4;z++)col[4*y+z]+=G[l]*U[y]*V[z];
    }
    for(const x of col){
      check(x>0n,'sign on box '+j+' coefficient '+x);
      checked++;
    }
  }
  return checked;
}
const large=certify(0n,1n,256n,44,33,-1);
const small=certify(49n,225n,49n*225n,54,0,1);
console.log('Strictly positive transformed coefficients: '+large+' + '+small+' = '+(large+small)+'.');

// Independently enumerate the signed defect ratios for the examples in §4.
// This checks the arithmetic of the table, not the finite-search input.
function gcd(x,y){while(y)[x,y]=[y,x%y];return x;}
function bands(first,cutoff){
  let n=0;
  while(first<cutoff){first*=2n;n++;}
  return n;
}
for(const [k,Dk,Ak,early,late,perRatio,total] of [
  [8,105,13,14,8,88,1144],[9,280,31,16,9,100,3100],
  [10,252,37,18,9,108,3996]]){
  let U=1;
  for(let i=1;i<=k;i++)U=U/gcd(U,i)*i;
  check(U===k*Dk);
  let count=0;
  for(let a=1;a*a<Dk;a++)for(let b=a+1;a*b<=Dk;b++)
    if(gcd(a,b)===1 && Dk%(a*b)===0)count++;
  check(count===Ak);
  check(bands(65537n,BigInt(k)**10n)===early);
  check(bands(1n,32n*BigInt(k))===late);
  check(4*(early+late)===perRatio && Ak*perRatio===total);
  console.log('k='+k+' ratios='+count+' bound per ratio='+perRatio+' total='+total);
}
