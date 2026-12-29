// Build the actual family of TENTH.md section 4, not merely its supports.
// With --emit 1 (or -1), return the retained multiplier classes for C#.
import assert from 'node:assert/strict';
const range=n=>Array.from({length:n},(_,i)=>i);
const idx=range(4), classes=range(343);
const mod=x=>(x%7+7)%7;
const key=(a,b,c)=>49*mod(a)+7*mod(b)+mod(c);
const digit=k=>[Math.floor(k/49),Math.floor(k/7)%7,k%7];
const move=(v,i,d)=>v.map((x,j)=>x+(i===j?d:0));
const unit=(i,n=1)=>move([0,0,0,0],i,n);
const zero=unit(0,0);
function family(sign){
  const dir=[1,1,sign,-1];
  const radical=([a,b,c,d])=>key(a+d,b+d,c+sign*d);
  const boxes=new Map(),output=[];
  // Lexicographically first admissible representative of each residue.
  function reps(b){
    const tag=b.map(x=>Math.min(x,6)).join();
    if(!boxes.has(tag)){
      const arr=new Array(343);
      const [a,c,d,f]=b.map(x=>Math.min(x,6));
      for(let i=0;i<=a;i++)for(let j=0;j<=c;j++)
      for(let k=0;k<=d;k++)for(let l=0;l<=f;l++){
        const v=key(i+l,j+l,k+sign*l);
        if(!arr[v])arr[v]=[i,j,k,l];
      }
      boxes.set(tag,arr);
    }
    return boxes.get(tag);
  }
  const input=[0,0,0],kept=[0,0,0],byPair=[0,0,0,0];
  let corrections=0;
  // Residual coefficients in u * A^v, A_i=alpha_i^(-2), u a common
  // leading multiplier. Distinct formal powers need not be independent.
  function acceptable(b,j,n,e){
    const step=dir.map(x=>x*dir[j]);
    const g=range(n+1).map(k=>e.map((x,i)=>mod(x+k*step[i])));
    if(g.some(r=>r.some((x,i)=>x>b[i])))return false;
    const w=n===1?[-1,1]:[1,-2,1];
    const sum=f=>g.reduce((z,x,k)=>z+w[k]*f(x),0);
    assert.ok(g.every(r=>radical(r)===radical(e)));
    assert.equal(sum(()=>1),0);
    const first=idx.map(i=>sum(x=>x[i]));
    assert.equal(first[j],n===1?1:0);
    input[n]++;byPair[j]++;
    const cleanup=idx.map(i=>{
      if(n===1||first[i]===0)return [];
      // Negate first[i]*2*(A_i-1), choosing two actual monomials at 49.
      const list=[0,1].map(k=>{
        const rep=reps(move(b,i,-2))[radical(move(e,i,-2*k))];
        assert.ok(rep);
        assert.equal(radical(rep),radical(move(e,i,-2*k)));
        return {rep,weight:(k===0?2:-2)*first[i],power:unit(i,k)};
      });
      corrections+=list.length;
      assert.equal(list[0].weight-2*first[i],0);
      assert.equal(list[1].weight+2*first[i],0);
      return list;
    });
    let keep=true;
    for(const i of idx)for(let h=i;h<(n===1?i+1:4);h++){
      const child=move(move(b,i,-2),h,n===1?0:-2);
      const terms=new Map();
      function put(v,c){
        if(!c)return;
        const id=v.join();
        if(!terms.has(id))terms.set(id,{v,c:0});
        terms.get(id).c+=c;
      }
      function linear(v,k,c){
        put(v,-2*c);put(move(v,k,1),2*c);
      }
      if(n===1){
        // Difference from the common model t^ell * sum step_i c_i t_i.
        linear(zero,i,first[i]-step[i]);
      }else{
        // B_i/alpha_i = 1 + c_i t_i + d_i t_i^2 + ...
        // d_i = A_i^2 + 4 A_i - 5. Subtract the square of the model.
        if(i===h){
          put(zero,-5*first[i]);put(unit(i),4*first[i]);put(unit(i,2),first[i]);
        }
        const product=i===h?sum(x=>x[i]*(x[i]-1)/2):sum(x=>x[i]*x[h]);
        const delta=product-(i===h?1:2)*step[i]*step[h];
        linear(zero,h,-2*delta);linear(unit(i),h,2*delta);
        for(const a of i===h?[i]:[i,h])for(const term of cleanup[a]){
          const k=i+h-a;
          linear(term.power,k,term.weight*term.rep[k]);
        }
      }
      for(const {v,c} of terms.values())if(c){
        // Only discard the difference if each surviving formal power
        // is independently supplied by a direct input at this child.
        const residue=radical(e.map((x,k)=>x-2*v[k]));
        if(!reps(child)[residue])keep=false;
      }
    }
    return keep;
  }
  for(const n of [0,1,2])for(let a=0;a<=15;a++)for(let b=0;b<=16;b++)for(let c=0;c<=16;c++){
    const d=50-n-a-b-c;
    if(d<0||d>16)continue;
    const ell=[a,b,c,d],B=ell.map((x,i)=>(i===0?31:32)-2*x);
    let list;
    if(n===0){
      const base=reps(B);
      list=classes.filter(k=>base[k]);
      input[0]+=list.length;
    }else{
      const j=n===1?(B[0]===1?0:-1):B.indexOf(2);
      if(j<0)continue;
      list=[];
      for(const k of classes){
        const e=digit(k);e.splice(j,0,0);
        if(acceptable(B,j,n,e))list.push(radical(e));
      }
    }
    if(n){
      // Independent small box description of exactly the same supports.
      // The product of the positive-side radicals is lambda.
      const bounds=B.map(x=>(n===1&&x===6)?6:Math.min(6,x-n));
      const [x,y,z,t]=bounds,check=[];
      for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)
      for(let k=0;k<=z;k++)for(let l=0;l<=t;l++)
        check.push(radical([i,j,k,l].map((e,h)=>e+(dir[h]===1?n:0))));
      assert.deepEqual(list.sort((x,y)=>x-y),check.sort((x,y)=>x-y));
    }
    kept[n]+=list.length;
    assert.equal(new Set(list).size,list.length);
    if(list.length)output.push([n,...ell,...list.sort((x,y)=>x-y)]);
  }
  assert.deepEqual(input,[136178,14427,36568]);
  assert.deepEqual(byPair,[14427,12649,12187,11732]);
  assert.deepEqual(kept,[136178,14427,31381]);
  assert.equal(corrections,53488);
  assert.equal(output.length,837);
  output.sort((a,b)=>b.length-a.length);
  return {sign,input,kept,corrections,groups:output.length,output};
}
const emit=process.argv.indexOf('--emit');
if(emit<0){
  for(const sign of [1,-1]){
    const {output,...summary}=family(sign);
    console.log(summary);
  }
}else{
  const sign=Number(process.argv[emit+1]);
  assert.ok(sign===1||sign===-1);
  process.stdout.write(family(sign).output.map(row=>row.join(',')).join('\n')+'\n');
}
