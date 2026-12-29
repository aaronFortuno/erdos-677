// Exact panel elimination over the prime field. Input is transposed:
// monomials are rows, conditions are columns. No column exchanges.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.Intrinsics;
using System.Runtime.Intrinsics.X86;
using System.Threading.Tasks;
public static partial class DiagonalRank {
#if COVER37
    const int P=37;
#elif COVER
    const int P=31;
#elif PROGRESSIONS
    const int P=11;
#else
    const int P=43;
#endif
    const int K=384;
    static readonly Stopwatch clock=new Stopwatch();
    static readonly ParallelOptions Options=new ParallelOptions {MaxDegreeOfParallelism=6};
    static void Check(bool b,string msg="invariant"){if(!b)throw new Exception(msg);}
    static int Inv(int x){
        for(int i=1;i<P;i++)if(i*x%P==1)return i;
        throw new Exception("nonunit");
    }
    static int Mod(int x){int a=x%P;return a<0?a+P:a;}
    static void Note(string s){Console.WriteLine("{0:F1}s  {1}",clock.Elapsed.TotalSeconds,s);}
    // Select independent rows and find the inverse of their square submatrix.
    // The local pivot order need not be increasing. Reduce entries only on use.
    static byte[] Select(byte[][] rows,int pos,int width){
        int[][] piv=new int[width][];
        int rank=0;
        int[] v=new int[2*width];
        for(int i=pos;i<rows.Length && rank<width;i++){
            int h=0;
            for(int j=0;j<width;j++){v[j]=rows[i][pos+j];h|=v[j];}
            if(h==0)continue;
            Array.Clear(v,width,width);
            v[width+rank]=1;
            for(int j=0;j<width;j++){
                if(piv[j]==null)continue;
                int u=v[j]%P;
                if(u==0)continue;
                var row=piv[j];
                for(int l=0;l<v.Length;l++)v[l]+=(P-u)*(row[l]%P);
            }
            int lead=0;
            while(lead<width && v[lead]%P==0)lead++;
            if(lead==width)continue;
            int iv=Inv(v[lead]%P);
            int[] z=new int[2*width];
            for(int l=0;l<v.Length;l++)z[l]=v[l]%P*iv%P;
            for(int j=0;j<width;j++)if(piv[j]!=null){
                int[] row=piv[j]; int u=row[lead]%P;
                if(u!=0)for(int l=0;l<row.Length;l++)row[l]+=(P-u)*z[l];
            }
            piv[lead]=z;
            byte[] swap=rows[pos+rank]; rows[pos+rank]=rows[i];rows[i]=swap;
            rank++;
        }
        if(rank<width){
            Note($"Insufficient field rank in panel at {pos}: {rank} of {width}.");
            return null;
        }
        byte[] inv=new byte[width*width];
        for(int i=0;i<width;i++)for(int j=0;j<width;j++){
            Check(piv[i][j]%P==(i==j?1:0));
            inv[i*width+j]=(byte)(piv[i][width+j]%P);
        }
        return inv;
    }
    // Pack blocks of four rows of B restricted to 16 adjacent columns.
    static byte[] Pack(byte[][] a,int row,int col,int k,int n){
        Check(k%4==0 && n%16==0 && row+k<=a.Length);
        byte[] b=new byte[k*n];
        for(int i=0;i<k;i++){
            var src=a[row+i];
            Check(col+n<=src.Length);
            for(int j=0;j<n;j++)
                b[(j/16)*16*k+(i/4)*64+(j%16)*4+i%4]=src[col+j];
        }
        return b;
    }
    // Add A B to the destination mod P. A has four rows, B is packed.
    // All entries in [0,P-1]. The dot products are nonnegative and fit int32.
    // Each signed byte is nonnegative. For P<=101 the two products
    // accumulated in each int16 lane total at most 2*100^2 < 32767.
    [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.AggressiveInlining)]
    static Vector256<int> Dot4(Vector256<int> acc,Vector256<byte> x,Vector256<sbyte> y){
        if(AvxVnni.IsSupported)return AvxVnni.MultiplyWideningAndAdd(acc,x,y);
        var pairs=Avx2.MultiplyAddAdjacent(x,y);
        return Avx2.Add(acc,Avx2.MultiplyAddAdjacent(pairs,Vector256.Create((short)1)));
    }
    static unsafe void Four(byte* a0,byte* a1,byte* a2,byte* a3,byte* b,int k,int n,
                            byte* d0,byte* d1,byte* d2,byte* d3){
        int* buf=stackalloc int[64];
        for(int j=0;j<n;j+=16){
            var v00=Vector256<int>.Zero;var v01=v00;
            var v10=v00;var v11=v00;var v20=v00;var v21=v00;var v30=v00;var v31=v00;
            for(int r=0;r<k;r+=4,b+=64){
                var x=Avx.LoadVector256((sbyte*)b);
                var y=Avx.LoadVector256((sbyte*)(b+32));
                var h=Vector256.Create(*(int*)(a0+r)).AsByte();
                v00=Dot4(v00,h,x);
                v01=Dot4(v01,h,y);
                h=Vector256.Create(*(int*)(a1+r)).AsByte();
                v10=Dot4(v10,h,x);
                v11=Dot4(v11,h,y);
                h=Vector256.Create(*(int*)(a2+r)).AsByte();
                v20=Dot4(v20,h,x);
                v21=Dot4(v21,h,y);
                h=Vector256.Create(*(int*)(a3+r)).AsByte();
                v30=Dot4(v30,h,x);
                v31=Dot4(v31,h,y);
            }
            Avx.Store(buf,v00);Avx.Store(buf+8,v01);
            Avx.Store(buf+16,v10);Avx.Store(buf+24,v11);
            Avx.Store(buf+32,v20);Avx.Store(buf+40,v21);
            Avx.Store(buf+48,v30);Avx.Store(buf+56,v31);
            for(int l=0;l<16;l++){
                d0[j+l]=(byte)((d0[j+l]+buf[l])%P);
                d1[j+l]=(byte)((d1[j+l]+buf[16+l])%P);
                d2[j+l]=(byte)((d2[j+l]+buf[32+l])%P);
                d3[j+l]=(byte)((d3[j+l]+buf[48+l])%P);
            }
        }
    }
    static unsafe void Update(byte[][] a, int start,int from,byte[] pack,int k,int n,
                              byte[][] dest,int to,int count){
        Check(start+count<=a.Length && start+count<=dest.Length && pack.Length==n*k);
        bool fast=Avx2.IsSupported && !scalar;
        Parallel.For(0,(count+3)/4,Options,g=>{
            int i=start+4*g;
            if(fast && i+3<start+count){
                for(int l=i;l<i+4;l++)Check(from+k<=a[l].Length && to+n<=dest[l].Length);
                fixed(byte* x0=a[i], x1=a[i+1], x2=a[i+2],x3=a[i+3],
                      d0=dest[i],d1=dest[i+1],d2=dest[i+2],d3=dest[i+3],b=pack){
                    Four(x0+from,x1+from,x2+from,x3+from,b,k,n,d0+to,d1+to,d2+to,d3+to);
                }
            }else{
                for(int r=i;r<Math.Min(i+4,start+count);r++)
                for(int j=0;j<n;j++){
                    int z=dest[r][to+j];
                    for(int l=0;l<k;l++)z+=a[r][from+l]*pack[(j/16)*16*k+(l/4)*64+(j%16)*4+l%4];
                    dest[r][to+j]=(byte)(z%P);
                }
            }
        });
    }
    static bool scalar=false;
    static bool Full(byte[][] rows,int cols){
        int stride=rows[0].Length;
        for(int i=0;i<rows.Length;i++)Check(rows[i].Length==stride);
        Check(stride%16==0 && stride>=cols && rows.Length>=cols);
        for(int s=0;s<cols;s+=K){
            int k=Math.Min(K,cols-s);
            byte[] inv=Select(rows,s,k);
            if(inv==null)return false;
            if(s+k==cols)break;
            int n=stride-s-k;
            var neg=new byte[k][];
            var right=new byte[k][];
            for(int i=0;i<k;i++){
                neg[i]=new byte[k]; right[i]=new byte[n];
                for(int j=0;j<k;j++)neg[i][j]=(byte)((P-inv[i*k+j])%P);
            }
            // Z = -inverse times the original right block. Work in tiles.
            const int tile=512;
            for(int j=0;j<n;j+=tile){
                int size=Math.Min(tile,n-j);
                byte[] B=Pack(rows,s,s+k+j,k,size);
                Update(neg,0,0,B,k,size,right,j,k);
                B=Pack(right,0,j,k,size);
                Update(rows,s+k,s,B,k,size,rows,s+k+j,rows.Length-s-k);
            }
            if(s%(K*4)==0)Note($"Independent columns {s+k}/{cols}");
        }
        return true;
    }
    // Series over F_p[A]/(A^7-r). Positive residues only.
    static int[][][] Branch(int r,int L){
        var b=new int[8][][];
        for(int k=0;k<=7;k++){
            b[k]=new int[L+1][];
            for(int j=0;j<=L;j++)b[k][j]=new int[7];
            b[k][0][k%7]=k==7?r:1;
        }
        void Add(int[] z,int[] x,int[] y){
            for(int i=0;i<7;i++)for(int j=0;j<7;j++)
                z[(i+j)%7]+=x[i]*y[j]*(i+j>=7?r:1);
        }
        void Compute(int k,int n){
            var v=new int[7];
            for(int i=0;i<=n;i++)Add(v,b[1][i],b[k-1][n-i]);
            for(int i=0;i<7;i++)b[k][n][i]=v[i]%P;
        }
        int[] f={1,-14,49,-36};
        int Residual(int n,int j){
            int z=n<4 && j==0?r*f[n]:0;
            for(int l=0;l<=Math.Min(n,3);l++)z-=f[l]*b[7-2*l][n-l][j];
            return Mod(z);
        }
        for(int n=1;n<=L;n++){
            for(int k=2;k<=7;k++)Compute(k,n);
            for(int j=0;j<7;j++)
                b[1][n][(j+1)%7]=Residual(n,j)*Inv(7*r%P)*(j==6?r:1)%P;
            for(int k=2;k<=7;k++)Compute(k,n);
            for(int j=0;j<7;j++)Check(Residual(n,j)==0,"branch equation");
        }
        return b;
    }
    static int Choose(int n,int k){
        if(k>n)return 0;
        int a=1;for(int j=0;j<k;j++)a=a*(n-j)/(j+1);
        return a%P;
    }
    // Two chain restrictions at a complete homogeneous layer.
    // Eliminate one coordinate for each absent monomial on each chain.
    static int[] Kept(int[] off,int[] cut,int L,int d1,int d2,int d3){
        int D=d1+d2+d3;
        bool[] skip=new bool[off[L+1]];
        int removed=0;
        for(int n=0;n<=L;n++){
            if(cut[n]!=n || D-2*n>=12)continue;
            Check(D-2*n>=6 && n>=6);
            for(int i=0;i<7;i++)for(int j=0;j<7;j++){
                if(i+j<=D-2*n)continue;
                // For AB use m=0, b=j, a+d2-b=i mod 7.
                int b=j, a=(i-d2+b+70)%7;
                int l=(4*(b+d1-a+70))%7;
                int c=off[n]+49*(l*(2*n+3-l)/2)+7*a+b;
                Check(!skip[c] && (b+d1-2*l-a)%7==0);
                skip[c]=true;removed++;
                // For BA use l=0, a=j, b+d1-a=i mod 7.
                a=j;b=(i-d1+a+70)%7;
                int m=(4*(a+d2-b+70))%7;
                c=off[n]+49*m+7*a+b;
                Check(!skip[c] && (a+d2-2*m-b)%7==0);
                skip[c]=true;removed++;
            }
        }
        int layer=(D-7)/2;
        if((d1==10 || d1==12) && d2==11 && d3==12 && cut[layer]==layer){
            // (m,a,b) = (3,1,6), (3,1,5), (0,4,1). For d1=12 use l=1.
            int origin=off[layer]+(d1==10?0:49*(layer+1));
            foreach(int u in new int[]{49*3+7+6,49*3+7+5,7*4+1}){
                Check(!skip[origin+u]);skip[origin+u]=true;removed++;
            }
        }
#if COVER
        if(d1==10 && d2==9 && d3==10 && layer==11 && cut[layer]==layer){
            // EIGHT.md: U=(0,2,1,6), V=(0,2,1,5), W=(6,0,6,1) in (l,m,a,b).
            int origin=off[layer];
            foreach(int u in new int[]{49*2+7+6,49*2+7+5,49*57+7*6+1}){
                Check(!skip[origin+u]);skip[origin+u]=true;removed++;
            }
            Check(removed==47);
        }
#endif
        Note($"Chain and grid constraints removed: {removed}");
        var kept=new List<int>();
        for(int j=0;j<skip.Length;j++)if(!skip[j])kept.Add(j);
        return kept.ToArray();
    }
    static byte[][] Matrix(int d1,int d2,int d3,int weight,out int cols){
        int L=(d1+d2+d3)/2+1;
        Check(L<=20 && d1>=1 && d2>=1 && d3>=1 && weight>=1);
        int[] off=new int[L+2],cut=new int[L+1];
        for(int n=0;n<=L;n++){
#if COVER
            int h=L==17 ? (n<=14?n:n==15?8:n==16?2:0)
                    : L==15 ? (n<=11?n:n==12?9:n==13?5:n==14?2:0)
                            : (n<=10?n:n==11?8:n==12?5:n==13?1:0);
#elif PROGRESSIONS
#if KERNEL
#if SHIFT
            int h=n<=17?n:n==18?15:n==19?3:0;
#elif ODD
            int h=n<=17?n:n==18?17:n==19?7:0;
#else
            int h=n<=16?n:n==17?16:n==18?6:0;
#endif
#else
            int h=n<=16?n:n==17?14:n==18?5:0;
#endif
#else
            int h=Math.Min(n,weight*(L-n)/100);
#endif
            cut[n]=h;
            off[n+1]=off[n]+49*(h+1)*(h+2)/2;
        }
#if COVER
        Check(P==31 || P==37);
        int[] kept;
        if(L==15){
            Check(d1==10 && d2==9 && d3==10 && off[L+1]==21903);
            Check(cover[3]==1 && cover[4]==1 && cover[5]==1);
            kept=Kept(off,cut,L,d1,d2,d3);
        }else{
            Check(d1==d2 && d2==d3);
            Check((d1==11 && L==17 && off[L+1]==35868) ||
                  (d1==9 && L==14 && off[L+1]==17444));
            kept=new int[off[L+1]];
            for(int j=0;j<kept.Length;j++)kept[j]=j;
        }
#elif PROGRESSIONS
#if KERNEL
        // Append coefficients in the seven powers of B after specializing A.
#if ODD
        Check(P==11 && d1==13 && d2==13 && d3==13 && L==20);
#else
        Check(P==11 && d1==12 && d2==13 && d3==12 && L==19);
#endif
        var original=new List<int>();
        var extra=new List<int>();
        for(int n=0;n<=L;n++){
            int q=off[n];
            for(int i=0;i<=cut[n];i++)for(int j=0;j<=cut[n]-i;j++,q+=49){
#if SHIFT
                if(n==18 && i+j==15)extra.Add(q);
#elif ODD
                if((n==18 && i+j>15)||(n==19 && i+j>5))extra.Add(q);
#else
                if((n==17 && i+j>14)||(n==18 && i+j>5))extra.Add(q);
#endif
                else for(int t=0;t<49;t++)original.Add(q+t);
            }
            Check(q==off[n+1]);
        }
#if SHIFT
        Check(original.Count==62279 && extra.Count==16);
#elif ODD
        Check(original.Count==63602 && extra.Count==50);
#else
        Check(original.Count==54439 && extra.Count==40);
#endif
        int[] kept=original.ToArray();
#else
        // Every coordinate must be retained for PROGRESSIONS.md.
        Check(d1==12 && d2==13 && d3==12 && L==19 && off[L+1]==54439);
        int[] kept=new int[off[L+1]];
        for(int j=0;j<kept.Length;j++)kept[j]=j;
#endif
#else
        int[] kept=Kept(off,cut,L,d1,d2,d3);
#endif
        cols=kept.Length;
#if KERNEL
        cols+=7*extra.Count;
#endif
        int stride=(cols+15)/16*16;
#if COVER
        var A=Branch(cover[0],L);var B=Branch(cover[1],L);var C=Branch(cover[2],L);
        var map=CoverProducts();
#elif PROGRESSIONS
#if FOURTH
        // A^7=2, B^7=4, C=B^2/A, C^7=8 in characteristic 11.
        var A=Branch(2,L);var B=Branch(4,L);var C=Branch(8,L);
        int inverseTwo=Inv(2);
#else
        // A^7=4, B^7=3, C=B^2/A, C^7=5 in characteristic 11.
        var A=Branch(4,L);var B=Branch(3,L);var C=Branch(5,L);
        int inverseFour=Inv(4);
#endif
#else
        var A=Branch(3,L);var B=Branch(5,L);var C=Branch(15,L);
#endif
        var tasks=new List<(int a,int b,int c,int idx)>();
        int total=0;
        for(int a=0;a<=Math.Min(d1,6);a++)for(int b=0;b<=Math.Min(d2,6);b++)
        for(int c=0;c<=Math.Min(d3,6);c++){
            tasks.Add((a,b,c,total));
            total+=((d1-a)/2+1)*((d2-b)/2+1)*((d3-c)/2+1);
        }
#if COVER
        Check((total==35937 && cols==35868 && stride==35872) ||
              (total==17576 && cols==17444 && stride==17456) ||
              (total==23400 && cols==21856 && stride==21856));
        Note($"p={P} cover, degrees {d1} {d2} {d3}, L={L}, {total} monomials, {cols} conditions");
#elif PROGRESSIONS
        Note($"p={P} progressions, degrees {d1} {d2} {d3}, L={L}, {total} monomials, {cols} conditions");
#if KERNEL
#if SHIFT
        Check(total==64000 && cols==62391 && stride==62400);
#elif ODD
        Check(total==64000 && cols==63952 && stride==63952);
#else
        Check(total==54760 && cols==54719 && stride==54720);
#endif
#else
        Check(total==54760 && stride==54448);
#endif
#else
        Note($"p={P} degrees {d1} {d2} {d3}, L={L}, weight={weight}/100, {total} monomials, {cols} conditions");
        Check(total>=cols && (long)total*stride<1950000000L);
#endif
        var rows=new byte[total][];
        int[,] ch=new int[L+1,L+1];
        for(int i=0;i<=L;i++)for(int j=0;j<=i;j++)ch[i,j]=Choose(i,j);
        Parallel.For(0,tasks.Count,Options,ii=>{
            var (a,b,c,idx)=tasks[ii];
            // Base array indexed by sum n and first two exponents i,j.
            var coeff=new byte[L+1][];
            for(int n=0;n<=L;n++){
                byte[] arr=coeff[n]=new byte[49*(n+1)*(n+2)/2];
                int cur=0;
                for(int i=0;i<=n;i++)for(int j=0;j<=n-i;j++){
                    var x=A[a][i];var y=B[b][j];var z=C[c][n-i-j];
                    int[] tmp=new int[49];
                    for(int l=0;l<7;l++)if(z[l]!=0)
                    for(int h=0;h<7;h++)if(x[h]!=0)
                    for(int k=0;k<7;k++)if(y[k]!=0)
#if COVER
                    {
                        var product=map[h,k,l];
                        tmp[product.index]+=x[h]*y[k]*z[l]*product.factor;
                    }
#elif PROGRESSIONS
#if FOURTH
                        tmp[7*((h+7-l)%7)+(k+2*l)%7]+=x[h]*y[k]*z[l]
                            *(h<l?inverseTwo:1)*(k+2*l>=7?4:1)*(k+2*l>=14?4:1);
#else
                        tmp[7*((h+7-l)%7)+(k+2*l)%7]+=x[h]*y[k]*z[l]
                            *(h<l?inverseFour:1)*(k+2*l>=7?3:1)*(k+2*l>=14?3:1);
#endif
#else
                        tmp[7*((h+l)%7)+(k+l)%7]+=x[h]*y[k]*z[l]*(h+l>=7?3:1)*(k+l>=7?5:1);
#endif
                    for(int m=0;m<49;m++)arr[cur++]=(byte)(tmp[m]%P);
                }
            }
            int[] tmp1=new int[(L+1)*(L+1)*49],tmp2=new int[tmp1.Length];
            var row=new byte[off[L+1]];
            for(int u=0;2*u+a<=d1;u++)for(int v=0;2*v+b<=d2;v++)for(int w=0;2*w+c<=d3;w++){
                int shift=u+v+w;
                Array.Clear(row,0,row.Length);
                for(int n=shift;n<=L;n++){
                    int m=n-shift,h=cut[n],cur=0;
                    var arr=coeff[m];
                    int o=off[n];
                    if(h==n){
                        for(int i=0;i<=m;i++){
                            int t=i+u;
                            int start=(t*(2*n+3-t)/2+v)*49;
                            int len=49*(m-i+1);
                            Array.Copy(arr,cur,row,o+start,len);
                            cur+=len;
                        }
                    }else{
                        // Partial homogeneous layer: take the Taylor jet at (1,1).
                        Array.Clear(tmp1,0,(m+1)*(h+1)*49);
                        Array.Clear(tmp2,0,(h+1)*(h+2)/2*49);
                        for(int i=0;i<=m;i++)for(int j=0;j<=m-i;j++){
                            for(int l=0;l<=Math.Min(h,i+u);l++){
                                int fac=ch[i+u,l],s=49*(l*(m+1)+j);
                                for(int k=0;k<49;k++)tmp1[s+k]+=arr[cur+k]*fac;
                            }
                            cur+=49;
                        }
                        int at=0;
                        for(int l=0;l<=h;l++)for(int t=0;t<=h-l;t++){
                            for(int j=Math.Max(0,t-v);j<=m;j++){
                                int fac=ch[j+v,t],s=49*(l*(m+1)+j);
                                for(int k=0;k<49;k++)tmp2[at+k]+=tmp1[s+k]*fac;
                            }
                            for(int k=0;k<49;k++)row[o+at+k]=(byte)(tmp2[at+k]%P);
                            at+=49;
                        }
                        Check(o+at==off[n+1]);
                    }
                }
                var dst=rows[idx++]=new byte[stride];
                for(int l=0;l<kept.Length;l++)dst[l]=row[kept[l]];
#if KERNEL
                int next=kept.Length;
                foreach(int pos in extra)for(int j=0;j<7;j++){
                    int z=0;
#if FOURTH
                    for(int i=6;i>=0;i--)z=(8*z+row[pos+7*i+j])%P;
#else
                    for(int i=6;i>=0;i--)z=(9*z+row[pos+7*i+j])%P;
#endif
                    dst[next++]=(byte)z;
                }
                Check(next==kept.Length+7*extra.Count);
#endif
            }
            Check(idx==(ii+1<tasks.Count?tasks[ii+1].idx:total));
        });
#if COVER
        CoverCheck(rows,cols);
        return rows;
#elif SHIFT
        return ShiftBasis(rows,cols);
#else
        return rows;
#endif
    }
