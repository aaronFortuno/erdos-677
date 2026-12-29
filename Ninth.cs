// Orders nine and ten, direct multipliers and preceding layers.
// Compiled with PowerShell 7.6. No external numerical libraries.
using System;
using System.Collections.Generic;
using System.Linq;
using System.Diagnostics;
using System.Threading.Tasks;
using System.Runtime.Intrinsics;
using System.Runtime.Intrinsics.X86;

public static partial class Ninth {
    const int P=72661, D=343, N=336, Free=216, Extra=44;
    const int Width=N+Extra;
    static readonly Stopwatch watch=new Stopwatch();
    static ParallelOptions opt;
    static bool fast;
    static void Check(bool ok,string msg){if(!ok)throw new Exception(msg);}
    static void Log(string msg){Console.WriteLine($"{watch.Elapsed.TotalSeconds:F2}s  {msg}");}
    static int Mod(long n){int t=(int)(n%P);return t<0?t+P:t;}
    static int Pow(int x,int n){
        int y=1;
        for(;n>0;n>>=1){
            if((n&1)!=0)y=Mod((long)y*x);
            x=Mod((long)x*x);
        }
        return y;
    }
    static int Inv(int x){Check(x!=0,"Zero inverse");return Pow(x,P-2);}
    static int Root(int n,int d){
        for(int x=1;x<P;x++)if(Mod((long)Pow(x,7)*d)==n)return x;
        throw new Exception("No seventh root");
    }
    static int Index(int a,int b,int c){return (a%7)*49+(b%7)*7+c%7;}
    static int[] Digits(int i){return new[]{i/49,i/7%7,i%7};}
    sealed class Column {
        public int[] ell,yes,no;
        public Column(int a,int b,int c,int sign){
            ell=new[]{a,b,c,50-a-b-c};
            int[] top=ell.Select((t,i)=>Math.Min(6,(i==0?31:32)-2*t)).ToArray();
            bool[] ok=new bool[D];
            for(int i=0;i<=top[0];i++)for(int j=0;j<=top[1];j++)
            for(int k=0;k<=top[2];k++)for(int l=0;l<=top[3];l++)
                ok[Index(i+l,j+l,k+sign*l+7)]=true;
            yes=Enumerable.Range(0,D).Where(i=>ok[i]).ToArray();
            no=Enumerable.Range(0,D).Where(i=>!ok[i]).ToArray();
        }
    }
    static Column[] Order(int sign){
        var all=new List<Column>();
        for(int a=0;a<=15;a++)for(int b=0;b<=16;b++)for(int c=0;c<=16;c++)
            if(a+b+c>=34&&a+b+c<=50)all.Add(new Column(a,b,c,sign));
        Check(all.Count==560&&all.Sum(x=>x.yes.Length)==136178,"Support");
        var sorted=all.OrderByDescending(x=>x.yes.Length).ToList();
        Check(sorted.Count(x=>x.yes.Length==D)==Free,"Free count");
        // Special last basis column, taken with all multipliers by layer 49.
        sorted.Insert(N-1,new Column(16,12,11,sign));
        return sorted.Take(Width).ToArray();
    }
    static readonly int[][] perms={new[]{0,1,2},new[]{0,2,1},new[]{1,0,2},
                                   new[]{1,2,0},new[]{2,0,1},new[]{2,1,0}};
    static int[][] Points(int[] roots,int sign){
        var points=new int[6][];
        for(int j=0;j<6;j++){
            int u=1;
            var z=points[j]=new int[3];
            foreach(int i in perms[j]){
                bool neg=i==2&&sign<0;
                if(!neg)z[i]=Pow(Inv(u),2);
                u=Mod((long)u*(neg?Inv(roots[i]):roots[i]));
                if(neg)z[i]=Pow(Inv(u),2);
            }
        }
        return points;
    }
    static readonly int[][] indices=Multi();
    static int[][] Multi(){
        var v=new List<int[]>();
        for(int d=0;d<=10;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++)v.Add(new[]{a,b,d-a-b});
        return v.ToArray();
    }
    static readonly int[][] next=Next();
    static int[][] Next(){
        var list=new int[220][];
        for(int i=0;i<220;i++){
            list[i]=new int[3];
            for(int j=0;j<3;j++){
                var v=(int[])indices[i].Clone();v[j]++;
                list[i][j]=Array.FindIndex(indices,w=>w.SequenceEqual(v));
                Check(list[i][j]>i,"Taylor order");
            }
        }
        return list;
    }
    static readonly int[] degree=indices.Select(x=>x.Sum()).ToArray();
    static readonly int[] cut={220,165,120,84,56};
    static double[][] Matrix(Column[] cols,int[][] pts,bool ten=false){
        int count=ten?286:220, keep=ten?84:56;
        var M=Enumerable.Range(0,6*keep).Select(i=>new double[cols.Length]).ToArray();
        int[] jet=new int[count];
        for(int h=0;h<6;h++){
            var z=pts[h];var tab=new int[3][][];
            for(int i=0;i<3;i++){
                tab[i]=new int[18][];tab[i][0]=new int[11];tab[i][0][0]=1;
                for(int l=1;l<=17;l++){
                    var row=tab[i][l]=new int[11];var pre=tab[i][l-1];
                    for(int t=0;t<11;t++)row[t]=Mod((long)z[i]*pre[t]+(t==0?0:pre[t-1]));
                }
            }
            for(int j=0;j<cols.Length;j++){
                var v=cols[j].ell;
                int[] a=tab[0][v[0]],b=tab[1][v[1]],c=tab[2][v[2]];
                for(int i=0;i<count;i++){
                    var m=indices[i];jet[i]=Mod((long)a[m[0]]*b[m[1]]*c[m[2]]);
                }
                for(int t=0;t<4;t++)for(int i=0;i<cut[ten?t:t+1];i++){
                    long x=(degree[i]-47-t)*jet[i];
                    for(int u=0;u<3;u++)x+=(long)(indices[i][u]+1)*(z[u]-1)*jet[next[i][u]];
                    jet[i]=Mod(x);
                }
                for(int i=0;i<keep;i++)M[keep*h+i][j]=jet[i];
            }
        }
        return M;
    }
    // Deferred reductions are exact in binary64. Pivot rows are reduced first.
    static unsafe void Add(double[] dst,double[] src,double a,int start,int end){
        int j=start;
        if(fast){
            var v=Vector256.Create(a);
            fixed(double* d=dst,s=src){
                for(;j+4<=end;j+=4)
                    Avx.Store(d+j,Fma.MultiplyAdd(v,Avx.LoadVector256(s+j),Avx.LoadVector256(d+j)));
            }
        }
        for(;j<end;j++)dst[j]+=a*src[j];
    }
    static int FindPivot(double[][] M,int j){
        int k=j;
        while(k<M.Length&&Mod((long)M[k][j])==0)k++;
        return k;
    }
    static void Pivot(double[][] M,int j,int end){
        int k=FindPivot(M,j);
        Check(k<M.Length,"Missing pivot "+j);
        var row=M[k];M[k]=M[j];M[j]=row;
        int scale=Inv(Mod((long)row[j]));
        for(int t=j;t<end;t++)row[t]=Mod((long)Mod((long)row[t])*scale);
    }
    static void Solve(double[][] M){
        for(int j=0;j<N;j++){
            Pivot(M,j,Width);
            for(int i=j+1;i<N;i++){
                int c=Mod(-(long)M[i][j]);
                if(c!=0)Add(M[i],M[j],c,j+1,Width);
            }
        }
        for(int j=N-1;j>=0;j--){
            for(int k=N;k<Width;k++)M[j][k]=Mod((long)M[j][k]);
            for(int i=Free;i<j;i++){
                int c=Mod(-(long)M[i][j]);
                if(c!=0)Add(M[i],M[j],c,N,Width);
            }
        }
        for(int k=N;k<Width;k++)Check(M[N-1][k]==0,"Direct column outside conic bound");
    }
    static int[][] TransformTable(int omega){
        var W=new int[D][];
        for(int i=0;i<D;i++){
            var u=Digits(i);W[i]=new int[D];
            for(int j=0;j<D;j++){
                var v=Digits(j);
                W[i][j]=Pow(omega,(7-(u[0]*v[0]+u[1]*v[1]+u[2]*v[2])%7)%7);
            }
        }
        return W;
    }
    // Return the coefficient of each pivot column in each extra column,
    // decomposed over F_p in the rescaled basis with generators of order 7.
    static int[][][] Coefficients(Column[] cols,int[] roots,int sign,int omega){
        var values=Enumerable.Range(0,(N-1-Free)*Extra).Select(i=>new int[D]).ToArray();
        Parallel.For(0,D,opt,h=>{
            var u=Digits(h);
            for(int i=0;i<3;i++)u[i]=Mod((long)roots[i]*Pow(omega,u[i]));
            var M=Matrix(cols,Points(u,sign));
            Solve(M);
            for(int j=Free;j<N-1;j++)for(int k=0;k<Extra;k++)
                values[(j-Free)*Extra+k][h]=(int)M[j][N+k];
        });
        Log("All 343 specializations solved");
        int[][] W=TransformTable(omega);
        int inv=Inv(D);
        var result=Enumerable.Range(0,N-1-Free).Select(i=>new int[Extra][]).ToArray();
        Parallel.For(0,values.Length,opt,m=>{
            var t=result[m/Extra][m%Extra]=new int[D];
            for(int j=0;j<D;j++){
                long s=0;int[] w=W[j],a=values[m];
                for(int k=0;k<D;k++)s+=(long)a[k]*w[k];
                t[j]=Mod((long)Mod(s)*inv);
            }
        });
        return result;
    }
    static double[][] Quotient(Column[] cols,int[][][] coeff){
        int count=cols.Take(N-1).Sum(v=>v.no.Length),nr=cols.Skip(N).Sum(v=>v.yes.Length);
        Check(count==8050 && nr>=count,"Quotient size");
        var diff=new int[D][];
        for(int i=0;i<D;i++){
            var x=Digits(i);diff[i]=new int[D];
            for(int j=0;j<D;j++){
                var y=Digits(j);
                diff[i][j]=Index(y[0]-x[0]+7,y[1]-x[1]+7,y[2]-x[2]+7);
            }
        }
        var Q=new double[nr][];
        int irow=0;
        for(int k=0;k<Extra;k++)foreach(int e in cols[N+k].yes){
            double[] v=Q[irow++]=new double[count];
            int t=0;
            for(int j=Free;j<N-1;j++){
                int[] c=coeff[j-Free][k];
                foreach(int f in cols[j].no)v[t++]=c[diff[e][f]];
            }
            Check(t==count,"Quotient width");
        }
        Log($"Transposed quotient {nr} by {count}");
        return Q;
    }
    // In a panel store the multipliers in the eliminated entries.
    // Complete a new pivot row's trailing segment before its normalization.
    const int Panel=120;
    static void CheckRank(double[][] Q){
        int n=Q[0].Length;
        for(int start=0;start<n;start+=Panel){
            int end=Math.Min(n,start+Panel);
            for(int j=start;j<end;j++){
                int k=j;
                while(k<Q.Length&&Mod((long)Q[k][j])==0)k++;
                Check(k<Q.Length,"Missing quotient pivot "+j);
                for(int l=start;l<j;l++)Add(Q[k],Q[l],Q[k][l],end,n);
                Pivot(Q,j,n);
                for(int i=j+1;i<Q.Length;i++){
                    var row=Q[i];int c=Mod(-(long)row[j]);row[j]=c;
                    if(c!=0)Add(row,Q[j],c,j+1,end);
                }
            }
            Parallel.For(end,Q.Length,opt,i=>{
                var v=Q[i];
                for(int a=end;a<n;a+=256){
                    int b=Math.Min(n,a+256);
                    for(int j=start;j<end;j++)Add(v,Q[j],v[j],a,b);
                }
            });
            if(end%1200==0||end==n)Log("Quotient rank at least "+end);
        }
    }
    // Separately check all orientations over K. A single nonsingular
    // specialization suffices ONLY for the K-linear independence assertion.
    static bool FullBasis(Column[] cols,int[] roots,int sign){
        var M=Matrix(cols,Points(roots,sign));
        for(int j=0;j<N;j++){
            if(FindPivot(M,j)==N)return false;
            Pivot(M,j,N);
            for(int i=j+1;i<N;i++){
                int c=Mod(-(long)M[i][j]);
                if(c!=0)Add(M[i],M[j],c,j+1,N);
            }
        }
        return true;
    }
    static int Det(int[] a,int[] b,int[] c){
        return a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])
             + a[2]*(b[0]*c[1]-b[1]*c[0]);
    }
    static int Part(int a,int b,int c){
        return (1<<Math.Max(0,a))*(b>0?3:1)*(c>0?5:1);
    }
    // Three successive lower bounds for the K-spans at order ten.
    static Column[] TenthColumns(int sign){
        var all=new List<Column>();
        for(int a=0;a<=15;a++)for(int b=0;b<=16;b++)for(int c=0;c<=16;c++)
            if(a+b+c>=34&&a+b+c<=50)all.Add(new Column(a,b,c,sign));
        Check(all.Count==560,"Direct count");
        for(int i=0;i<10;i++)all.Add(new Column(16,15,15-i,sign));
        for(int j=1;j<=3;j++)for(int a=0;a<=2;a++)for(int b=0;b<=2-a;b++){
            int[] shifts={a,b,2-a-b};
            int[] e=new int[4];int k=0;
            for(int i=0;i<4;i++)e[i]=i==j?17:(i==0?11:12)-shifts[k++];
            Check(e.Sum()==50,"Correction degree");
            all.Add(new Column(e[0],e[1],e[2],sign));
        }
        Check(all.Count==588,"Extended count");
        return all.ToArray();
    }
    static bool Tenth(Column[] cols,int[] roots,int sign){
        var M=Matrix(cols,Points(roots,sign),true);
        int rank=0;
        for(int j=0;j<cols.Length;j++){
            int k=rank;
            while(k<M.Length&&Mod((long)M[k][j])==0)k++;
            if(k<M.Length){
                var row=M[k];M[k]=M[rank];M[rank]=row;
                int scale=Inv(Mod((long)row[j]));
                for(int t=j;t<cols.Length;t++)row[t]=Mod((long)Mod((long)row[t])*scale);
                for(int h=rank+1;h<M.Length;h++){
                    int c=Mod(-(long)M[h][j]);
                    if(c!=0)Add(M[h],row,c,j+1,cols.Length);
                }
                rank++;
            }
            if(j==559&&rank!=484 || j==569&&rank!=494)return false;
        }
        return rank==504;
    }
    static void All(int sign,int omega,bool ten){
        var cols=ten?TenthColumns(sign):Order(sign).Take(N).ToArray();
        var labels=new List<int[]>();
        for(int a=-2;a<=2;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){
            int top=Part(a,b,c),bottom=Part(-a,-b,-c);
            if(top>bottom)labels.Add(new[]{a,b,c,Root(top,bottom)});
        }
        Check(labels.Count==22,"Labels");
        var cases=new List<int[]>();
        foreach(var a in labels)foreach(var b in labels)foreach(var c in labels){
            if(Det(a,b,c)%7==0)continue;
            if(labels.Any(d=>d[0]==a[0]+b[0]+sign*c[0]&&d[1]==a[1]+b[1]+sign*c[1]
                         &&d[2]==a[2]+b[2]+sign*c[2]))cases.Add(new[]{a[3],b[3],c[3]});
        }
        Check(cases.Count==(sign==1?846:1944),"Case count");
        var tries=new int[cases.Count];
        Parallel.For(0,cases.Count,opt,j=>{
            for(int h=0;h<D;h++){
                var u=Digits(h);
                for(int t=0;t<3;t++)u[t]=Mod((long)cases[j][t]*Pow(omega,u[t]));
                if(ten?Tenth(cols,u,sign):FullBasis(cols,u,sign)){tries[j]=h+1;return;}
            }
            throw new Exception("Basis not certified at case "+j);
        });
        string what=ten?"order-ten K-ranks 484/494/504":"order-nine K-bases of size 336";
        Log($"Sign {sign}: {cases.Count} {what}, maximum trials {tries.Max()}");
    }
    public static void Verify(int sign,int threads,bool scalar){
        Check(sign==10||sign==0||sign==1||sign==-1,"Sign");
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        fast=!scalar&&Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int omega=2;while(Pow(omega,7)!=1)omega++;
        Check(omega<P,"Root of unity");
        if(sign==0||sign==10){All(1,omega,sign==10);All(-1,omega,sign==10);return;}
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        Log($"Sign {sign}, P={P}, omega={omega}, roots={string.Join(",",roots)}, FMA={fast}");
        var cols=Order(sign);
        var coeff=Coefficients(cols,roots,sign,omega);
        var Q=Quotient(cols,coeff);
        CheckRank(Q);
        Log("Certified rank 114905 on direct columns and 115248 with the layer-49 correction.");
    }
}
