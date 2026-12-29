// Small integer checks for KERNEL.md. The three rank calculations are separate.
import assert from 'node:assert/strict';

const P=11, mod=x=>(x%P+P)%P;
function inv(x) {
  for (let i=1;i<P;i++) if (mod(x*i)===1) return i;
  throw Error('nonunit');
}
const families=[
  [5,4,0,1,-1], [3,2,0,-1,1], [15,1,0,1,-1],
  [5,3,1,-1,-1], [15,2,1,1,1]
];
const groups=[[4,3,5,9],[2,4,8,8]];
const all=new Map();
for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++) for(let k=-1;k<=1;k++){
  const factors=[2,3,5],ex=[i,j,k];
  let a=1,b=1;
  for(let l=0;l<3;l++){
    a*=factors[l]**Math.max(0,ex[l]); b*=factors[l]**Math.max(0,-ex[l]);
  }
  if(a>b) all.set(a+'/'+b,[a,b]);
}
assert.equal(all.size,22);
const triples=[];
for(const [a,b,g,s,t] of families) {
  const [A,B,C,z]=groups[g];
  assert.equal(mod(B*B*inv(A)),C);
  assert.equal(mod(z**7),A);
  const row=[];
  for(const [u,value] of [[1,s*A],[2,t*B],[4,s*C]]){
    assert.equal(mod(a*u*inv(b)),mod(value));
    const hits=Array.from(all.values()).filter(([n,d])=>n*b===d*a*u);
    assert.equal(hits.length,1);
    const [n,d]=hits[0];
    assert.ok(n+d<=61 && n<=60*d && n!==2*d && n!==4*d);
    row.push(n+'/'+d);
  }
  triples.push(row);
}
assert.equal(new Set(triples.slice(0,4).flat()).size,12);
const labels=[...new Set(triples.flat())];
const minimum=[];
for(let mask=0;mask<2**labels.length;mask++){
  const out=labels.filter((_,i)=>mask>>i&1);
  if(out.length>4 || !triples.every(r=>r.some(x=>out.includes(x)))) continue;
  assert.equal(out.length,4);
  assert.ok(out.includes('15/1')||out.includes('30/1'));
  assert.ok(!out.includes('15/2')&&!out.includes('60/1'));
  minimum.push(out);
}
assert.equal(minimum.length,54);

// Gcd bound, counting admissible total degrees in the square.
const N=1500,s=211,H=100000000;
let unknown=0,equations=0;
for(let i=N-1;i<=2*N-2;i++){
  const cnt=2*N-1-i;
  if(i<=2*N-s-7) unknown+=cnt;
  if(i>=N && i<=2*N-s) equations+=cnt;
}
assert.deepEqual([unknown,equations],[1102314,1102305]);
assert.ok(61*100<2**13 && 2*2**13+1<2**16);
assert.ok((unknown-equations)*2000000>16*equations);
assert.ok(unknown*2**13<2**100);
assert.ok(13*N+7*2000100<H && 2000100+N<H && (s-1)*50===N*7);

function count(d){
  let ans=0;
  for(let e=0;e<=6;e++) for(let u=0;2*u+e<=d;u++) ans++;
  return ans;
}
function system(d,L,h,k,hh,kk){
  const size=count(d)**2*count(13);
  let rows=0,more=0,bits=16,cost=0;
  const triangle=a=>(a+1)*(a+2)/2;
  for(let n=0;n<=L;n++){
    const cut=(a,b)=>n<=L-3?n:n===L-2?a:n===L-1?b:0;
    const q=49*triangle(cut(h,k)), p=7*(triangle(cut(hh,kk))-triangle(cut(h,k)));
    const D=7n**BigInt(2*n)*15n**BigInt(Math.floor((2*n+12)/7))*16n*
      2n**BigInt(Math.ceil(4*n/7));
    const b=7*n+18+D.toString(2).length+(n>=L-2?28:0);
    rows+=q;more+=p;bits+=q*(b+8);cost+=p*(b+29);
  }
  assert.ok(rows+more<=size && size<65536);
  return [size,rows,more,rows+more,size-rows-more,bits,bits+cost];
}
const original=system(12,19,14,5,16,6),odd=system(13,20,15,5,17,7);
assert.deepEqual(original.slice(0,5),[54760,54439,280,54719,41]);
assert.deepEqual(odd,[64000,63602,350,63952,48,14693989,14815124]);
assert.ok(231*2**20<2**28 && 4**6*7*2**6<2**21);
assert.ok(60n*11n**7n<20n**7n);
// Bounds for the geometric tails and error constants.
assert.ok(253*2**(9*21+18+1)<2**300);
assert.ok(3*231*2**(8*20+18)<2**300);
assert.ok(39+4+2*17+2<100);
const B=14900000,scale=1000000,HH=650000000;
assert.ok(odd[6]<B);
assert.ok(B+1000<15*scale && B+1000<5*scale+7*H/25);
assert.equal(3*250-21*5-15*43,0);
assert.equal(250-21*5-5*43,-7*10);
assert.ok(B+506<scale+43*H/250);
assert.ok(7*B+506<scale+4*HH/25);
assert.ok(2*HH-10*(scale+4*HH/25)>0 && 4*HH-17*(scale+4*HH/25)>0);
assert.equal(7*(3*50-21)-(17+6*16)*8,-1);
assert.ok(7*(B+1000)<113*scale);
assert.ok(H===100*scale && HH>150*scale);
assert.ok((5*409-4*500)*H>5*500);
assert.ok(6*21>5*25 && 7*21<6*25);
console.log({original,odd,unknown,equations,minimumOmissions:4,patterns:minimum.length});
console.log('Arithmetic checks passed. Verify the three ranks separately.');
