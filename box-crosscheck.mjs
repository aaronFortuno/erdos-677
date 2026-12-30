// Cross-check of ActiveBox.cs at a different prime.
// Use Faber coordinates and characters, then a homogeneous binomial jet formula.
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
assert.ok(p**3+3000*p*p<Number.MAX_SAFE_INTEGER);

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

const table=fab(6).map(row=>row.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p))));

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
function check(R,sign,I,top,skip,expected,dual=null){
  const h=I.length, m=7**(h-1), sig=I.map(i=>[1,1,sign,-1][i]);
  const cells=vectors(top,h).filter(a=>sum(a)>=skip);
  const index=new Map(cells.map((a,i)=>[a.join(),i]));
  const prefix=cells.filter(a=>sum(a)<top).length*m;
  const width=dual?prefix+7:cells.length*m;
  const basis=[], cap=I.map(i=>i?6:7);
  let num=0,rank=0;
  // A term in the active phase variables has exponents e-2t.
  // Eliminate the last phase using the unique multiplicative relation.
  for(const a of cells.toReversed()){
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
        if(!dual||pos<prefix)row[pos]+=value;
        else for(let phase=0;phase<7;phase++){
          const z=value*power(omega,key*phase)%p;
          row[prefix+phase]+=z*dual[phase][dest[0]]%p;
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
  assert.equal(rank,expected,`sign=${sign} active=${I} top=${top} skip=${skip} inputs=${num} rank=${rank}`);
  return rank;
}

// The coefficient of the fourth power of the common displacement
// is D^4/24. Use Taylor coefficients in the first three variables.
// Adapted from order-eleven.mjs.
const cols=[];
for(let a=7;a<=18;a++)for(let b=7;b<=19;b++)for(let c=7;c<=19;c++){
  const d=50-a-b-c;
  if(d<7||d>19||a+Math.max(b,c,d)>31||Math.max(b+c,b+d,c+d)>32)continue;
  cols.push([a,b,c,d]);
}
assert.equal(cols.length,994);
for(let i=1;i<=3;i++)for(let a=12;a<=19;a++){
  const v=[a,9,9,9];v[i]=32-a;cols.push(v);
}
for(let a=13;a<=20;a++)cols.push([8,9,a,33-a]);
const choose=Array.from({length:21},()=>new Int32Array(21));
choose[0][0]=1;
for(let i=1;i<=20;i++)for(let j=0;j<=i;j++)choose[i][j]=(choose[i-1][j]+(j?choose[i-1][j-1]:0))%p;
const multi=[];
for(let a=0;a<=8;a++)for(let b=0;b<=8-a;b++)for(let c=0;c<=8-a-b;c++)multi.push([a,b,c]);
assert.equal(multi.length,165);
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

function residual(R,sign,h){
  const [a,b,c]=R.slice(0,3).map((v,i)=>i===2?power(v*power(omega,h)%p,-2*sign):power(v,-2));
  const z=a*b*c%p;
  const pts=sign===1?[[1,a,a*b%p],[1,a*c%p,a],[b,1,a*b%p],[b*c%p,1,b],[c,a*c%p,1],[b*c%p,c,1]]
    :[[1,a,z],[1,a*c%p,a*c%p],[b,1,z],[b*c%p,1,b*c%p],[c,c*a%p,c],[c*b%p,c,c]];
  const M=pts.flatMap(jets);
  const basis=[];
  let rank=0;
  for(const row of M)rank+=insert(basis,row);
  assert.equal(rank,990);
  assert.equal(basis.slice(0,994).filter(Boolean).length,986);
  assert.equal(basis.slice(0,1018).filter(Boolean).length,989);
  const k=basis.findIndex((b,i)=>i>=1018&&b);
  assert.ok(k>=1018);
  const tail=Array(8).fill(0);
  basis[k].forEach((v,i)=>{tail[i+k-1018]=v;});
  return tail;
}

// Verify the support and block decomposition without any modular arithmetic.
function coverage(){
  const b=[12,13,13,13], by=[0,0,0,0,0,0], groups=new Map();
  const inside=v=>{
    const d=50-sum(v);
    return d>=0&&d<=5&&v.every((x,i)=>x>=7&&x<=b[i]+6-d&&
      v.every((y,j)=>j<=i||x+y<=b[i]+b[j]+6-d));
  };
  const raised=(v,i)=>v.map((x,j)=>x+(i===j?1:0));
  for(let d=0;d<=5;d++)for(let a=7;a<=18;a++)for(let c=7;c<=19;c++)for(let e=7;e<=19;e++){
    const v=[a,c,e,50-d-a-c-e];
    if(!inside(v))continue;
    by[d]++;
    const f=v.map((x,i)=>Math.min(x,b[i])), key=f.join();
    if(!groups.has(key))groups.set(key,{f,u:[]});
    groups.get(key).u.push(v.map((x,i)=>x-f[i]).filter((_,i)=>f[i]===b[i]));
    if(d>0)for(let i=0;i<4;i++)assert.ok(inside(raised(v,i)));
  }
  assert.deepEqual(by,[994,793,615,459,324,209]);
  for(const {f,u} of groups.values()){
    const h=f.filter((x,i)=>x===b[i]).length, q=50-sum(f);
    if(!h){assert.deepEqual(u,[[]]);continue;}
    assert.ok(h<=3&&q<=(h===3?(f[0]<12?4:5):6));
    const actual=u.map(a=>a.join()).sort();
    const required=vectors(q,h).filter(a=>sum(a)>=q-5).map(a=>a.join()).sort();
    assert.deepEqual(actual,required);
  }
  // The added starts have active excess at least one.
  // Check all descendants having a positive passive shift.
  const seen=new Set();
  for(let i=0;i<3;i++)for(let j=i+1;j<4;j++)for(let x=7;x<=(i?10:11);x++){
    const other=[0,1,2,3].filter(k=>k!==i&&k!==j);
    const v=[...b];
    v[other[0]]=x;v[other[1]]=(i?17:18)-x;
    assert.equal(sum(v),43);
    for(const z of vectors(7,4)){
      if(!z[i]&&!z[j])continue;
      const w=v.map((a,k)=>a+z[k]);
      if(other.some(k=>z[k]))assert.ok(inside(w));
      else if(sum(w)===50){
        assert.ok(!inside(w)&&!seen.has(w.join()));
        seen.add(w.join());
      }
    }
  }
  assert.equal(seen.size,(15+12)*8);
  console.log({cells:by,blocks:groups.size,stack:sum(by)*343,unprojected44:(994+15*8)*343+12*18*49});
}
coverage();

for(const sign of [1,-1]){
  const R=sign===1?[root(5,4),root(5,2),root(6,5)]:[root(6),root(12),root(6,5)];
  R.push(R[0]*R[1]%p*power(R[2],sign)%p);
  for(let i=0;i<4;i++){
    check(R,sign,[i],6,1,6);
    for(let j=i+1;j<4;j++){
      check(R,sign,[i,j],6,1,189);
      check(R,sign,[i,j],7,1,i===0?245:207);
    }
    const triple=[0,1,2,3].filter(k=>k!==i);
    check(R,sign,triple,i?5:4,0,i?2744:1715);
  }
  console.log({p,sign,active:'all tests passed'});
  const dual=Array.from({length:7},(_,h)=>residual(R,sign,h));
  check(R,sign,[2,3],7,1,196,dual);
  console.log({p,sign,box:986,enlarged:989,final:196-189,rank:990*343});
}
