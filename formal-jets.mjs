// Formal ranks and the local one-variable certificates in TWELFTH.md.
import assert from 'node:assert/strict';

function plane(d,m){
    if(d<0||m<=0)return 0;
    if(d>=3*m)return 3*m*(m+1);
    return 2*d+1+plane(d-2,m-1);
}
function six(d,m){
    let a=0;
    for(let i=0;i<m;i++)a+=plane(d-i,m-i);
    return a;
}
function target(k){return (k-1)*(k-2)*(k-3);}
for(let k=4;k<=19;k++){
    const raw=six(50,k+1),shared=six(46,k-3);
    const interpolation=(k+3)*(k+2)*(k+1);
    assert.equal(interpolation-raw,k<=15?0:[1,20,84,220][k-16]);
    assert.equal(target(k)-shared,k<=18?0:4);
    if(k>=11)console.log({k,raw,shared});
}
assert.equal(six(46,47),18424);
assert.deepEqual([21,25,26,27].map(d=>six(d,9)),[934,986,989,990]);

const p=10007;
for(let i=2;i*i<=p;i++)assert.notEqual(p%i,0);
const mod=x=>(x%p+p)%p;
function pow(x,n){
    let y=1;
    for(;n>0;n>>=1){
        if(n&1)y=y*x%p;
        x=x*x%p;
    }
    return y;
}
function root(n,d){
    for(let r=1;r<p;r++)if(pow(r,7)*d%p===n)return r;
    throw Error('root');
}
// Solve B^7 - 14 A t B^5 + 49 A^2 t^2 B^3 - 36 A^3 t^3 B
// = 1 - 14 t + 49 t^2 - 36 t^3, through t^5.
function powers(x){
    const c=[[1,0,0,0,0,0]];
    for(let k=1;k<=7;k++)
        c.push(x.map((_,j)=>x.slice(0,j+1).reduce((a,t,i)=>mod(a+t*c[k-1][j-i]),0)));
    return c;
}
function series(a){
    const b=[1,0,0,0,0,0],f=[1,-14,49,-36];
    function error(j){
        let s=-(f[j]??0),c=powers(b);
        for(let i=0;i<=Math.min(3,j);i++)s=mod(s+f[i]*pow(a,i)*c[7-2*i][j-i]);
        return s;
    }
    for(let j=1;j<=5;j++)b[j]=mod(-error(j)*pow(7,p-2));
    for(let j=0;j<=5;j++)assert.equal(error(j),0);
    return powers(b);
}
function rank(alpha,b,n){
    const c=series(pow(alpha,p-3)),v=[];
    for(let h=0;2*h<=b;h++)for(let e=0;e<=b-2*h;e++)
        v.push(Array.from({length:n+1},(_,j)=>j<h?0:c[e][j-h]));
    let r=0;
    for(let j=0;j<=n;j++){
        const i=v.findIndex((a,k)=>k>=r&&a[j]!==0);
        if(i<0)continue;
        [v[i],v[r]]=[v[r],v[i]];
        const iv=pow(v[r][j],p-2);
        for(let k=r+1;k<v.length;k++){
            const t=v[k][j]*iv%p;
            for(let l=j;l<=n;l++)v[k][l]=mod(v[k][l]-t*v[r][l]);
        }
        r++;
    }
    return r;
}
for(const ratios of [[[5,4],[5,2],[6,5],[15,4]],[[6,1],[12,1],[6,5],[60,1]]]){
    const a=ratios.map(pair=>root(...pair));
    for(const x of a.slice(1))assert.equal(rank(x,2,3),4);
    assert.equal(rank(a[0],3,4),5);
    assert.equal(rank(a[1],4,5),6);
    console.log({roots:a,localRanks:[4,5,6]});
}
