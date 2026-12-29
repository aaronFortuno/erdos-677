// Exact small arithmetic checks for DIAGONAL.md. No matrix is allocated here.
function check(ok,msg){ if(!ok)throw Error(msg); }
function nmon(d){
  let n=0;
  for(let b=0;b<=6;b++)for(let u=0;2*u+b<=d;u++)n++;
  return n;
}
check(nmon(12)*nmon(11)*nmon(12)===45177,'monomial count');
// Separate characteristic-zero checks of the deleted coordinates.
const rem=x=>(x%7+7)%7;
function exponents(l,m,a,b){return [a+11-2*m-b,b+12-2*l-a];}
let counts=[];
for(let n=0;n<=14;n++){
  let removed=new Set();
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(i+j>35-2*n){
    let b=j,a=rem(i-11+b),l=rem(4*(b+12-a)),m=0;
    let [x,y]=exponents(l,m,a,b);
    check(l<=n&&rem(x)===i&&b===j&&rem(y)===0,'A deletion');
    removed.add([l,m,a,b].join(','));
    a=j;b=rem(i-12+a);l=0;m=rem(4*(a+11-b));
    [x,y]=exponents(l,m,a,b);
    check(m<=n&&rem(y)===i&&a===j&&rem(x)===0,'B deletion');
    removed.add([l,m,a,b].join(','));
  }
  counts.push(removed.size);
}
check(counts.slice(12).join(',')==='2,12,30','chain sizes');
const grid=[[1,3,1,6],[1,3,1,5],[1,0,4,1]];
const diffs=[];
for(const [l,m,a,b] of grid){
  const [x,y]=exponents(l,m,a,b);
  check(rem(x)+b<=7&&rem(y)+a<=7&&rem(x)+b>0,'allowed terms');
  const h=[0,0,0,0];
  h[(rem(x)%2)+2*(b%2)]+=3**Math.floor(x/7);
  h[((rem(y)+1)%2)+2*((rem(y)+a)%2)]-=5**Math.floor(y/7);
  diffs.push(h);
}
check(JSON.stringify(diffs)==='[[-24,0,0,0],[0,0,0,-24],[0,-5,9,0]]','grid signs');
check(180-5*324===-1440,'derivative');
counts[14]+=3;
// Rouché at |t|=1/128 and |C-1|=1/10.
check(14n*128n**2n*(11n**5n+10n**5n)*100n+
  49n*128n*(11n**3n+10n**3n)*10000n+
  36n*21n*1000000n < 3n*1000000n*128n**3n,'branch perturbation');
check(24n*10n**6n-11n**7n>45n*10n**5n,'main term');
check(15n*11n**7n<20n**7n,'branch magnitude');
function margins(weight){
  let rows=0, bits=16, partial=0;
  for(let n=0;n<=18;n++){
    const cut=Math.min(n,Math.floor(weight*(18-n)/100));
    const q=49*(cut+1)*(cut+2)/2-(counts[n]||0);
    const den=7n**BigInt(2*n)*15n**BigInt(Math.ceil(2*n/7));
    check(den<=2n**BigInt(7*n+4),'denominator');
    const b=14*n+22+(n>=15?26:0);
    rows+=q;
    bits+=q*(b+8);
    if(n>=15)partial+=q;
  }
  check(rows<65536,'Hadamard length');
  console.log({weight,rows,partial,bits});
  return {rows,partial,bits};
}
const c=margins(450);
check(c.rows===41897 && c.partial===8624 && c.bits===8241610,'rank and height');
const margin=8300000+500;
for(let j=0;j<=3;j++){
  const a=Math.floor(9*j/2)+1;
  check(3*a-14*j===[3,1,2,0][j],'error power');
  check(7*(margin+99500-600000*a)<=(3*a-14*j)*100000000,'error slack');
}
check(margin+99500<2*100000000,'tail slack');
check(4*23-13*7===1 && 600000*7*23<100000000,'power corollary');
check(c.bits+36*c.partial<8600000 && 36*c.partial*1000<2000000*156,
      'rational directions');
for(let j=0;j<=3;j++)check((Math.floor(9*j/2)+1)*9-40*j>=5,'direction exponents');
check(8600600+15600000<25000000,'direction tail');
console.log('All coefficient, omission and margin checks passed.');
