// Exact checks for TRIPLES.md. Run with Node.js. No packages required.
function check(value,msg){if(!value)throw Error(msg);}
function monomials(d){
  let n=0;
  for(let b=0;b<=6 && b<=d;b++)n+=1+Math.floor((d-b)/2);
  return n;
}
const n=monomials(23), cols=n**3, rows=49*38*37*36/6;
check(cols===421875 && rows===413364,'degree 23 dimensions');
console.log('Degree 23:',cols,'columns,',rows,'rows, surplus',cols-rows);
for(const d of [6,7])check(7*d-2*monomials(d)<=11,'parity bound');
check(monomials(16)===51 && monomials(48)===163,'counts');
// Theorem 1. Integer cross-multiplication, tenths where needed.
check(49n*751n**3n*100n < 86n*6n*1000n*159n**2n*163n,'simplex');
check(86*2200<14*15000 && 26*721+10*(37+30+2)<22000,'box 1');
check(24*721+10*(51+30+2)<22000,'box 1 extension');
check(49*2170+48*(15100+29+16*216)<1000000,'leading term norm');
check(15100+29+16*217+3*8<20000,'finite sum');
check((4000n-657n)*2n**38n>555500n*1000000000n,'example');
check(7n**10n < 2n**29n && 15n<16n && 60n<64n,'log inputs');
// Exact upper bound for 7^(2m) 60^ceil((2m+18)/7)
// over all m: check residues, then the increment for seven more.
for(let m=0n;m<7n;m++){
  const D=7n**(2n*m)*60n**((2n*m+24n)/7n);
  check(D**5n<2n**(37n*m+110n),'denominator residues');
}
check((7n**14n*60n**2n)**5n<2n**259n,'denominator induction');
// Theorem 2, triangle bounds with the a common denominator 1000.
let sq=0n;
for(let j=0n;j<=26n;j++)sq+=(26502n-1000n*j)**2n;
check(49n*sq*10n<9n*2n*51n*59480n**2n,'triangles');
check(59500*1024-9000>=59480*1024,'floor bound');
check(9*44<400 && 26*27<44*16,'box 2');
check(17408>50*320 && 65535>180*364,'Wronskian orders');
check(170<3*64 && 1100*17*64<(3*64-170)*2**40,'rectangle');
check(52*13+7*30100<250000 && 53*13+7*30100<250000,'resultant');
check(2**40>250000*144*81*364 && 2**40>500000*2*80*81,'final contradiction');
function majorant(A,F,T,Z){
  let u=0n;
  // Upper bound times 2^(7T+7Z), coefficients bounded by 2^F.
  const shift=7*T+7*Z;
  for(let i=1;i<=7;i++){
    u+=1n<<BigInt(shift+F+(2*i-2)*A-i*T);
    if(i>1)u+=1n<<BigInt(shift+F+(i-2)*A-i*Z);
  }
  check(u<(1n<<BigInt(shift-Z)),'implicit series');
}
majorant(9,18,80,40);
majorant(14,20,160,60);
console.log('Inequalities and implicit-series bounds passed.');

