// Erdős 677. Exact certificates for J13 on W43 and lower bound on W44.
// node order13.mjs     or     node order13.mjs --boundary
import assert from 'node:assert/strict';
const p=82013,mod=x=>(x%p+p)%p;
for(let d=2;d*d<=p;d++)assert.notEqual(p%d,0);
function power(x,t){
  let y=1;
  for(let n=(t%(p-1)+p-1)%(p-1);n>0;n>>=1){
    if(n&1)y=y*x%p;
    x=x*x%p;
  }
  return y;
}
function root(a,b=1,start=1){
  for(let x=start;x<p;x++)if(power(x,7)*b%p===a)return x;
  throw Error('missing root');
}
const omega=root(1,1,2);
assert.ok(p**3+5000*p*p<Number.MAX_SAFE_INTEGER);

// Invert F at infinity, then remove the polynomial part of each tail.
// Same integer recurrence as pair-lift.mjs, one order further.
const fab=(D)=>{
 const m=(a,b)=>a.map((_,i)=>a.slice(0,i+1).reduce((t,x,j)=>t+x*b[i-j],0n));
 const one=[1n,...Array(D).fill(0n)],B=one.slice(),powers=b=>{let a=[one];for(let j=1;j<=2*D+8;j++)a.push(m(b,a.at(-1)));return a};
 for(let i=1;i<=D;i++){
 let P=powers(B);let v=-P[7][i]+98n*P[5][i-1]-2401n*(P[3][i-2]||0n)+12348n*(P[1][i-3]||0n);if(v%7n)throw Error('remainder');B[i]=v/7n;
 }
 const F=powers(B);
 for(let k=2;k<F.length;k++)for(let r=1;r<=Math.min(D,k>>1);r++){
 let v=F[k][r];for(let j=r;j<=D;j++)F[k][j]-=v*F[k-2*r][j-r];
 }
 return F
};

const table=fab(7).map(row=>row.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))));

function vectors(top,h){
  const result=[];
  function rec(a,left){
    if(a.length===h-1)result.push([...a,left]);
    else for(let j=0;j<=left;j++)rec([...a,j],left-j);
  }
  for(let j=0;j<=top;j++)rec([],j);
  return result;
}

// Eliminate rows of the transpose in increasing output order.
// Store only the interval from the pivot to the last nonzero.
function insert(basis,row){
  for(let k=0;k<row.length;k++){
    const c=mod(row[k]);
    if(!c)continue;
    const w=basis[k];
    if(w){
      for(let j=1;j<w.length;j++)row[k+j]-=c*w[j];
      continue;
    }
    const inv=power(c,-1);
    let last=row.length-1;
    while(last>k&&!mod(row[last]))last--;
    const b=basis[k]=new Uint32Array(last-k+1);
    for(let j=k;j<=last;j++)b[j-k]=mod(row[j])*inv%p;
    return 1;
  }
  return 0;
}
const sum=a=>a.reduce((x,y)=>x+y,0);
function check(R,sign,I,top,skip,expected){
  const h=I.length, m=7**(h-1), sig=I.map(i=>[1,1,sign,-1][i]);
  const cells=vectors(top,h).filter(a=>sum(a)>=skip);
  const index=new Map(cells.map((a,i)=>[a.join(),i]));
  const width=cells.length*m;
  const basis=[], cap=I.map(i=>i?6:7);
  let num=0,rank=0;
  // A term in the active phase variables has exponents e-2t.
  // Eliminate the last phase using the unique multiplicative relation.
  for(const a of cells.slice().reverse()){
    const b=a.map((z,i)=>cap[i]-2*z);
    if(b.some(x=>x<0))continue;
    const w=Array(h), ex=Array(h), dest=Array(h);
    function terms(j,left,value){
      if(j===h){
        let key=0;
        for(let i=0;i<h-1;i++)
          key=7*key+(w[i]-sig[i]*sig[h-1]*w[h-1]+28)%7;
        const pos=index.get(dest.join())*m+key;
        assert.ok(Number.isInteger(pos));
        row[pos]+=value;
        return;
      }
      const e=ex[j];
      for(let t=0;t<=left;t++)for(let u=0;u<=left-t;u++){
        const c=table[e][t]*table[b[j]-e][u]%p;
        if(!c)continue;
        w[j]=e-2*t;
        dest[j]=a[j]+t+u;
        terms(j+1,left-t-u,value*c%p*power(R[I[j]],w[j])%p);
      }
    }
    let row;
    function select(j){
      if(j<h){
        for(let e=0;e<=Math.min(6,b[j]);e++){ex[j]=e;select(j+1);}
        return;
      }
      num++;
      row=new Float64Array(width);
      terms(0,top-sum(a),1);
      rank+=insert(basis,row);
    }
    select(0);
  }
  assert.equal(rank,expected,`sign=${sign} active=${I} top=${top} skip=${skip} inputs=${num} rank=${rank}`);
  return rank;
}

