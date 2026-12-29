import assert from 'node:assert/strict';
// Integer tails up to order five by inverse series and triangular subtraction.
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
const table=fab(5);
// Expand the two active factors using the subgroup character basis.
// Each multiplier over Q(c) supplies seven rational rows.
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function primitive(v){
    let g=0n;for(let x of v.values()){g=gcd(g,x);if(g===1n)return;}
    for(const [k,v0] of v)v.set(k,v0/g);
}
function add(v,k,x){
    let r=(v.get(k)||0n)+x;
    if(r===0n)v.delete(k);else v.set(k,r);
}
function insert(base,v){
    while(v.size){
        primitive(v);
        let k=Math.min(...v.keys());
        let z=base.get(k);
        if(!z){base.set(k,v);return;}
        let a=v.get(k),b=z.get(k),g=gcd(a,b);
        if(b!==g)for(const [i,t] of v)v.set(i,t*(b/g));
        for(const [i,t] of z)add(v,i,-t*(a/g));
    }
}
function exact(sign,i,j,x,y,n){
    const R=sign===1?[[5,4],[5,2],[6,5],[15,4]]:[[6,1],[12,1],[6,5],[60,1]];
    const s=[1,1,sign,-1],sigma=-s[i]*s[j];
    const [a,b]=R[i],[c,d]=R[j];
    function scales(num,den){
        return Array.from({length:9},(_,h)=>BigInt(num)**BigInt(h)*BigInt(den)**BigInt(8-h));
    }
    const r=scales(a,b),g=scales(c*(sigma===1?b:a),d*(sigma===1?a:b));
    const base=new Map(),end=50-x-y,lo=end-n,deg=[31,32,32,32];
    let num=0;
    for(let l=end;l>=lo;l--)for(let u=0;u<=l;u++){
        const v=l-u;
        const bi=deg[i]-2*u,bj=deg[j]-2*v;
        for(let e=0;e<=Math.min(6,bi);e++)for(let f=0;f<=Math.min(6,bj);f++){
            num++;
            const rows=Array.from({length:7},()=>new Map());
            function terms(t,m,h,k,wi,wj){
                if(t===4){
                    const z=wi+sigma*wj,p=Math.floor(z/7),res=z-7*p;
                    for(let q=0;q<7;q++){
                        const b=Math.floor((wj+q)/7);
                        const key=(((h*64+m)*7+res)*7+wj+q-7*b);
                        add(rows[q],key,k*r[4+p]*g[4+b]);
                    }
                    return;
                }
                const row=table[[bi-e,e,bj-f,f][t]];
                for(let z=0;h+z<end;z++)if(row[z]!==0n)
                    terms(t+1,m+(t<2?z:0),h+z,k*row[z],wi-(t===1?2*z:0),wj-(t===3?2*z:0));
            }
            terms(0,u,l,1n,e,f);
            for(const row of rows)insert(base,row);
        }
    }
    assert.equal(base.size%7,0);
    return {num,rank:base.size/7};
}

// The modular calculation instead uses the original powers in X,Y
// and all seven compatible embeddings separately.
const p=72661,omega=18372;
const mod=x=>(x%p+p)%p;
function pow(x,n){let a=1;for(n=modexp(n);n;n>>=1){if(n&1)a=a*x%p;x=x*x%p}return a}
function modexp(n){return (n%(p-1)+p-1)%(p-1)}
function series(a,n){
 const b=[1,...Array(n).fill(0)], f=[1,-14,49,-36];
 function powers(){
    let c=[[1,...Array(n).fill(0)]];
    for(let k=1;k<=7;k++)
        c.push(b.map((_,j)=>b.slice(0,j+1).reduce((a,t,i)=>mod(a+t*c[k-1][j-i]),0)));
    return c;
 }
 for(let j=1;j<=n;j++){
    const c=powers();
    let w=-(f[j]??0);
    for(let i=0;i<=Math.min(3,j);i++)w=mod(w+f[i]*pow(a,i)*c[7-2*i][j-i]);
    b[j]=mod(-w*pow(7,p-2));
 }
 return powers();
}
function pair(sign,i,j,x,y,n){
 const R=sign===1?[3856,8787,3940]:[36745,23789,3940];
 R.push(R[0]*R[1]%p*pow(R[2],sign)%p);
 const s=[1,1,sign,-1];
 let end=50-x-y,lo=end-n,deg=[31,32,32,32];
 const C=Array.from({length:7},(_,h)=>[[i,1],[j,-s[i]*s[j]]].map(([k,d])=>{
   const a=R[k]*pow(omega,d*h)%p;
   return series(pow(a,-2),n).map((w,t)=>w.map(z=>z*pow(a,t)%p));
 }));
 let pre=[],out=[],base=new Map(),num=0;
 for(let l=end;l>=lo;l--)for(let a=0;a<=l;a++){
   let b=l-a;
   for(let e=0;e<=Math.min(6,deg[i]-2*a);e++)for(let f=0;f<=Math.min(6,deg[j]-2*b);f++){
    num++;
    const v=new Map();
    for(let u=0;u<=end-l;u++)for(let w=0;w<=end-l-u;w++){
       let m=l+u+w;
       for(let h=0;h<(m===end?1:7);h++){
         let val=C[h][0][e][u]*C[h][1][f][w]%p;
         if(val)v.set((m*64+a+u)*7+h,val);
       }
    }
    while(v.size){
       let lead=Math.min(...v.keys()),z=base.get(lead),r=v.get(lead);
       if(!z){
        let t=pow(r,-1);for(let [k,d] of v)v.set(k,d*t%p);
        base.set(lead,v);
        if(lead<end*64*7)pre.push(lead);else out.push([...v].map(([key,c])=>{
         let m=(key/7)%64,t=[x,y];const q=Array.from({length:4},(_,a)=>a===i?m:a===j?end-m:t.shift());
         return [q,c];
        }));
        break;
       }
       for(let [k,d] of z){
         let u=mod((v.get(k)||0)-d*r);if(u)v.set(k,u);else v.delete(k);
       }
    }
   }
 }
 return {i,j,x,y,n,num,rank:pre.length,out};
}

