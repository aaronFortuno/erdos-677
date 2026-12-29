// Joint boundary test on the quotient at length seven.
// Uses section spaces as in Khuri-Makdisi and Julsgaard, with monomial
// coordinates, a negative-base chain and projective-line tests modulo p^2.
function check(ok,msg='check failed'){ if(!ok) throw Error(msg); }
function zeros(n){return new Int32Array(n);}
function unit(n,i){const v=zeros(n);v[i]=1;return v;}
function basis(n){return Array.from({length:n},(_,i)=>unit(n,i));}
function space(p,a,b){
  const m=p*p, mod=x=>(x%m+m)%m;
  function inverse(x){
    let z=1;
    for(let i=1;i<m-p;i++)z=z*x%m;
    check(mod(x*z)===1,'nonunit'); return mod(z);
  }
  const r=b*inverse(a)%m;
  const dim=[0,9,23,37,51,65,79];
  const mon=[];
  for(let n=0;n<=24;n+=2)for(let j=0;j<=Math.min(n,6);j++)mon.push([n-j,j]);
  const index=(i,j)=>mon.findIndex(([s,t])=>s===i&&t===j);
  check(dim.slice(1).every((n,h)=>n===mon.filter(([i,j])=>i+j<=4*h+4).length));
  // Reduce y^7 = r F(x) + 14y^5 - 49y^3 + 36y.
  const table=new Map();
  function reduce(i,j){
    if(j<7)return [[index(i,j),1]];
    const key=i*32+j;
    if(table.has(key))return table.get(key);
    const v=zeros(79);
    for(const [h,c] of [[7,1],[5,-14],[3,49],[1,-36]]){
      for(const [k,u] of reduce(i+h,j-7))v[k]=mod(v[k]+r*c*u);
      if(h<7)for(const [k,u] of reduce(i,j-7+h))v[k]=mod(v[k]-c*u);
    }
    const row=[];v.forEach((c,k)=>{if(c)row.push([k,c]);});
    table.set(key,row);return row;
  }
  const mult=mon.slice(0,51).map(([i,j])=>mon.slice(0,37).map(([s,t])=>
    i+j+s+t<=24?reduce(i+s,j+t):null));
  function prod(u,v,n){
    const w=new Float64Array(n);
    for(let i=0;i<u.length;i++)if(u[i])for(let j=0;j<v.length;j++)if(v[j]){
      const z=u[i]*v[j];
      for(const [k,c] of mult[i][j])w[k]+=z*c;
    }
    for(let i=0;i<n;i++)w[i]=mod(w[i]);
    return w;
  }
  function clean(x,y,c){
    for(let j=0;j<x.length;j++)x[j]=mod(x[j]-c*y[j]);
  }
  // Unit pivots over Z/p^2, recording any p-torsion residual.
  function echelon(rows){
    let l=0;
    const piv=[];
    for(let i=0;i<rows[0].length;i++){
      let k=l;
      while(k<rows.length && !(rows[k][i]%p))k++;
      if(k===rows.length)continue;
      [rows[l],rows[k]]=[rows[k],rows[l]];
      const x=rows[l],v=inverse(x[i]);
      for(let j=0;j<x.length;j++)x[j]=x[j]*v%m;
      for(const y of rows)if(y!==x && y[i])clean(y,x,y[i]);
      piv.push(i);l++;
    }
    const error=rows.slice(l).some(w=>w.some(Boolean));
    const span=rows.slice(0,l);
    function kernel(n){
      check(!error && n===rows[0].length-l,'kernel '+n);
      const K=[];
      for(let j=0;j<rows[0].length;j++)if(!piv.includes(j)){
        const v=unit(rows[0].length,j);
        piv.forEach((u,i)=>v[u]=mod(-span[i][j]));K.push(v);
      }
      return K;
    }
    function rem(v){
      piv.forEach((u,i)=>{if(v[u])clean(v,span[i],v[u]);});
      return v;
    }
    return {span,piv,error,kernel,rem};
  }
  function constraints(n,f,target){
    const images=basis(n).map(u=>target.rem(prod(f,u,target.span[0].length)));
    const rows=[];
    for(let j=0;j<images[0].length;j++)if(images.some(v=>v[j]))rows.push(Int32Array.from(images,v=>v[j]));
    return rows;
  }
  const zero=basis(9).map(v=>{const w=zeros(23);w.set(v);return w;});
  function flip(A,B){
    const P=echelon(A.flatMap((f,i)=>(A===B?B.slice(i):B).map(g=>prod(f,g,51))));
    check(!P.error && P.span.length===23,'multiplication');
    // Remove one copy of A0 without moving the base divisor.
    const C=echelon(basis(9).flatMap(f=>constraints(37,f,P)));
    const s=C.kernel(9)[0];
    const T=echelon(basis(37).map(g=>prod(s,g,79)));
    check(!T.error&&T.span.length===37,'section');
    // A subset of the equations suffices as soon as the rank reaches 14.
    let rows=[];
    for(const f of P.span){
      rows.push(...constraints(23,f,T));
      if(rows.length){
        const E=echelon(rows);
        if(E.span.length===14)return E.kernel(9);
        check(E.span.length<14,'division');
        if(!E.error)rows=E.span;
      }
    }
    throw Error('division not complete');
  }
  function times(n,A){
    let V=zero;
    const digits=[];
    while(n){
      const d=Math.abs(n%2);digits.push(d);n=(d-n)/2;
    }
    for(const d of digits.reverse()){
      V=flip(V,V);
      if(d)V=flip(flip(V,A),zero);
    }
    return V;
  }
  function test(A){
    const V=echelon(A.map(v=>v.slice()));
    const E=echelon(zero.flatMap(f=>constraints(9,f,V)));
    check(E.span.length===8,'not in kernel of reduction');
    return E.error;
  }
  function jets(x,y,n){
    function mul(u,v){
      const w=zeros(n);
      for(let i=0;i<n;i++)for(let j=0;i+j<n;j++)w[i+j]=mod(w[i+j]+u[i]*v[j]);
      return w;
    }
    function powers(u){
      const w=[unit(n,0)];
      for(let j=1;j<=8;j++)w.push(mul(w.at(-1),u));
      return w;
    }
    function F(U,i){return U[7][i]-14*U[5][i]+49*U[3][i]-36*U[1][i];}
    const u=unit(n,1),v=zeros(n);
    u[0]=x;v[0]=mod(y);
    const X=powers(u),iv=inverse(7*y**6-70*y**4+147*y*y-36);
    for(let i=1;i<n;i++)v[i]=mod((r*F(X,i)-F(powers(v),i))*iv);
    const Y=powers(v);
    const vals=mon.slice(0,23).map(([i,j])=>mul(X[i],Y[j]));
    return Array.from({length:n},(_,i)=>Int32Array.from(vals,w=>w[i]));
  }
  const first=echelon([...basis(23).slice(16),...jets(0,0,14).filter((_,j)=>!(j%2))]).kernel(9);
  const second=echelon([...jets(2,2,7),...jets(2,-2,7)]).kernel(9);
  return {first,second,flip,times,test,zero};
}
function certify(p,a,b,n){
 const {first,second,flip,times,test,zero}=space(p,a,b);
 const U=times(n,first),V=times(n,second);
 check(test(U),'first tangent is zero');let W=V;
 for(let i=0;i<p;i++){
   check(test(W),'dependent at '+i);
   if(i+1<p) W=flip(flip(W,U),zero);
 }
 console.log(b+'/'+a+' p='+p+' multiplier='+n+' passes');
}

