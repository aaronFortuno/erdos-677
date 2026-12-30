// Small rank certificates for LAYER-44.md. Run with Node.js, no packages.
import assert from 'node:assert/strict';

const p=72661, omega=18372;
const mod=x=>(x%p+p)%p;
for(let d=2;d*d<=p;d++) assert.notEqual(p%d,0);
function pow(x,n){
  let a=1;
  for(n=(n%(p-1)+p-1)%(p-1);n;n>>=1){
    if(n&1) a=a*x%p;
    x=x*x%p;
  }
  return a;
}
assert.equal(pow(omega,7),1);
assert.notEqual(omega,1);

// Original branches. For Y/X = alpha B(t) and t = X^(-2), solve
// sum f_j alpha^(-2j) t^j B^(7-2j) = sum f_j t^j, B(0)=1.
function branches(alpha,n){
  const f=[1,-14,49,-36], b=[1,...Array(n).fill(0)];
  function powers(){
    const a=[[1,...Array(n).fill(0)]];
    for(let i=1;i<=7;i++)
      a.push(b.map((_,j)=>b.slice(0,j+1).reduce((s,c,k)=>mod(s+c*a[i-1][j-k]),0)));
    return a;
  }
  for(let m=1;m<=n;m++){
    const a=powers();
    let w=-(f[m]??0);
    for(let j=0;j<=Math.min(3,m);j++)
      w=mod(w+f[j]*pow(alpha,-2*j)*a[7-2*j][m-j]);
    b[m]=mod(-w*pow(7,-1));
  }
  return powers().map((row,e)=>row.map(c=>c*pow(alpha,e)%p));
}

function insert(base,v){
  for(let k=0;k<v.length;k++) if(v[k]){
    const w=base[k], c=v[k];
    if(!w){
      const inv=pow(c,-1);
      for(let t=k;t<v.length;t++)v[t]=v[t]*inv%p;
      base[k]=v;
      return;
    }
    for(let t=k;t<v.length;t++)v[t]=mod(v[t]-c*w[t]);
  }
}
const rank=b=>b.filter(Boolean).length;
const deg=[31,32,32,32];
function active(s,R,i,j,E,n,A,B){
  const lo=E-n;
  const roots=Array.from({length:7},(_,h)=>[
    R[i]*pow(omega,h)%p,R[j]*pow(omega,-s[i]*s[j]*h)%p]);
  const C=roots.map(row=>row.map(a=>branches(a,n)));
  // Sum m, first exponent a, then phase h. One triangular array per phase.
  const index=(m,a,h)=>7*((m-lo)*(lo-A-B+1)+(m-lo)*(m-lo-1)/2+a-A)+h;
  const N=index(E,A,0),D=index(E+1,A,0);
  let count=0;
  const base=[];
  for(let l=E;l>=lo;l--)for(let a=A;a<=l-B;a++){
    const b=l-a;
    for(let e=0;e<=Math.min(6,deg[i]-2*a);e++)
    for(let f=0;f<=Math.min(6,deg[j]-2*b);f++){
      count++;
      const v=new Uint32Array(D);
      for(let u=0;u<=E-l;u++)for(let w=0;w<=E-l-u;w++)for(let h=0;h<7;h++)
        v[index(l+u+w,a+u,h)]=C[h][0][e][u]*C[h][1][f][w]%p;
      insert(base,v);
    }
  }
  const out=base.slice(N).filter(Boolean);
  const sizes=[count,N,rank(base.slice(0,N)),out.length];
  if(E===33&&A===13){
    const proj=[],principal=[];
    for(const v of out){
      const vec=roots.map(([x,y],h)=>{
        const Y=mod(s[i]*(pow(x,-2)-1)),Z=mod(-s[j]*(pow(y,-2)-1));
        assert.ok(Y&&Z);
        let val=0;
        for(let a=A;a<=E-B;a++)
          val=mod(val+v[index(E,a,h)]*pow(Y,23-a)%p*pow(Z,23-E+a));
        return val;
      });
      insert(proj,vec);
      insert(principal,Array.from({length:E-A-B+1},(_,a)=>v[index(E,a+A,0)]));
    }
    sizes.push(rank(principal),rank(proj));
  }
  return sizes;
}

// For each prefix position downstream of a passive degree shortfall,
// count the missing leading monomials, including tails of earlier repairs.
function repair(sign,i,j,A,B,x,y,n){
  const pass=[x,y];
  const start=deg.map((_,h)=>h===i?A:h===j?B:pass.shift());
  const lo=50-n;
  let loss=0;
  for(let l=lo;l<=49;l++)
  for(let a=start[0];a<=l;a++)for(let b=start[1];b<=l-a;b++)
  for(let c=start[2];c<=l-a-b-start[3];c++){
    const v=[a,b,c,l-a-b-c];
    if(v[i]+v[j]<lo-x-y)continue;
    const top=v.map((z,h)=>Math.min(6,deg[h]-2*z));
    if(!top.some((z,h)=>h!==i&&h!==j&&z<6))continue;
    const seen=new Set();
    for(let e=0;e<=top[0];e++)for(let f=0;f<=top[1];f++)
    for(let g=0;g<=top[2];g++)for(let h=0;h<=top[3];h++)
      seen.add(((e+h)%7*7+(f+h)%7)*7+(g+sign*h+7)%7);
    loss+=343-seen.size;
  }
  return loss;
}

for(const sign of [1,-1]){
  const R=sign===1?[3856,8787,3940]:[36745,23789,3940];
  R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
  const ratios=sign===1?[[5,4],[5,2],[6,5],[15,4]]:[[6,1],[12,1],[6,5],[60,1]];
  ratios.forEach(([a,b],i)=>assert.equal(pow(R[i],7)*b%p,a));
  const s=[1,1,sign,-1];
  for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
    const test=(...q)=>active(s,R,i,j,...q);
    const cost=(...q)=>repair(sign,i,j,...q);
    if(i===0){
      assert.deepEqual(test(31,3,12,13).slice(0,3),[99,105,81]);
      assert.deepEqual(test(31,4,13,14),[108,70,70,35]);
      assert.deepEqual(test(32,6,12,13),[255,189,189,56]);
      const losses=Array.from({length:8},(_,q)=>cost(13,14,6+q,13-q,4));
      assert.deepEqual(losses,[749,42,0,0,0,0,42,749]);
      for(let x=8;x<=10;x++)assert.equal(cost(12,13,x,18-x,6),0);
      console.log({sign,pair:[i+1,j+1],losses});
    }else{
      assert.deepEqual(test(32,3,13,13),[70,105,66,4]);
      assert.deepEqual(test(32,5,13,13),[207,140,140,49]);
      assert.deepEqual(test(33,6,11,11),[277,357,259,18]);
      const result=test(33,6,13,13);
      assert.deepEqual(result,[207,189,189,18,8,7]);
      for(let x=8;x<=10;x++)assert.equal(cost(13,13,x,18-x,5),0);
      for(let x=7;x<=9;x++)assert.equal(cost(13,13,x,17-x,6),0);
      console.log({sign,pair:[i+1,j+1],result});
    }
  }
}
const pre44=328552+9*49*(56-10+18-1);
const base=286258+6*(4*49*(35-18)-749-42);
const inner=base+7*(2991-1176);
const lower44=inner+1372;
assert.deepEqual([pre44,base,inner,lower44],[356335,301504,314209,315581]);
console.log({pre44,base,inner,lower44,remaining:339570-lower44});