function ratios(keep){
const v=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
 const a=2**Math.max(-i,0)*3**Math.max(-j,0)*5**Math.max(-k,0);
 const b=2**Math.max(i,0)*3**Math.max(j,0)*5**Math.max(k,0);
 if(b>a&&(j||k||b===keep))v.push({a,b,p:[i,j,k],key:b+(a===1?'':'/'+a)});
}
return v;
}
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const dot=([a,b,c],[x,y,z])=>a*x+b*y+c*z;
function triples(v){
 const res=[];
 for(let i=0;i<v.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)
 if(dot(cross(v[i].p,v[j].p),v[k].p)%7===0)res.push([k,j,i]);
 return res;
}
function capCounts(v,t){
  const count=Array(22).fill(0);
  const links=v.map(()=>[]);
  for(const [i,j,k] of t)links[k].push([i,j]);
  const chosen=Array(21).fill(false),masks=Array.from({length:9},()=>[]);
  const valid=new Uint8Array(1<<21);
  function visit(start,size){
    count[size]++;
    const m=chosen.reduce((z,c,i)=>c?z|(1<<i):z,0);
    valid[m]=1;
    masks[size].push(m);
    for(let k=start;k<21;k++){
      if(links[k].some(([i,j])=>chosen[i]&&chosen[j]))continue;
      chosen[k]=true;
      visit(k+1,size+1);
      chosen[k]=false;
    }
  }
  visit(0,0);
  // Sort the cap sizes. Test all possible largest two caps for total
  // at least 19 and every candidate for the third in their complement.
  const all=(1<<21)-1;
  let two=0,three=0;
  for(let i=8;i>=7;i--)for(let j=i;j>=Math.ceil((19-i)/2);j--){
    for(const a of masks[i])for(const b of masks[j])if(!(a&b)){
      two=Math.max(two,i+j);
      const c=all^(a|b);
      for(let d=c;d;d=(d-1)&c)if(valid[d]){
        let k=0;
        for(let z=d;z;z&=z-1)k++;
        three=Math.max(three,i+j+k);
      }
    }
  }
  check(two===15 && three===19,'unions of caps');
  console.log('Maximum union sizes for two and three subsets:',two,three);
  return count;
}
// Independent construction of the projective grid and all 57 lines.
// A subset may use at most two points of each line.
function secondCount(){
  const grid=[[1,0,0]];
  for(let i=-2;i<=2;i++){
    grid.push([i,1,0]);
    for(let j=-1;j<=1;j++)grid.push([i,j,1]);
  }
  const normals=[[1,0,0]];
  for(let i=0;i<7;i++){
    normals.push([i,1,0]);
    for(let j=0;j<7;j++)normals.push([i,j,1]);
  }
  const lines=normals.map(n=>grid.reduce((m,p,i)=>dot(p,n)%7?m:m|(1<<i),0));
  const pop=new Uint8Array(1<<21),count=Array(22).fill(0);
  for(let m=0;m<pop.length;m++){
    if(m)pop[m]=pop[m&(m-1)]+1;
    let ok=true;
    for(const line of lines)if(pop[m&line]>2){ok=false;break;}
    if(ok)count[pop[m]]++;
  }
  return count;
}
const second=secondCount();
for(const keep of [2,4]){
  const v=ratios(keep),t=triples(v);
  check(v.length===21 && t.length===152,'label count');
  for(let i=0;i<v.length;i++)for(let j=0;j<i;j++)
    check(cross(v[i].p,v[j].p).some(x=>x%7!==0),'distinct projective labels');
  const target=t.filter(tr=>tr.map(i=>v[i].key).sort().join(',')==='15,3,5');
  check(target.length===1,'target triple');
  const count=capCounts(v,t);
  check(count.every((n,i)=>n===second[i]),'independent subset counts');
  check(count[8]===9 && !count.slice(9).some(Boolean),'maximum cap');
  check(dot(cross([-2,0,1],[1,1,1]),[2,-1,1])===-7,'nonlift');
  console.log('Keeping',keep,'triples',t.length,'subset counts',count.slice(0,9).join(','));
}
check(65536*10**8>2**40,'first interval');
console.log('Control: 21 distinct log heights in an interval of width one.');
const heights=Array.from({length:21},(_,i)=>2**41+i/32);
for(const [i,j,k] of triples(ratios(2))){
  check(heights[k]-heights[i]<1 && heights[j]<2*heights[i],'control');
}
console.log('The height tests alone do not rule out 21.');

// AFFINE.md: verify cubic and critical-square images mod 19.
function mod(x){return (x%19+19)%19;}
const f=[-36,147,-70,7].map(mod);
for(let x=0;x<19;x++)
  check(mod(f.reduceRight((s,c)=>s*x+c,0))!==0,'critical cubic');
let g=[0,1];
for(const c of [1,1,4,4,9,9]){
  const h=Array(g.length+1).fill(0);
  g.forEach((v,i)=>{h[i+1]+=v;h[i]-=c*v;});
  g=h.map(mod);
}
for(let i=7;i>=3;i--){
  const z=mod(g[i]*11); // 7*11 = 1 mod 19
  f.forEach((v,j)=>g[i-3+j]=mod(g[i-3+j]-z*v));
}
check(g.slice(3).every(v=>v===0)&&g.slice(1,3).some(Boolean),'critical squares');
let terms=0;
for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++)terms+=19-i-j-k;
check(terms===3430 && terms-49*19===2499,'affine dimensions');
check(6n**18n<2n**47n && 7n**18n*60n**6n<2n**90n,'affine heights');
check(931*400<2499*160 && 931*162<2499*70,'affine box');
check(180+47+1+12*19<=460 && 70+18+2*19===126,'affine tail');
check(13**7>60*5**7 && 343*306<110000 && 343*106<37000,'root estimate');
check(110000*40 < 3*10**8,'spread');
console.log('Affine checks passed. Critical-square remainder mod 19:',g.slice(0,3).join(','));
const witness=[[-2,1,0],[2,1,0],[-1,-1,1],[1,-1,1],
               [-2,0,1],[2,0,1],[-1,1,1],[1,1,1]];
check(triples(witness.map(p=>({p}))).length===0,'size-eight witness');
console.log('Eight labels without a collinear triple verified.');