// The coefficient of the fourth power of the common displacement
// is D^4/24. Use Taylor coefficients in the first three variables.
// Adapted from order-eleven.mjs.
const cols=[];
const choose=Array.from({length:21},()=>new Int32Array(21));
choose[0][0]=1;
for(let i=1;i<=20;i++)for(let j=0;j<=i;j++)choose[i][j]=(choose[i-1][j]+(j?choose[i-1][j-1]:0))%p;
const multi=vectors(9,3);
function jets(q){
  const poly=[...q,1].map(x=>choose.map((row,i)=>Array.from({length:5},(_,k)=>row[k]*power(x,i-k)%p)));
  // [u^4] (q1+u)^a (q2+u)^b (q3+u)^c (1+u)^d.
  function pairs(A,B){
    return A.map(x=>B.map(y=>Array.from({length:5},(_,k)=>{
      let sum=0;
      for(let j=0;j<=k;j++)sum+=x[j]*y[k-j];
      return sum%p;
    })));
  }
  const left=pairs(poly[0],poly[1]),right=pairs(poly[2],poly[3]);
  return multi.map(([i,j,k])=>Float64Array.from(cols,([a,b,c,d])=>{
    if(a<i||b<j||c<k)return 0;
    const x=left[a-i][b-j],y=right[c-k][d];
    let z=0;
    for(let t=0;t<=4;t++)z+=x[t]*y[4-t];
    return (z%p)*(choose[a][i]*choose[b][j]*choose[c][k]%p)%p;
  }));
}

function points(R,sign,h){
  const [a,b,c]=R.slice(0,3).map((v,i)=>i===2?power(v*power(omega,h)%p,-2*sign):power(v,-2));
  const z=a*b*c%p;
  const pts=sign===1?[[1,a,a*b%p],[1,a*c%p,a],[b,1,a*b%p],[b*c%p,1,b],[c,a*c%p,1],[b*c%p,c,1]]
    :[[1,a,z],[1,a*c%p,a*c%p],[b,1,z],[b*c%p,1,b*c%p],[c,c*a%p,c],[c*b%p,c,c]];
  return pts;
}

