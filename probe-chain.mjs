// Exploratory chain test for the last section of RESEARCH.md, separate
// from the proof in PROGRESSIONS.md. Run without options for small checks.
// --small and --large emit the C# test variant on stdout for ProbeChain.ps1.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

function grid5(d1,d2,d3,prime,limit){
 const n=(d1+d2+d3-5)/2;
 const mod=x=>(x%prime+prime)%prime;
 function power(b,i){let x=1;for(let j=0;j<(i+prime-1)%(prime-1);j++)x=x*b%prime;return x;}
 let prior=[],skip=[];
 for(let l=0;l<=n;l++)for(let m=0;m<=n-l;m++)for(let a=0;a<7;a++)for(let b=0;b<7;b++){
    let row=Array(limit).fill(0),idx=0;
    for(let s=0;s<2;s++){
      let i=s?b+d1-2*l-a:a+d2-2*m-b,j=s?a:b;
      const rate=s?5:3;
      // Tangent derivations multiply the three leading coefficients by
      // y^6/x, z^6/y and z^6/x in the order of the chain (omit 7).
      for(let f=0;f<3 && limit===80;f++){
        let ix=i+(f===0?6:f===1?-1:0),iy=j+(f===0?0:6);
        let w=power(rate,Math.floor(ix/7))*power(15,Math.floor(iy/7));
        const coeff=s?[d2-2*m,d1-2*l,d3-2*(n-l-m)]:[d1-2*l,d2-2*m,d3-2*(n-l-m)];
        let k=62+9*s+3*f;
        ix=(ix+700)%7;iy=iy%7;
        if(ix+iy>10)row[k+(ix===5?0:iy===5?1:2)]=mod(w*coeff[f]);
      }
      // Omitted monomials, two axes and the four sign characters.
      let v=power(rate, Math.floor(i/7));i=(i+700)%7;
      for(let x=0;x<7;x++)for(let y=0;y<7;y++)if(x+y>5)row[idx++]=x===i&&y===j?v:0;
      row[idx++]=(s?i==0&&j==5:i==0&&j==0)?v:0;
      for(let h=0;h<4;h++){
        let k=s?(i+1)%2+2*((i+j)%2):i%2+2*(j%2);
        if(!s)row[58+h]=i+j<=5&&k===h?v:0;
        else if(i+j<=5&&k===h)row[58+h]-=v;
      }
    }
    for(let i=0;i<limit;i++){
      let t=mod(row[i]); if(!t)continue;
      if(prior[i]){for(let k=i;k<row.length;k++)row[k]=mod(row[k]-t*prior[i][k]);}
      else {let inv=power(t,prime-2);prior[i]=row.map(x=>mod(x*inv));skip.push(((l*(2*n+3-l)/2+m)*49+7*a+b));break;}
    }
    if(skip.length===limit)return skip;
 }
 throw Error('Missing pivots');
}
const small=grid5(10,9,10,43,80);
const large=grid5(12,11,12,43,62);
assert.equal(new Set(small).size,80);
assert.equal(new Set(large).size,62);
assert.equal(grid5(12,11,12,43,80).length,80);
const mode=process.argv[2];
if(!mode){
  console.log('Degree-five chain tests modulo 43. Pivot counts 62 and 80.');
}else{
  assert.ok(mode==='--small'||mode==='--large');
  const short=mode==='--small', pivots=short?small:large;
  let source=readFileSync(new URL('./DiagonalRank.cs',import.meta.url),'utf8');
  function change(before,after){
    assert.equal(source.split(before).length,2,before);
    source=source.replace(before,()=>after);
  }
  if(short){
    change('(d1==10 || d1==12) && d2==11 && d3==12','d1==10 && d2==9 && d3==10');
    change('49*3+7+6,49*3+7+5,7*4+1','49*2+7+6,49*2+7+5,7*4+1');
  }
  const key='if(cut[n]!=n || D-2*n>=12)continue;';
  change(key,key+'if(D-2*n==5){foreach(int u in new int[]{'+pivots.join(',')+
    '}){skip[off[n]+u]=true;removed++;}continue;}');
  change('int h=Math.Min(n,weight*(L-n)/100);',
    'int h=n<=L-3?n:n==L-2?'+(short?4:12)+':n==L-1?'+(short?1:4)+':0;');
  change('1950000000L','2240000000L');
  process.stdout.write(source);
}
