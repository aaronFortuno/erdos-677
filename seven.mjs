// Exact finite checks for SEVEN.md. Node.js >=20, standard JS, no imports.
// All matrix arithmetic is in F_p. Store field elements as small integers.
'use strict';
function check(ok,msg='check failed'){ if(!ok) throw Error(msg); }
const p=10007;
for(let d=2;d*d<=p;d++) check(p%d!==0,'prime modulus');
function inverse(a){
  let b=1;
  for(let n=p-2;n>0;n>>=1){
    if(n&1)b=b*a%p;
    a=a*a%p;
  }
  check(b!==0);
  return b;
}
const ratios=[];
for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){
  const a=2**Math.max(0,-i)*3**Math.max(0,-j)*5**Math.max(0,-l);
  const b=2**Math.max(0,i)*3**Math.max(0,j)*5**Math.max(0,l);
  if(a<b)ratios.push([a,b]);
}
check(ratios.length===22 && new Set(ratios.map(([a,b])=>b+'/'+a)).size===22);
for(const [a,b] of ratios)check(a*b<=60);

// Coefficients in F_p[A]/(A^7-r), with no assumption that this is a field.
function expansion(r,left=1,right=1){
  const max=28, zero=()=>new Float64Array(7);
  function addProduct(out,x,y,c=1){
    for(let i=0;i<7;i++)for(let j=0;j<7;j++)
      out[(i+j)%7]+=c*x[i]*y[j]*(i+j>=7?r:1);
  }
  function branch(q){
    // The chosen branch starts at A^q, so its ratio is r^q.
    const h=r**q%p;
    const f=[1,-14,49,-36], B=Array.from({length:8},()=>
      Array.from({length:max+1},zero));
    // B[k][n] is [t^n]B(t)^k. First set the constant terms.
    for(let k=0;k<=7;k++)B[k][0][(k*q)%7]=r**Math.floor(k*q/7)%p;
    const inv7r=inverse(7*h%p);
    for(let n=1;n<=max;n++){
      // Start with [t^n]B provisionally zero.
      for(let k=2;k<=7;k++){
        const w=B[k][n];
        for(let i=0;i<n;i++)addProduct(w,B[1][i],B[k-1][n-i]);
        for(let l=0;l<7;l++)w[l]%=p;
      }
      // The correction equals the residual times A^q/(7h).
      for(let l=0;l<7;l++){
        let v=l===0 && n<=3 ? f[n]*h : 0;
        for(let i=0;i<=Math.min(3,n);i++)v-=f[i]*B[7-2*i][n-i][l];
        B[1][n][(l+q)%7]=((v*inv7r%p)*(l+q>=7?r:1))%p;
      }
      for(let k=2;k<=7;k++){
        const w=B[k][n];
        addProduct(w,B[k-1][0],B[1][n],k);
        for(let l=0;l<7;l++)w[l]%=p;
      }
    }
    // Recheck all powers from the finished series and the defining equation.
    for(let n=0;n<=max;n++){
      for(let k=2;k<=7;k++){
        const w=zero();
        for(let j=0;j<=n;j++)addProduct(w,B[k-1][j],B[1][n-j]);
        for(let l=0;l<7;l++)check((w[l]-B[k][n][l])%p===0);
      }
      for(let l=0;l<7;l++){
        let v=l===0 && n<=3 ? f[n]*h : 0;
        for(let j=0;j<=Math.min(n,3);j++)v-=f[j]*B[7-2*j][n-j][l];
        check(v%p===0);
      }
    }
    return B;
  }
  const B=branch(left), C=right===left ? B : branch(right);
  const cache=new Map();
  return function product(b,c,i,j){
    check(i>=0 && j>=0 && i+j<=max);
    const key=((b*7+c)*32+i)*32+j;
    if(!cache.has(key)){
      const w=zero();
      addProduct(w,B[b][i],C[c][j]);
      for(let l=0;l<7;l++)w[l]%=p;
      cache.set(key,w);
    }
    return cache.get(key);
  };
}

// Endpoints in tenths, d,e, target i,j, expected rows.
const table=[
 [17,19,11,3,3,3,189],[19,21,12,4,11,0,294],
 [21,25,10,3,4,2,168],[25,30,10,4,3,3,245],
 [30,40,11,4,6,2,266],[40,50,15,3,6,2,273],
 [50,65,15,3,11,1,273],[65,80,19,2,10,1,238],
 [80,110,23,2,12,1,294],[110,130,21,2,11,1,266],
 [130,160,23,2,12,1,294]
];
function basis(d){
  const out=[];
  for(let i=0;2*i<=d;i++)
    for(let b=0;b<=Math.min(6,d-2*i);b++)out.push([b,i]);
  return out;
}
function verify(row,coeff){
  const [L,H,d,e,i,j,expected]=row;
  const columns=basis(d).flatMap(([b,u])=>basis(e).map(([c,v])=>[b,u,c,v]));
  const N=columns.length, pivots=[];
  check(N<=370 && d<=23 && e<=6);
  for(const a of [L,H])check(10*(d-2*i)+a*(e-2*j)<=-1);
  let count=0;
  function add(x){
    for(let l=0;l<N;l++){
      const v=x[l]%p;
      if(v===0)continue;
      if(!pivots[l]){
        const inv=inverse(v);
        for(let q=l;q<N;q++)x[q]=x[q]*inv%p;
        pivots[l]=x;
        return;
      }
      const y=pivots[l];
      for(let q=l+1;q<N;q++)x[q]-=v*y[q];
    }
    throw Error('dependent row '+row);
  }
  const bound=Math.max(10*i+L*j,10*i+H*j);
  for(let m=0;m*L<=bound;m++)for(let l=0;l*10<=bound;l++){
    if(10*(l-i)+Math.min(L*(m-j),H*(m-j))>0)continue;
    check(l+m<=28);
    const rows=Array.from({length:7},()=>new Float64Array(N));
    for(let z=0;z<N;z++){
      const [b,u,c,v]=columns[z];
      if(l<u || m<v)continue;
      const w=coeff(b,c,l-u,m-v);
      for(let a=0;a<7;a++)rows[a][z]=w[a];
    }
    for(const x of rows)add(x);
    count+=7;
  }
  check(count===expected);
  return count;
}
let last=17;
for(const [L,H] of table){check(last===L && L<H);last=H;}
check(last===160);
for(let z=0;z<19;z++)check((((7*z-70)*z+147)*z-36)%19!==0);
check(2*300-1-7*81-14===18);
check((300*299-80*79)*24/2<18*60000);
let total=0;
for(const [a,b] of ratios){
  const coeff=expansion(b*inverse(a)%p);
  const ranks=table.map(t=>verify(t,coeff));
  total+=ranks.length;
  console.log(b+'/'+a+'  '+ranks.join(' '));
}
check(total===242);
const mixed=[[10,17,8,6,5,3,336],...table];
for(const q of [1,2]){
  const coeff=expansion(2,q,3-q);
  const ranks=mixed.map(t=>verify(t,coeff));
  total+=ranks.length;
  console.log('Mixed '+(2**q)+','+(2**(3-q))+'  '+ranks.join(' '));
}
check(total===266);
console.log('Full row rank in all '+total+' cases.');