function interior(sign,R){
  for(let i=0;i<4;i++){
    check(R,sign,[i],7,1,7);
    check(R,sign,[i],7,0,8);
    for(let j=i+1;j<4;j++){
      check(R,sign,[i,j],7,0,252);
      if(i===0)check(R,sign,[i,j],7,1,245);
    }
    const I=[0,1,2,3].filter(k=>k!==i);
    check(R,sign,I,i?6:5,0,i?4116:2744);
    console.log({p,sign,checked:I});
  }
  cols.length=0;
  for(let a=6;a<=19;a++)for(let b=6;b<=20;b++)for(let c=6;c<=20;c++){
    const d=50-a-b-c;
    if(d<6||d>20||a+Math.max(b,c,d)>32||Math.max(b+c,b+d,c+d)>33)continue;
    cols.push([a,b,c,d]);
  }
  assert.equal(cols.length,1516);

  // Present the 1,372 columns available at 44 first.
  function group(v){
    return Math.max(v[1]+v[2],v[1]+v[3],v[2]+v[3])===33?1:0;
  }
  cols.sort((a,b)=>group(a)-group(b));
  assert.equal(cols.filter(v=>!group(v)).length,1372);
  const B=[];
  for(const q of points(R,sign,0))for(const r of jets(q))insert(B,r);
  assert.equal(B.slice(0,1372).filter(Boolean).length,1306);
  assert.equal(B.filter(Boolean).length,1316);
  console.log({p,sign,free44:1306,free43:1316});
}
function branches(a){
 const F=[1,-14,49,-36], B=[1,0,0,0,0,0,0,0];
 function series(){
   const S=[[...B].map((x,i)=>+(i===0))];
   for(let j=1;j<=7;j++){
     const C=Array(8).fill(0);
     for(let r=0;r<8;r++)for(let d=0;d<=r;d++)C[r]+=B[d]*S[j-1][r-d];
     S.push(C.map(mod));
   }
   return S;
 }
 for(let r=1;r<8;r++){
   const S=series();let v=F[r]||0;
   for(let h=0;h<=Math.min(r,3);h++)v-=F[h]*power(a,-2*h)*S[7-2*h][r-h];
   B[r]=mod(mod(v)*power(7,-1));
 }
 return series().map((row,e)=>row.map(c=>c*power(a,e)%p));
}
const cache=new Map();
function branch(x){
 if(!cache.has(x))cache.set(x,branches(x));
 return cache.get(x);
}
function measure(R,sign,I,dual){
 const prefix=245,width=259,basis=[];
 const C=I.map(i=>Array.from({length:7},(_,h)=>branch(R[i]*power(omega,(i?-[1,1,sign,-1][i]:1)*h)%p)));
 let num=0;
 for(let l=1;l<=8;l++)for(let a=0;a<=l;a++){
   const b=l-a;
   for(let e=0;e<=Math.min(6,7-2*a);e++)for(let f=0;f<=Math.min(6,6-2*b);f++){
     num++;const row=new Float64Array(259);
     for(let u=0;u<=8-l;u++)for(let v=0;v<=8-l-u;v++)for(let h=0;h<7;h++){
       const m=l+u+v,value=C[0][h][e][u]*C[1][h][f][v]%p;
       if(m<8)row[(m*(m+1)/2-1+a+u)*7+h]=value;
       else for(let r=0;r<2;r++)row[prefix+r*7+h]+=value*dual[h][r][a+u];
     }
     insert(basis,row);
   }
 }
 assert.equal(num,255);
  return [basis.slice(0,prefix).filter(Boolean).length,basis.slice(prefix,prefix+7).filter(Boolean).length,basis.slice(prefix+7).filter(Boolean).length,basis.slice(prefix+7).map((w,i)=>w&&Array.from({length:7},(_,j)=>w[j-i]||0)).filter(Boolean)];
}

function base(sign){
 const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
 R.push(R[0]*R[1]%p*power(R[2],sign)%p);
 return R;
}