#if SHIFT
    // At eta=+1 all first-factor monomials evaluate to 1.
    // Subtract the row for x (a=0,u=6), keeping the other factors fixed.
    static byte[][] ShiftBasis(byte[][] rows,int cols){
        int[] pivot=new int[49*49];
        Array.Fill(pivot,-1);
        var selected=new List<int>();
        var source=new List<int>();
        int n=0;
        for(int a=0;a<7;a++)for(int b=0;b<7;b++)for(int c=0;c<7;c++)
        for(int u=0;2*u+a<=13;u++)for(int v=0;2*v+b<=13;v++)for(int w=0;2*w+c<=13;w++,n++){
            int key=(7*b+v)*49+7*c+w;
            if(a==0 && u==6){
                Check(pivot[key]<0);
                pivot[key]=n;
            }else{
                selected.Add(n);source.Add(key);
            }
        }
        Check(n==rows.Length && selected.Count==62400);
        var result=new byte[selected.Count][];
        Parallel.For(0,result.Length,Options,i=>{
            int j=pivot[source[i]];
            Check(j>=0);
            byte[] cur=rows[selected[i]], sub=rows[j];
            for(int t=0;t<cols;t++)cur[t]=(byte)((cur[t]+P-sub[t])%P);
            result[i]=cur;
        });
        Note($"Shifted basis: {result.Length} rows, 62279 base and {cols-62279} extra columns.");
        CheckShiftSamples(result,cols);
        return result;
    }
    static void CheckShiftSamples(byte[][] rows,int cols){
        int[] indices={0,1,46,293,927,1234,3456,6999,9790,13773,15203,19991,27763,32971,37456,41003,48382,55011,60123,62399};
#if FOURTH
        int[] expected={242221024,468476362,671461338,196891015,588691634,813129499,901204055,629212245,509576549,138645809,616974152,82076757,118448953,121740822,539081429,847702477,858473581,33727206,602029302,520156086};
#else
        int[] expected={242221024,468476362,671461338,196891015,404721794,654613063,13285222,388459580,191749298,240527618,602843051,501902036,976836728,555680440,791887737,824780491,805002196,410097977,182760764,248405485};
#endif
        Check(indices.Length==expected.Length);
        for(int j=0;j<indices.Length;j++){
            long h=0;
            for(int i=0;i<cols;i++)h=(h*257+rows[indices[j]][i])%1000000007;
            Check(h==expected[j],$"Shifted row {indices[j]} mismatch: {h}");
        }
        Note($"Matched {indices.Length} row checksums from shift.mjs.");
    }
#endif
    public static bool Run(int d1,int d2,int d3,int weight,bool useScalar=false){
        clock.Restart(); scalar=useScalar;
        Note("VNNI="+(AvxVnni.IsSupported && !scalar)+", AVX2="+(Avx2.IsSupported && !scalar));
        var matrix=Matrix(d1,d2,d3,weight,out int cols);
        Note("Matrix ready.");
        bool ok=Full(matrix,cols);
        Note("Full column rank: "+ok);
        return ok;
    }
}
