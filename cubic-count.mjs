// Dimensions in CUBIC.md. Only small integer arithmetic is needed.
import assert from 'node:assert/strict';

function count(d,c,h) {
    let n=0;
    for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)for(let k=0;k<=d-i-j;k++){
        const l=d-i-j-k;
        if(Math.min(i+j-h,i+k-h,i+l-h,j+k,j+l,k+l)>=c)n++;
    }
    return n;
}
function plane(d,m) {
    if(d<0||m<=0)return 0;
    if(d>=3*m)return 3*m*(m+1);
    return 2*d+1+plane(d-2,m-1);
}
for(const h of [0,1]){
    const d=25+h,e=d-3;
    const sizes=[count(d,4,h),count(d-2,4,h),count(e,3,h),count(e-2,3,h)];
    assert.deepEqual(sizes,h===0?[2104,1548,1644,1187]:[2182,1603,1722,1242]);
    const U=sizes[0]-sizes[1],V=sizes[2]-sizes[3],a=plane(e,8),b=plane(e-1,7);
    const upper=504+U-V+a+b-1;
    assert.equal(upper,h===0?982:985);
    console.log({start:47-h,sizes,U,V,a,b,upper});
}

function restricted(d,c,h){return count(d,c,h)-count(d-1,c,h);}
for(let n=4;n<=18;n++){
    const A=29+Math.ceil(n/2),B=n===5?33:30+Math.floor(n/2);
    const cap=Math.floor((3*B-50)/2),d=4*cap-46,c=2*cap-B,h=B-A;
    assert.ok(d-2>3*(c+h-1));
    const delta=restricted(d,c,h)-restricted(d-3,c-1,h);
    assert.equal(delta,3*(A+B)-138);
    const k=10+Math.floor(n/2),m=k-3;
    if(n%2===0){
        assert.equal(6*m-delta,3);
        assert.equal(d,2*m+2*c+h-1);
        const j=c%2===0?restricted(d-1,c,h)-restricted(d-4,c-1,h):
                           restricted(d-3,c-1,h)-restricted(d-6,c-2,h);
        assert.equal(j,6*m-6);
    }
    if([9,13,17].includes(n)){
        assert.equal(6*m-delta,0);
        assert.equal(h,0);
        assert.equal(c%2,0);
        assert.equal(2*m+2*c,d);
    }
    console.log({n,A,B,d,c,h,delta});
}

// Uniform cap 32 and the unrestricted rational obstruction.
const relaxed=[count(46,14,0),count(44,14,0),count(43,13,0),count(41,13,0)];
assert.deepEqual(relaxed,[3402,2453,2888,2044]);
const codim=relaxed[0]-relaxed[1]-relaxed[2]+relaxed[3];
const envelope=504+codim-4+384;
const upper45=envelope*343+3*49+7;
assert.equal(envelope,989);
assert.equal(upper45,339381);
assert.equal(990*343-upper45,189);
console.log({relaxed,codim,envelope,upper45});
