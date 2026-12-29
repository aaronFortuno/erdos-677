// Integer checks for KERNEL.md and POLYNOMIAL.md. The three rank calculations are separate.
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

// Rational directions in §6, including a separated three-window example.
const partial=49*(136+21+1);
assert.equal(partial,7742);
assert.equal(odd[5]+40*partial,15003669);
assert.ok(odd[5]+40*partial<15100000 && 40*partial*1000<31*10000000);
assert.ok(1000*(15101000+6)<(190-31)*H);
assert.equal(300-42-15*19,-27);
assert.equal(100-42-5*19,-37);
assert.ok(2*12<=2**(H/20000000));
const starts=Array.from({length:12},(_,i)=>12+i).filter(i=>mod(i)===1||mod(i)===10);
assert.deepEqual(starts,[12,21,23]);
assert.ok(3**4*2<4**4); // 3 < 4 / 2^(19/100)

// KERNEL §8. Translations of the origin and dimension of the next test.
assert.ok(61*4*17*20*25<2**21);
assert.ok((unknown-equations)*3000000>24*equations);
assert.ok(unknown*2**21<2**100);
assert.ok(21*N+7*3000100<H-1 && 3000100+3*N<H);
assert.equal(50-6*7,8);
assert.equal(5*7,35);
assert.equal(39*40**2,62400);
assert.equal(49*(1140+120+10+1),62279);

// POLYNOMIAL §1. Check that pairwise separation by radical rotations
// fails only for the two representatives of the same label.
const exp=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
  const a=2**Math.max(0,i)*3**Math.max(0,j)*5**Math.max(0,k);
  const b=2**Math.max(0,-i)*3**Math.max(0,-j)*5**Math.max(0,-k);
  if(a<=b)continue;
  assert.ok(all.has(a+'/'+b) && b<8 && a*b<=60);
  exp.push([i,j,k,a/b]);
}
assert.equal(exp.length,22);
const dot=(x,i,j,k)=>((x[0]*i+x[1]*j+x[2]*k)%7+7)%7;
let separated=0;
for(const x of exp)for(const y of exp)if(x!==y){
  let ways=0;
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++)
    if(dot(x,i,j,k)===1 && dot(y,i,j,k)===0)ways++;
  if(ways===0)assert.deepEqual([x[3],y[3]].sort(),[2,4]);
  else {assert.equal(ways,7);separated++;}
}
assert.equal(separated,22*21-2);

// §§2-3. Bounds use n=0..29 and f equal to the sum of the last three exponents.
assert.ok(13n**7n>60n*4n**7n);
let C=0,weight=0;
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)
  for(let j=0;j+a+b+c+d<=29;j++){C++;weight+=b+c+d;}
const M=343*30;
assert.deepEqual([C,M,weight],[43218,10290,360150]);
assert.ok(28+24<=8*7);
assert.ok(2n**(48n+12n*29n)*7n**28n*60n**8n<2n**550n);
assert.ok(C<2**16 && 550+240+16===806);
assert.equal(240*C-808*M,2058000);
assert.equal(31*(C-M)-2*weight-29*M,2*1029);
assert.equal(1+256+48+12*30,665);
assert.equal(26*C-(50+4*14.5)*M,12348);
assert.ok(16+240+120+72<450);
assert.equal(H/10000000,10);
// Denominators in (1a) are cleared before comparison.
const den=76000n*10000000n;
const b0=den+BigInt(H)*(den/38000n), b1=BigInt(H)*(den/10000000n);
const lower=BigInt(H-1)*den;
assert.ok(665n*den+91n*b0/2n+50n*b1<lower);
assert.ok(2401n*(450n*den+31n*b0/2n+32n*b1)<lower);
assert.ok(120000n*den+24000n*(den+b0)<lower);

// §4. Linear bounds in d and b=log2(A).
assert.ok(343*19<=2**13 && 343*9-49*18===2205 && 49*19===931);
assert.ok(2401*25<=2**16 && 2401*12-343*24===20580 && 343*25===8575);
assert.ok(3n**18n*2n**216n<2n**250n && 3n**24n*2n**288n<2n**330n);
assert.ok(7n**18n*60n**6n<2n**90n && 7n**24n*60n**7n<2n**110n);
assert.ok(18+18<=7*6 && 24+24<=7*7);
assert.ok(250+90+13+2<400 && 36+54<100);
assert.ok(330+110+16+2<460 && 48+96<=144);
assert.ok(931*400<2205*180 && 931*100<2205*50);
assert.ok(8575*460<20580*200 && 8575*144<20580*61);
assert.ok(180+1+13<200 && 200+1+16<220);
assert.ok(200+250+1+12<120000 && 50+36+1<24000);
assert.ok(220+330+1+12<1000000 && 61+48+1<210000);
assert.ok(343*326<120000 && 343*68<24000);
assert.ok(2401*388<1000000 && 2401*85<210000);

// Sharper estimates for degree <=400, coefficient norm <=21.
assert.ok(2401*9601<2**25 && 32*21**3<2**19);
assert.ok(7n**7n*60n<16n**7n);
assert.ok((42n**24n*2n**27n)**7n*60n**30n<2n**(7n*190n));
assert.equal(7*(9601-3*1200)-9601,32406);
for(let m=1;m<=400;m++){
  const den=32406-21*m;
  if(m>=10)assert.ok(5*9601<2*den);
  else assert.ok(10*9601<3*den);
  assert.ok(9601*(190*m+4800*(19*m+4))<38000*m*den);
}
assert.ok(38025+1+24*6+5*9601<H && 16*21<2**9);
assert.ok(2401*(38025+24*9+72)<H);

// §5. Elementary defects from the seven-term product.
const defect=n=>[[0,2,1,2][n%4],+(n%3===2),+(n%5>=3)];
const residues=new Set(Array.from({length:60},(_,n)=>defect(n).join(',')));
assert.equal(residues.size,12);
for(const v of exp)for(const sign of [-1,1])
  assert.ok(residues.has(v.slice(0,3).map(x=>Math.max(0,sign*x)).join(',')));
assert.ok(400*(120000+24000*5)<H && 21<=2**5);
assert.ok(4*1000+2*5*1000<120000 && 4*1000<36000);
console.log({partial,starts,polynomialCentres:21*400,separated,C,M,weight});
console.log({original,odd,unknown,equations,minimumOmissions:4,patterns:minimum.length});
console.log('Arithmetic checks passed. Verify the three ranks separately.');