for(const sign of [1,-1]){
    const a=sign===1?[3856,8787,3940]:[36745,23789,3940];
    const R=sign===1?[[5,4],[5,2],[6,5]]:[[6,1],[12,1],[6,5]];
    a.forEach((v,i)=>assert.equal(pow(v,7)*R[i][1]%p,R[i][0]));
    assert.equal(pow(omega,7),1);
    // At start 46 these prefix systems are injective on the entire
    // two-pair polynomial space. Larger final sums use a subset.
    for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
        const {rank,num}=pair(sign,i,j,i===0?9:8,9,4);
        assert.equal(num,i===0?99:70);
        assert.equal(rank,num);
    }
    for(let j=1;j<=3;j++){
        const {rank,num,out}=pair(sign,0,j,10,10,4);
        assert.deepEqual(exact(sign,0,j,10,10,4),{rank,num});
        assert.deepEqual([num,rank,out.length],[344,175,7]);
        const leads=out.map(v=>Math.min(...v.map(([q])=>q[0])));
        assert.deepEqual(leads.sort((a,b)=>a-b),[12,13,14,15,16,17,18]);
        for(const row of out)for(const [q] of row)assert.ok(q[0]>=12&&q[0]<=18);
        console.log({sign,active:[1,j+1],start:46,num,rank,added:out.length});
    }
    for(const [i,j,x,y] of [[0,1,9,9],[0,2,9,9],[0,3,9,9],[2,3,8,9]]){
        const {rank,num,out}=pair(sign,i,j,x,y,5);
        assert.deepEqual(exact(sign,i,j,x,y,5),{rank,num});
        if(i===0){
            assert.deepEqual([num,rank,out.length],[199,189,7]);
            const leads=out.map(v=>Math.min(...v.map(([q])=>q[i])));
            assert.deepEqual(leads.sort((a,b)=>a-b),[13,14,15,16,17,18,19]);
            for(const row of out)for(const [q] of row)assert.ok(q[i]>=13&&q[i]<=19);
        }else{
            assert.deepEqual([num,rank,out.length],[151,150,1]);
            const vec=out[0].sort((a,b)=>a[0][i]-b[0][i]);
            assert.deepEqual(vec.map(([q])=>q[i]),[14,15,16,17,18,19]);
            assert.deepEqual(vec.map(([,v])=>v),sign===1?[1,4731,48466,31592,68206,71437]:[1,46382,42808,44621,49896,25041]);
        }
        console.log({sign,active:[i+1,j+1],num,rank,added:out.length});
    }
    for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
        for(const [x,y,rank,num] of (i===0?[[9,10,147,199]]:[[9,10,168,276],[8,10,140,151]])){
            assert.deepEqual(exact(sign,i,j,x,y,4),{rank,num});
            console.log({sign,active:[i+1,j+1],E:50-x-y,rank,num});
        }
    }
    // Starts one step later in each four-drop family already belong
    // to W47. Check the dimensions used in the order-twelve obstruction.
    for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
        const tests=i===0?[[10,10,105,197],[9,10,81,99]]:[[9,10,98,150],[8,10,66,70]];
        for(const [x,y,rank,num] of tests){
            assert.deepEqual(exact(sign,i,j,x,y,3),{rank,num});
        }
        if(i>0)assert.deepEqual(exact(sign,i,j,8,9,5),{rank:150,num:151});
    }
}
const extra=49*(3*(169-92)+6*(52-18)+3*(108-52)+6*(11-4)+3*10+3);
assert.equal(extra,33222);
assert.equal(339570-286258-extra,20090);
console.log({extra,upper:286258+extra,deficit:339570-286258-extra});