// Smoothness check on squared critical values (Julsgaard).
function good(p,a,b){
  const mod=n=>((n%p)+p)%p;
  const inv=x=>Array.from({length:p},(_,i)=>i).find(i=>mod(i*x)===1);
  check(a%p && b%p && 7%p);
  const r=mod(b*inv(a)),s=mod(r*r);
  const R=[-619173642240000,5276639821824,-8131898880,823543].map(mod);
  const B=R.map((v,i)=>mod(v*s**i));
  function rem(f,g){
    while(f.length>=g.length){
      const w=f.length-g.length,c=f.at(-1)*inv(g.at(-1));
      g.forEach((v,i)=>f[w+i]=mod(f[w+i]-c*v));
      while(f.length&&!f.at(-1))f.pop();
    }
    return f;
  }
  const derivative=[-36,0,147,0,-70,0,7].map(mod);
  const F=[0,-36,0,49,0,-14,0,1];
  let h=[R[3]];
  for(let i=2;i>=0;i--){
    for(let n=0;n<2;n++){
      const v=Array(h.length+7).fill(0);
      h.forEach((z,j)=>F.forEach((w,k)=>v[j+k]=mod(v[j+k]+z*w)));
      h=rem(v,derivative);
    }
    h[0]=mod((h[0]??0)+R[i]);
  }
  check(h.every(v=>v===0),'critical polynomial');
  let f=R,g=B;
  while(g.length)[f,g]=[g,rem(f,g)];
  return f.length===1;
}

// Witnesses indexed by the residue of b/a up to sign.
// Only the two kernel tests, not the source of the multipliers, are needed.
const multipliers={
  11:[0,0,10494744,0,0,10494744],
  13:[0,0,22040966,20903276,20903276,20803743,22040966],
  17:[0,0,0,0,0,88811768,0,0,73380435]
};
let count=0;
for(let a=1;a*a<60;a++)for(let b=a+1;a*b<=60;b++){
  if(60%(a*b)!==0||[2,3,5].some(i=>a%i===0&&b%i===0))continue;
  const p=[11,13,17].find(t=>multipliers[t].some((n,j)=>
    n&&((j*a-b)%t===0||(j*a+b)%t===0)));
  check(p && good(p,a,b),'good prime');
  const n=multipliers[p].find((z,j)=>z&&((j*a-b)%p===0||(j*a+b)%p===0));
  certify(p,a,b,n);
  count++;
}
check(count===22);
console.log('All 22 certificates passed.');

if(process.argv.includes('--controls')){
  const {first,second,flip,times,test,zero}=space(13,1,4);
  const U=times(20903276,first),V=times(20903276,second);
  check(test(U)&&test(V));
  check(!test(zero));
  check(!test(times(13,U)) && !test(times(13,V)));
  check(!test(flip(U,flip(U,zero))));
  const F=space(11,1,4),Y=F.times(10478941,F.first),Z=F.times(10478941,F.second);
  check(F.test(Y) && F.test(Z));
  check(!F.test(F.flip(F.times(9,Y),Z)));
  console.log('Controls passed: zero, multiplication by p, subtraction, dependent direction at p=11.');
}
