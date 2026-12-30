// Rational cutoffs for orders fourteen to seventeen. Run with Node.js 24.
import assert from 'node:assert/strict';
const p=process.argv.includes('--second')?72661:82013,mod=x=>(x%p+p)%p;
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
assert.ok(p**3+11000*p*p<Number.MAX_SAFE_INTEGER);

// Invert F at infinity, then remove the polynomial part of each tail.
// The term of order j is scaled by 7^j.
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

const table=fab(17).map(row=>row.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))));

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
function measure(R,sign,I,top,skip,level,dual=null){
  const h=I.length, m=7**(h-1), sig=I.map(i=>[1,1,sign,-1][i]);
  const cells=vectors(top,h).filter(a=>sum(a)>=skip);
  const index=new Map(cells.map((a,i)=>[a.join(),i]));
  const prefix=cells.filter(a=>sum(a)<top).length*m;
  const width=dual?prefix+14:cells.length*m;
  const basis=[], cap=I.map(i=>(i?6:7)+2*level);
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
          key=7*key+(w[i]-sig[i]*sig[h-1]*w[h-1]+70)%7;
        const pos=index.get(dest.join())*m+key;
        assert.ok(Number.isInteger(pos));
        if(!dual||pos<prefix)row[pos]+=value;
        else for(let phase=0;phase<7;phase++){
          const z=value*power(omega,key*phase)%p;
          for(let w=0;w<2;w++)row[prefix+7*w+phase]+=z*dual[phase][w][dest[0]]%p;
        }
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
  if(dual){
    const inputs=top===18?1186:top===15?851:top===12?549:skip===2?451:480;
    assert.equal(num,inputs);
  }
  if(!dual){assert.equal(rank,width,`level=${level} active=${I} q=${top} skip=${skip}`);return;}
  return [basis.slice(0,prefix).filter(Boolean).length,basis.slice(prefix,prefix+7).filter(Boolean).length,basis.slice(prefix+7).filter(Boolean).length,basis.slice(prefix+7).map((w,i)=>w&&Array.from({length:7},(_,j)=>w[j-i]||0)).filter(Boolean)];
}

function base(sign){
 const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
 R.push(R[0]*R[1]%p*power(R[2],sign)%p);
 return R;
}

function pair15(R,sign,j){
 const sigma=[1,1,sign,-1];
 const dual=[];
 for(let h=0;h<7;h++){
   const g1=mod(power(R[0]*power(omega,h)%p,-2)-1);
   const gj=mod(sigma[j]*(power(R[j]*power(omega,-sigma[j]*h)%p,-2)-1));
   const z=mod(-g1*power(gj,-1));
   dual.push([0,1].map(d=>Array.from({length:13},(_,i)=>mod((d?(16-i)*power(gj,8)%p:1)*power(z,16-i-d)))));
 }
 return measure(R,sign,[0,j],12,1,1,dual);
}
function combined(sign){
 const R=base(sign),sigma=[1,1,sign,-1];
 const basis=[];
 for(let j=1;j<=3;j++){
  const passive=[1,2,3].filter(t=>t!==j);
  const cached=[];let count=0;
  for(let g=0;g<49;g++){
   const h=[0,0,0,0];
   h[passive[0]]=Math.floor(g/7);h[passive[1]]=g%7;
   h[j]=mod7(-sigma[j]*(h[1]+sign*h[2]-h[3]));
   const Rg=R.map((x,i)=>x*power(omega,h[i])%p);
   const [r,a,b,T]=cached[h[j]]??=pair15(Rg,sign,j);
   assert.equal(r,539);assert.equal(a,7);assert.equal(b,3);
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
  assert.equal(count,j<3?147:49);
  console.log({p,sign,j,count,rank:basis.filter(Boolean).length});
 }
}
function mod7(n){return (n%7+7)%7}

function blocks(R,sign,maxLevel){
 // Interior assertions. Only one- and two-index blocks are new.
 for(let i=0;i<4;i++){
   measure(R,sign,[i],8,0,0);
   measure(R,sign,[i],11,1,1);
   if(maxLevel===2)measure(R,sign,[i],13,2,2);
   for(let j=i+1;j<4;j++){
     measure(R,sign,[i,j],7,0,0);
     if(i===0)measure(R,sign,[i,j],11,1,1);
     else measure(R,sign,[i,j],10,0,1);
     if(maxLevel===2)measure(R,sign,[i,j],13,2,2);
   }
 }
 console.log({p,sign,blocks:'passed'});
}
function passive(R,sign,i,j,B){
 const left=B>=29?6:7;
 const s=[1,1,sign,-1];
 const [k,l]=[0,1,2,3].filter(h=>h!==i&&h!==j);
 const L=R.map((r,h)=>mod(s[h]*(r*r-1)));
 const t=mod(-L[l]*power(L[k],-1));
 assert.ok(t);
 let v=0;
 for(let a=0;a<=4;a++){
   let c=[1,4,6,4,1][a];
   for(let b=0;b<a;b++)c*=left-b;
   for(let b=0;b<4-a;b++)c*=left+1-b;
   v+=c*power(t,B-left+a);
 }
 assert.ok(mod(v));
}
function tangent(R,sign){
 const dual=[];
 for(let h=0;h<7;h++){
   const x=R[2]*power(omega,h)%p,z=R[3]*power(omega,sign*h)%p;
   const rho=mod(-sign*(power(x,-2)-1)*power(1-power(z,-2),-1));
   assert.ok(rho);
   dual.push([Array.from({length:12},(_,i)=>power(rho,14-i)),Array(12).fill(0)]);
 }
 const [r,a]=measure(R,sign,[2,3],11,1,1,dual);
 assert.equal(r,455);assert.equal(a,7);
 passive(R,sign,2,3,26);
 console.log({p,sign,tangent:r+a});
}

function earlier(R,sign){
  const sg=[1,1,sign,-1];
  for(let i=0;i<4;i++)measure(R,sign,[i],i?10:11,i?1:2,1);
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)measure(R,sign,[i,j],10,1,1);
  for(let j=1;j<=3;j++){
    const dual=[];
    for(let h=0;h<7;h++){
      const x=R[0]*power(omega,h)%p,z=R[j]*power(omega,-sg[j]*h)%p;
      const rho=mod(-(power(x,-2)-1)*power(sg[j]*(power(z,-2)-1),-1));
      dual.push([Array.from({length:12},(_,i)=>power(rho,15-i)),Array(12).fill(0)]);
    }
    const [r,a]=measure(R,sign,[0,j],11,2,1,dual);
    assert.equal(r,441);assert.equal(a,7);
    console.log({p,sign,j,earlier:r+a});
  }
}

