// Order 18 and the region at start 31 for order 19.
// Independent of the choice of three-variable certificate. Node.js 24.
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
assert.ok(p**3+14000*p*p<Number.MAX_SAFE_INTEGER);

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

const table=fab(19).map(row=>row.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))));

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
function measure(R,sign,I,top,skip,start,dual=null){
  const h=I.length, m=7**(h-1), sig=I.map(i=>[1,1,sign,-1][i]);
  const cells=vectors(top,h).filter(a=>sum(a)>=skip);
  const index=new Map(cells.map((a,i)=>[a.join(),i]));
  const prefix=cells.filter(a=>sum(a)<top).length*m;
  const width=dual?prefix+7*dual[0].length:cells.length*m;
  const basis=[], cap=I.map((i,k)=>(i?32:31)-2*start[k]);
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
          key=7*key+(w[i]-sig[i]*sig[h-1]*w[h-1]+98)%7;
        const pos=index.get(dest.join())*m+key;
        assert.ok(Number.isInteger(pos));
        if(!dual||pos<prefix)row[pos]+=value;
        else for(let phase=0;phase<7;phase++){
          const z=value*power(omega,key*phase)%p;
          for(let o=0;o<dual[phase].length;o++)row[prefix+phase+7*o]+=z*dual[phase][o][dest[0]]%p;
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
  return [rank,width,num,basis.slice(0,prefix).filter(Boolean).length];
}

function base(sign){
 const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
 R.push(R[0]*R[1]%p*power(R[2],sign)%p);
 return R;
}


function checkPair(R,sign,i,j,top,skip,expected,dual=null) {
 const [rank,width,num,prefix]=measure(R,sign,[i,j],top,skip,[9,9],dual);
 assert.equal(rank,width,`pair=${i+1},${j+1} top=${top} skip=${skip} rank=${rank}/${width}`);
 assert.equal(num,expected);
 if(dual)assert.equal(prefix,width-7*dual[0].length);
 return rank;
}
function tangent(R,sign,i,j,total){
 const sigma=[1,1,sign,-1];
 const q=total-18;
 const dual=[];
 for(let h=0;h<7;h++){
   const x=R[i]*power(omega,h)%p,z=R[j]*power(omega,-sigma[i]*sigma[j]*h)%p;
   const rho=mod(-sigma[i]*(power(x,-2)-1)*power(sigma[j]*(power(z,-2)-1),-1));
   assert.ok(rho);
   dual.push([Array.from({length:q+1},(_,k)=>power(rho,23-k))]);
 }
 return checkPair(R,sign,i,j,q,3,total===39?1642:1466,dual);
}
function extra19(R,sign,j){
 const sigma=[1,1,sign,-1];
 const dual=[];
 for(let h=0;h<7;h++){
   const x=R[0]*power(omega,h)%p,z=R[j]*power(omega,-sigma[j]*h)%p;
   const rho=mod(-(power(x,-2)-1)*power(sigma[j]*(power(z,-2)-1),-1));
   assert.ok(rho);
   dual.push([0,1].map(d=>Array.from({length:22},(_,k)=>mod((d?24-k:1)*power(rho,24-k-d)))));
 }
 // Increasing the inversion exponent by one multiplies their polynomial
 // at (t,1) by t, so the order-18 nonvanishing check suffices.
 passive(R,sign,0,j,39);
 const rest=[1,2,3].filter(h=>h!==j), f=[9,9,9,9];
 f[rest[0]]=5;f[rest[1]]=6;
 for(const z of vectors(21,4)){
   if(z[0]+z[j]<2||!rest.some(i=>z[i]))continue;
   const v=f.map((x,i)=>x+z[i]),n=50-sum(v);
   assert.ok(n>=0 && n<=19 && v.every((x,i)=>x>=5 && x+n<=30 &&
       v.every((y,l)=>l<=i || x+y+n<=(i===0?38:39))));
 }
 const rank=checkPair(R,sign,0,j,21,2,1613,dual);
 assert.equal(rank,1610);
 console.log({p,sign,j,derivatives19:rank});
}
function passive(R,sign,i,j,total){
 const sigma=[1,1,sign,-1];
 const [k,l]=[0,1,2,3].filter(h=>h!==i&&h!==j);
 const L=R.map((r,h)=>mod(sigma[h]*(r*r-1)));
 const t=mod(-L[l]*power(L[k],-1));
 assert.ok(t);
 function values(a){
   const b=50-total-a;
   let A=0,D=0;
   for(let h=0;h<=4;h++){
     let c=[1,4,6,4,1][h];
     for(let v=0;v<h;v++)c*=a-v;
     for(let v=0;v<4-h;v++)c*=b-v;
     const e=32-a+h;
     A+=c*power(t,e);
     D+=c*e*power(t,e-1);
   }
   return [mod(A),mod(D)];
 }
 const [a,b]=values(5),[c,d]=values(6);
 assert.ok(a);
 if(total===38)assert.ok(mod(a*d-b*c));
}

function derivative(R,sign){
 const sigma=[1,1,sign,-1];
 const L=R.map((r,h)=>mod(sigma[h]*(power(r,2)-1)));
 const Q=R.map((r,h)=>mod(sigma[h]*(power(r,4)-1)));
 let result=0;
 for(let j=1;j<=3;j++){
   const [k,l]=[1,2,3].filter(h=>h!==j);
   const t=mod(-L[l]*power(L[k],-1));
   assert.ok(t);
   let A=0,D=0;
   for(let h=0;h<=4;h++){
     let c=[1,4,6,4,1][h];
     for(let v=0;v<h;v++)c*=6-v;
     for(let v=0;v<4-h;v++)c*=6-v;
     const e=26+h;
     A+=c*power(t,e);
     D+=c*e*power(t,e-1);
   }
   const a=mod(A),d=mod(D),q=mod(Q[k]*power(t,2)+Q[l]),u=mod(2*Q[k]*t);
   assert.ok(a&&q);
   const f=mod(q*mod(d*power(a,-1)-13*power(t,-1))-15*u);
   result+=(j===2?-1:1)*f*power(L[k]*L[l]%p,-1);
 }
 return mod(result);
}

function tails(i,j,total){
 const a=total===39?32:33;
 const [k,l]=[0,1,2,3].filter(h=>h!==i&&h!==j);
 for(const x of (a===32?[5]:[5,6,7])){
   const f=[9,9,9,9]; f[k]=x;f[l]=50-total-x;
   for(const v of vectors(total-18,4)){
     if(v[i]+v[j]<3||v[k]+v[l]===0)continue;
     const w=v.map((z,h)=>z+f[h]),n=50-sum(w);
     assert.ok(n>=0&&n<=50-a);
     for(let r=0;r<4;r++){
       assert.ok(w[r]>=5&&w[r]+n<=62-a);
       for(let s=r+1;s<4;s++)assert.ok(w[r]+w[s]+n<=(r===0?70-a:38));
     }
   }
 }
}
function audit(start){
 const N=50-start, M=Math.min(30,62-start), A=Math.min(38,70-start), B=start===31?39:38;
 const ix=[0,1,2,3], min=5;
 function inside(v){
   const n=50-sum(v);
   return n>=0 && n<=N && v.every((x,i)=>x>=min && x+n<=M &&
     v.every((y,j)=>j<=i || x+y+n<=(i===0?A:B)));
 }
 const labels=new Map(),layers=Array(N+1).fill(0);
 for(let n=0;n<=N;n++)for(let a=min;a<=M-n;a++)
 for(let b=min;b<=M-n;b++)for(let c=min;c<=M-n;c++){
   const v=[a,b,c,50-n-a-b-c];
   if(!inside(v))continue;
   layers[n]++;
   if(n)for(let i=0;i<4;i++){
     const w=v.slice();w[i]++;assert.ok(inside(w));
   }
   let l=4,I,f;
   do {
     let b=l===4?[9,9,9,9]:[12-l,13-l,13-l,13-l];
     f=b.map((x,i)=>Math.min(x,v[i]));
     I=ix.filter(i=>f[i]===b[i]);
     if(I.length<3||!l)break;
     if(l===2&&f.slice(1).includes(5)){
       f[0]=Math.min(v[0],11);
       if(f[0]===10)I=I.slice(1);
       else l=-2;
       break;
     }
     if(l===1&&v[0]===5){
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
 const seen={};
 for(const {l,I,q,actual} of labels.values()){
   if(!I.length){assert.deepEqual(actual,['']);continue;}
   const odd=I.includes(0), h=I.length;
   assert.ok(h<=3);
   const top=l===4?(h===1?M-9:(odd?A:B)-18):
     l===3?(odd?19-h:18-h):
     l===2?16-h:
     l===1?12-h:
     l===0?(h<3?9-h:odd?6:5):l===-1?8:12;
   assert.ok(q<=top);
   if(l<0)assert.ok(h===3&&q===top&&odd===(l===-2));
   const key=[l,h,odd?'o':'e'].join();
   seen[key]=Math.max(q,seen[key]||0);
   const required=vectors(q,h).filter(x=>sum(x)>=q-N).map(x=>x.join()).sort();
   assert.deepEqual(actual.sort(),required);
 }
 // Check positive passive shifts of each three-variable family.
 for(let j=1;j<=3;j++)for(const w of vectors(13,4)){
   if(w[j])assert.ok(inside(w.map((x,i)=>x+(i===j?4:11))));
 }
 assert.equal(labels.size,start===31?787:start===32?777:718);
 console.log({start,layers,labels:labels.size,seen});
}
for(const a of [31,32,33])audit(a);
if(!process.argv.includes('--projection'))for(const sign of [1,-1]){
 const R=base(sign);
 const compatibility=derivative(R,sign);
 assert.equal(compatibility,(p===72661?[30182,13449]:[11558,81635])[sign===1?0:1]);
 for(let i=0;i<4;i++){
   const [rank,n]=measure(R,sign,[i],21,3,[9]);
   assert.equal(rank,19);assert.equal(n,19);
   const [r,,num]=measure(R,sign,[i],16,0,[13]);
   assert.equal(r,num);assert.equal(num,i===0?12:16);
   if(i===0)assert.equal(measure(R,sign,[i],18,0,[9])[0],19);
   const B=i?11:10;
   assert.equal(measure(R,sign,[i],15,0,[B])[0],16);
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   assert.equal(checkPair(R,sign,i,j,20,2,i===0?1613:1789),1596);
   if(i>0){
     assert.equal(checkPair(R,sign,i,j,20,3,1642),1575);
     assert.equal(checkPair(R,sign,i,j,21,2,1789),1750);
   }
   const [r,n]=measure(R,sign,[i,j],14,0,[i?11:10,11]);
   assert.equal(r,n);
   if(i===0)extra19(R,sign,j);
   if(i===0||i===2){
     const total=i===0?38:39;
     passive(R,sign,i,j,total);
     tails(i,j,total);
     console.log({p,sign,pair:[i+1,j+1],total,rank:tangent(R,sign,i,j,total)});
   }
 }
 console.log({p,sign,compatibility,outerBlocks:'passed'});
}

const cols=[];
const choose=Array.from({length:31},()=>new Int32Array(31));
choose[0][0]=1;
for(let i=1;i<=30;i++)for(let j=0;j<=i;j++)choose[i][j]=(choose[i-1][j]+(j?choose[i-1][j-1]:0))%p;
const multi=vectors(14,3);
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



function project18(){
 const buckets=[[],[],[]];
 for(let a=5;a<=30;a++)for(let b=5;b<=30;b++)for(let c=5;c<=30;c++){
   const d=50-a-b-c;
   if(d<5||d>30)continue;
   const x=a+Math.max(b,c,d),y=Math.max(b+c,b+d,c+d);
   if(x>38||y>38)continue;
   const v=[a,b,c,d];
   buckets[Math.max(...v)===30?2:x===38?1:0].push(v);
 }
 const mix=z=>((z[0]*2601+z[1]*51+z[2])*74590631)%100000007;
 const widths=[];
 for(const bucket of buckets){
   bucket.sort((a,b)=>mix(a)-mix(b));
   cols.push(...bucket);widths.push(cols.length);
 }
 console.log({p,widths});
 assert.deepEqual(widths,[4689,4878,4926]);
 for(const sign of [1,-1]){
   const B=[];
   for(const q of points(base(sign),sign,0))for(const r of jets(q))insert(B,r);
   const ranks=widths.map(n=>B.slice(0,n).filter(Boolean).length);
   console.log({p,sign,ranks});
   assert.deepEqual(ranks,[4066,4069,4069]);
 }
}
if(process.argv.includes('--projection'))project18();