function pair13(R,sign,j){
 const sigma=[1,1,sign,-1];
 const dual=[];
 for(let h=0;h<7;h++){
   const g1=mod(power(R[0]*power(omega,h)%p,-2)-1);
   const gj=mod(sigma[j]*(power(R[j]*power(omega,-sigma[j]*h)%p,-2)-1));
   const z=mod(-g1*power(gj,-1));
   dual.push([0,1].map(d=>Array.from({length:9},(_,i)=>mod((d?(12-i)*power(gj,6)%p:1)*power(z,12-i-d)))));
 }
 return measure(R,sign,[0,j],dual);
}
function combined(sign){
 const R=base(sign),sigma=[1,1,sign,-1];
 const basis=[];
 for(let j=1;j<=3;j++){
   const [k,l]=[1,2,3].filter(t=>t!==j);
   const L=R.map((x,i)=>mod(sigma[i]*(x*x-1)));
   const t=mod(-L[l]*power(L[k],-1));
   assert.ok(t);
   let v=0;
   for(let b=0;b<=4;b++){
     let f=[1,4,6,4,1][b];
     for(let u=0;u<b;u++)f*=8-u;
     for(let u=0;u<4-b;u++)f*=9-u;
     v+=f*power(t,16+b);
   }
   assert.ok(mod(v));
  const passive=[1,2,3].filter(t=>t!==j);
  let count=0;
  for(let g=0;g<49;g++){
   const h=[0,0,0,0];
   h[passive[0]]=Math.floor(g/7);h[passive[1]]=g%7;
   h[j]=mod7(-sigma[j]*(h[1]+sign*h[2]-h[3]));
   const Rg=R.map((x,i)=>x*power(omega,h[i])%p);
   const [r,a,b,T]=pair13(Rg,sign,j);
   assert.equal(r,245);assert.equal(a,7);assert.equal(b,3);
   for(const t of T){
     const x=new Float64Array(343);
     for(let l=0;l<7;l++){
       const w=h.slice();
       w[0]=l;w[j]=mod7(h[j]-sigma[j]*l);
       x[49*w[0]+7*w[1]+w[2]]=t[l];
     }
     count+=insert(basis,x);
   }
  }
  assert.equal(count,j===3?49:147);
  console.log({p,sign,j,count,rank:basis.filter(Boolean).length});
 }
}
function mod7(n){return (n%7+7)%7}
function cap44(R,sign,i,j,terminal=false){
 const sigma=[1,1,sign,-1];
 const C=[i,j].map(a=>Array.from({length:7},(_,h)=>branch(R[a]*power(omega,(i===a?1:-sigma[i]*sigma[j])*h)%p)));
 const Z=Array.from({length:7},(_,h)=>{
   const gi=mod(sigma[i]*(power(R[i]*power(omega,h)%p,-2)-1));
   const gj=mod(sigma[j]*(power(R[j]*power(omega,-sigma[i]*sigma[j]*h)%p,-2)-1));
   return mod(-gi*power(gj,-1))
 });
 const basis=[];
 for(let l=1;l<=7;l++)for(let a=0;a<=l;a++){
   const b=l-a;
   for(let e=0;e<=Math.min(6,6-2*a);e++)for(let f=0;f<=Math.min(6,6-2*b);f++){
     const row=new Float64Array(terminal?197:196);
     for(let u=0;u<=7-l;u++)for(let v=0;v<=7-l-u;v++)for(let h=0;h<7;h++){
       const m=l+u+v,value=C[0][h][e][u]*C[1][h][f][v]%p;
       if(m<7)row[(m*(m+1)/2-1+a+u)*7+h]=value;
       else if(!terminal)row[189+h]+=value*power(Z[h],11-a-u);
       else if(h===0)row[189+a+u]+=value;
     }
     insert(basis,row);
   }
 }
 assert.equal(basis.filter(Boolean).length,terminal?197:196);
 const [k,l]=[0,1,2,3].filter(t=>t!==i&&t!==j);
 const L=R.map((x,i)=>mod(sigma[i]*(x*x-1)));
 const t=mod(-L[l]*power(L[k],-1));
 let v=0;
 for(let b=0;b<=4;b++){
   let f=[1,4,6,4,1][b];
   for(let u=0;u<b;u++)f*=8-u;
   for(let u=0;u<4-b;u++)f*=9-u;
   v+=f*power(t,16+b);
 }
 assert.ok(mod(v));
}

for(const sign of [1,-1]){
 const R=base(sign);
 for(let i=1;i<=3;i++)for(let j=i+1;j<=3;j++){
   cap44(R,sign,i,j);
   cap44(R,sign,i,j,true);
 }
 combined(sign);
 if(!process.argv.includes('--boundary'))interior(sign,R);
}