// The coefficient of the fourth power of the common displacement
// is D^4/24. Use Taylor coefficients in the first three variables.
// Adapted from order-eleven.mjs.
const cols=[];
const choose=Array.from({length:28},()=>new Int32Array(28));
choose[0][0]=1;
for(let i=1;i<=27;i++)for(let j=0;j<=i;j++)choose[i][j]=(choose[i-1][j]+(j?choose[i-1][j-1]:0))%p;
let multi;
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


function parameters(start){
 // last allowed prefix distance, floor, individual caps, two pair caps, threshold level
 if(start===35)return [15,6,[26,27,27,27],36,37,3];
 if(start===36)return [14,6,[26,27,27,27],36,36,3];
 if(start===41)return [9,6,[22,22,22,22],33,34,1];
 if(start===40)return [10,7,[22,23,23,23],34,34,1];
 return [11,6,[23,24,24,24],34,35,2];
}
function inside(v,start){
 const [N,u,m,A,B]=parameters(start),n=50-sum(v);
 return n>=0&&n<=N&&v.every((x,i)=>x>=(start===35&&i===0?5:u)&&x+n<=m[i]&&
   v.every((y,j)=>j<=i||x+y+n<=(i?B:A)));
}
function threshold(level){return [12,13,13,13].map(x=>x-level)}
function region(start){
 const [N,u,m,A,B,level]=parameters(start);
 const labels=new Map(),layers=Array(N+1).fill(0);
 cols.length=0;
 for(let n=0;n<=N;n++)for(let a=(start===35?5:u);a<=m[0]-n;a++)
 for(let b=u;b<=m[1]-n;b++)for(let c=u;c<=m[2]-n;c++){
   const v=[a,b,c,50-n-a-b-c];
   if(!inside(v,start))continue;
   if(!n)cols.push(v);
   layers[n]++;
   if(n)for(let i=0;i<4;i++){
     const w=v.slice();w[i]++;assert.ok(inside(w,start));
   }
   let l=level,I,f;
   do {
     f=threshold(l).map((x,i)=>Math.min(x,v[i]));
     I=[0,1,2,3].filter(i=>f[i]===threshold(l)[i]);
     if(I.length<3||!l)break;
     if(l===1&&v[0]===5){
       // At this face only index 4 changes threshold from 12 to 13.
       f[3]=Math.min(v[3],13);
       if(f[3]===12)I=[1,2];
       else l=-1;
       break;
     }
     l--;
   }while(true);
   const id=[l,...f].join();
   if(!labels.has(id))labels.set(id,{l,I,q:50-sum(f),actual:[]});
   labels.get(id).actual.push(I.map(i=>v[i]-f[i]).join());
 }
 for(const {l,I,q,actual} of labels.values()){
   if(!I.length){assert.deepEqual(actual,['']);continue;}
   const odd=I.includes(0), h=I.length;
   assert.ok(h<=3);
   if(l===-1)assert.ok(start===35&&h===3&&!odd&&q===8);
   const top=l===-1?8:l===3?(start===35||h===1||odd?17:16):
     l===2?(start===36||start===35?h===1?14:13:13):
     l===1?(start===41?(h===1&&odd?11:10):(h===2&&!odd?10:11)):
     h===1?8:h===2?7:odd?6:5;
   assert.ok(q<=top);
   const required=vectors(q,h).filter(x=>sum(x)>=q-N).map(x=>x.join()).sort();
   assert.deepEqual(actual.sort(),required);
 }
 // Test all descendants of the selected exceptional families.
 const pairs=start===36||start===40?[[2,3]]:[[0,1],[0,2],[0,3]];
 for(const [i,j] of pairs)for(const x of (start===41?[7,8,9]:start<=36?[6]:[7])){
   const rest=[0,1,2,3].filter(k=>k!==i&&k!==j);
   const v=threshold(start===35?3:start===36?2:1);
   v[rest[0]]=x;v[rest[1]]=(start===41?16:start<=36?13:15)-x;
   for(const z of vectors(50-sum(v),4)){
     if(z[i]+z[j]<(start===35?3:start===41?2:1)||!rest.some(k=>z[k]))continue;
     assert.ok(inside(z.map((w,k)=>w+v[k]),start));
   }
 }
 console.log({start,layers,labels:labels.size});
}
function projection(start,sign){
 const k=start===35?17:start===36?16:start===39?15:14;
 multi=vectors(k-4,3);
 const mix=z=>((z[0]*2601+z[1]*51+z[2])*74590631)%100000007;
 cols.sort((a,b)=>mix(a)-mix(b));
 const free=cols.length;
 if(start===36){
   for(let a=12;a<=20;a++)for(let b=12;b<=32-a;b++)cols.push([5,a,b,45-a-b]);
   assert.equal(cols.length,free+45);
 }
 const B=[];
 for(const q of points(base(sign),sign,0))for(const r of jets(q))insert(B,r);
 const rank=B.filter(Boolean).length;
 console.log({p,sign,start,rank,initial:B.slice(0,free).filter(Boolean).length});
 cols.length=free;
 assert.equal(rank,start===35?3346:start===41?1712:start===40?1715:start===36?2729:2180);
}


