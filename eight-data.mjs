// Each row is [p1,q1,p2,q2,p3,q3,a,b,m,n] with gamma=(m/n)*alpha^a*beta^b.
import assert from 'node:assert/strict';
import {compute} from './triple-series.mjs';
// 1-7 are product cases, 8-21 have no product identity.
export const specs=[
  [3,2,2,1,3,1,1,1,1,1],
  [3,1,2,1,6,1,1,1,1,1],
  [6,1,2,1,12,1,1,1,1,1],
  [3,2,4,3,2,1,1,1,1,1],
  [3,2,4,1,6,1,1,1,1,1],
  [3,1,4,3,4,1,1,1,1,1],
  [3,1,4,1,12,1,1,1,1,1],
  [3,2,4,3,12,1,-3,3,3,2],
  [3,1,4,3,12,1,2,1,1,1],
  [6,1,4,3,12,1,-1,-2,2,1],
  [3,2,2,1,6,1,1,2,1,1],
  [3,2,2,1,12,1,1,3,1,1],
  [3,1,2,1,4,3,-1,2,1,1],
  [3,1,2,1,12,1,1,2,1,1],
  [6,1,2,1,4,3,-1,3,1,1],
  [3,2,4,1,3,1,1,-3,2,1],
  [3,2,4,1,4,3,-1,-3,2,1],
  [3,2,4,1,12,1,1,-2,2,1],
  [3,1,4,1,6,1,1,-3,2,1],
  [6,1,4,1,4,3,-1,-2,2,1],
  [6,1,4,1,12,1,1,-3,2,1]
];
export function ratio(x,y){return y===1?String(x):x+'/'+y;}
export const plan=specs.map(row=>[0,2,4].map(k=>ratio(row[k],row[k+1])).join(' '));
export function parameters(prime,indices){
  assert.ok(prime===31||prime===37);
  const sums=compute(prime,indices,specs,true,7);
  return indices.map((number,k)=>{
    const row=specs[number-1], [a,b]=row.slice(6,8);
    assert.ok(a!==0&&b!==0&&Math.abs(a)<=3&&Math.abs(b)<=3);
    const [x,y,z,m]=[0,2,4,8].map(i=>{
      for(let j=1;j<prime;j++)if(j*row[i+1]%prime===row[i]%prime)return j;
      throw new Error('Undefined residue');
    });
    const data=[x,y,z,a,b,m];
    return {number,labels:plan[number-1],data,sums:sums[k]};
  });
}