// Ordinary active prefixes for the coupled selector test. The shorter
// prefix drops the last active equation group and keeps the same starts.
if(process.argv.includes('--coupled')){
    const {readFileSync}=await import('node:fs');
    const source=readFileSync(new URL('./Coupled.cs',import.meta.url),'utf8');
    const tail=source.split('int[][] tail={')[1].split('};')[0];
    const actual=[...tail.matchAll(/new int\[\]\{([^}]+)\}/g)].map(m=>m[1].split(',').map(BigInt));
    assert.deepEqual(actual,table.slice(0,10));
    for(const sign of [1,-1])for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
        if(i===0)assert.equal(exact(sign,i,j,11,11,4).rank,231);
        for(const [sum,full,short] of (i===0?[[19,224,175],[20,259,203]]:[[18,210,168],[19,245,196]])){
            assert.equal(exact(sign,i,j,sum,0,5).rank,full);
            assert.equal(exact(sign,i,j,sum+1,0,4).rank,short);
            console.log({sign,active:[i+1,j+1],sum,full,short});
        }
    }

    // The full active prefix plus the terminal layer at all seven roots.
    // Moving the artificial target up by one keeps the same earliest start.
    for(const sign of [1,-1])for(let i=0;i<3;i++)for(let j=i+1;j<4;j++){
        const end=i===0?32:33;
        const {rank,num}=pair(sign,i,j,49-end,0,6);
        assert.equal(rank,num);
        assert.equal(num,i===0?199:151);
        const repairs=i===0?[[14,8],[8,14]]:[[13,8],[7,14]];
        for(const [x,y] of repairs) {
            const counts=[];
            for(let a=end-5-16;a<=Math.floor((i===0?31:32)/2);a++){
                const pass=[x,y];
                const top=[31,32,32,32].map((d,k)=>Math.min(6,d-2*(k===i?a:k===j?end-5-a:pass.shift())));
                const keys=new Set();
                for(let e=0;e<=top[0];e++)for(let f=0;f<=top[1];f++)
                for(let g=0;g<=top[2];g++)for(let h=0;h<=top[3];h++)
                    keys.add(((e+h)%7*7+(f+h)%7)*7+(g+sign*h+7)%7);
                counts.push(keys.size);
            }
            const edge=x===13?294:245;
            assert.deepEqual(counts,[edge,343,343,343,i===0?294:edge]);
            console.log({sign,active:[i+1,j+1],end,rank,x,y,counts});
        }
    }

    // The layer-48 repairs use two remaining free powers. Verify the
    // five excluded shifts and that gamma^7 differs from one.
    for(const sign of [1,-1]){
        const ratios=sign===1?[[5,4],[5,2],[6,5],[15,4]]:[[6,1],[12,1],[6,5],[60,1]];
        for(let k=1;k<4;k++){
            const sig=[1,1,sign,-1][k], [a,b]=ratios[0], [c,d]=ratios[k];
            assert.notEqual(a*(sig===1?c:d),b*(sig===1?d:c));
            const test=sig===1?[[2,0,3,1,5],[1,4,0,3,3]]:[[2,4,3,3,6],[1,0,0,1,1]];
            for(const [u,v,w,t,line] of test){
                assert.equal((v-sig*u+7)%7,line);
                assert.equal((t-sig*w+7)%7,line);
            }
            const absent=Array.from({length:7},(_,h)=>h).filter(h=>
                ![0,1].some(u=>(h+sig*u+7)%7<=4));
            assert.deepEqual(absent,[test[0][4]]);
        }
        for(const ex of [[14,13,14,8],[14,12,14,9]]){
            assert.equal(ex.reduce((t,v,i)=>t+Math.max(0,6-(i===0?31:32)+2*v),0),5);
        }
    }

    // Extremal active outputs used in RATIONAL-45.md. Prefix has
    // exact rank 150, so a nonzero endpoint witnesses rank 151.
    for(const sign of [1,-1]){
        const expected=sign===1?[55786,19276,71437]:[6445,9164,25041];
        let index=0;
        for(let i=1;i<3;i++)for(let j=i+1;j<4;j++){
            const {rank,num,out}=pair(sign,i,j,8,9,5);
            assert.deepEqual([rank,num,out.length],[150,151,1]);
            const w=new Map(out[0].map(([v,c])=>[v[i],c]));
            assert.ok(w.get(14)&&w.get(19));
            const ratio=w.get(19)*pow(w.get(14),-1)%p;
            assert.equal(ratio,expected[index++]);
            console.log({sign,active:[i+1,j+1],ratio});
        }
    }

    // Initial active test for start 44. Both ranks are modular only.
    // The --exact44 option can be very slow due to coefficient growth.
    for(const sign of [1,-1])for(let i=1;i<3;i++)for(let j=i+1;j<4;j++){
        const {rank,num,out}=pair(sign,i,j,8,9,6);
        assert.deepEqual([num,rank,out.length],[277,259,8]);
        console.log({sign,active:[i+1,j+1],start:44,num,rank,principal:out.length});
        if(process.argv.includes('--exact44'))console.log(exact(sign,i,j,8,9,6));
    }
}