function high(R,sign){
  for(let i=0;i<4;i++){
    measure(R,sign,[i],17,3,3);
    measure(R,sign,[i],14,0,2);
    for(let j=i+1;j<4;j++)measure(R,sign,[i,j],i?16:17,i?2:3,3);
  }
  const dual=[];
  for(let h=0;h<7;h++){
    const x=R[2]*power(omega,h)%p,z=R[3]*power(omega,sign*h)%p;
    const rho=mod(-sign*(power(x,-2)-1)*power(1-power(z,-2),-1));
    assert.ok(rho);
    dual.push([Array.from({length:16},(_,i)=>power(rho,18-i)),Array(16).fill(0)]);
  }
  const [r,a]=measure(R,sign,[2,3],15,1,2,dual);
  assert.equal(r,833);assert.equal(a,7);
  passive(R,sign,2,3,29);
  console.log({p,sign,tangent16:r+a});
}
function top17(R,sign){
 for(let i=1;i<=3;i++)for(let j=i+1;j<=3;j++)measure(R,sign,[i,j],17,2,3);

 for(let j=1;j<=3;j++){
   const sigma=[1,1,sign,-1];
   const dual=[];
   for(let h=0;h<7;h++){
     const g1=mod(power(R[0]*power(omega,h)%p,-2)-1);
     const gj=mod(sigma[j]*(power(R[j]*power(omega,-sigma[j]*h)%p,-2)-1));
     const z=mod(-g1*power(gj,-1));
     dual.push([0,1].map(d=>Array.from({length:19},(_,i)=>mod((d?(21-i):1)*power(z,21-i-d)))));
   }
   const [r,a,b]=measure(R,sign,[0,j],18,3,3,dual);
   assert.equal(r,1155);assert.equal(a,7);assert.equal(b,7);
   passive(R,sign,0,j,30);
   console.log({sign,j,r,a,b});
 }
}
for(const sign of [1,-1]){
 const R=base(sign);
 blocks(R,sign,2);
 earlier(R,sign);
 tangent(R,sign);
 for(let j=1;j<=3;j++)passive(R,sign,0,j,27);
 combined(sign);
 high(R,sign);
 top17(R,sign);
}
for(const a of [41,40,39,36,35]){
 region(a);
 if(!process.argv.includes('--short'))for(const sign of [1,-1])projection(a,sign);
}
