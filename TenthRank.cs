// Compiled with Ninth.cs. Exact rational certificate at order ten.
public static partial class Ninth {
    const int R=504;
    sealed class Group {
        public int[] exp,yes,no;
        public List<(int col,int a,int b)> terms=new List<(int,int,int)>();
        public Group(string line){
            var row=line.Split(',').Select(int.Parse).ToArray();
            exp=row.Skip(1).Take(4).ToArray();
            yes=row.Skip(5).ToArray();
            no=Enumerable.Range(0,D).Except(yes).ToArray();
            Check(row[0]+exp.Sum()==50&&row[0]>=0&&row[0]<=2&&yes.Length+no.Length==D,"Family");
            Check(yes.All(x=>x>=0&&x<D),"Residues");
        }
    }
    static Column[] Expand(Group[] groups,int sign){
        var bases=new List<Column>();
        var ids=new Dictionary<int,int>();
        foreach(var g in groups){
            int n=50-g.exp.Sum();
            for(int i=0;i<(n==0?1:4);i++)for(int j=0;j<(n<2?1:4);j++){
                var v=(int[])g.exp.Clone();
                if(n>0)v[i]++;
                if(n>1)v[j]++;
                Check(v.All(x=>x>=0&&x<=17),"Exponent");
                int key=(v[0]*18+v[1])*18+v[2];
                if(!ids.TryGetValue(key,out int k)){
                    k=bases.Count;ids.Add(key,k);
                    bases.Add(new Column(v[0],v[1],v[2],sign));
                }
                g.terms.Add((k,n>0?i:4,n>1?j:4));
            }
        }
        return bases.ToArray();
    }
    static double[][] Model(Group[] groups,Column[] bases,int[] roots,int sign){
        var c=new int[]{roots[0],roots[1],roots[2],Mod((long)roots[0]*roots[1]*(sign==1?roots[2]:Inv(roots[2]))),1};
        for(int i=0;i<4;i++)c[i]=Mod((long)(Pow(Inv(c[i]),2)-1)*2*(i==2?sign:i==3?-1:1));
        var J=Matrix(bases,Points(roots,sign),true);
        var M=Enumerable.Range(0,R).Select(i=>new double[groups.Length]).ToArray();
        for(int j=0;j<groups.Length;j++){
            foreach(var (col,a,b) in groups[j].terms){
                int f=Mod((long)c[a]*c[b]);
                for(int i=0;i<R;i++)M[i][j]+=J[i][col]*f;
            }
            for(int i=0;i<R;i++)M[i][j]=Mod((long)M[i][j]);
        }
        return M;
    }
    static Group[] SortBasis(Group[] g,Column[] bases,int[] roots,int sign){
        var M=Model(g,bases,roots,sign);
        var chosen=new List<Group>();var rest=new List<Group>();
        for(int j=0;j<g.Length;j++){
            int t=chosen.Count,k=t;
            while(k<R&&Mod((long)M[k][j])==0)k++;
            if(k==R){rest.Add(g[j]);continue;}
            var row=M[k];M[k]=M[t];M[t]=row;
            int iv=Inv(Mod((long)row[j]));
            for(int i=j;i<g.Length;i++)row[i]=Mod((long)Mod((long)row[i])*iv);
            for(int i=t+1;i<R;i++)Add(M[i],row,Mod(-(long)M[i][j]),j+1,g.Length);
            chosen.Add(g[j]);
        }
        Log($"Model rank {chosen.Count}, missing {chosen.Sum(x=>x.no.Length)}, extra {rest.Sum(x=>x.yes.Length)}, free {chosen.Count(x=>x.no.Length==0)}");
        Check(chosen.Count==R,"Field basis");
        return chosen.Concat(rest).ToArray();
    }
    // Change to the selected 504-column basis in each evaluation.
    static void SolveModel(double[][] m,int free){
        int w=m[0].Length;
        for(int j=0;j<R;j++){
            Pivot(m,j,w);
            for(int i=j+1;i<R;i++){
                int c=Mod(-(long)m[i][j]);
                if(c!=0)Add(m[i],m[j],c,j+1,w);
            }
        }
        for(int j=R-1;j>=free;j--){
            for(int k=R;k<w;k++)m[j][k]=Mod((long)m[j][k]);
            for(int i=free;i<j;i++){
                int c=Mod(-(long)m[i][j]);
                if(c!=0)Add(m[i],m[j],c,R,w);
            }
        }
    }
    static int[][][] ModelCoefficients(Group[] groups,Column[] bases,int[] roots,int sign,int omega,int free){
        var result=Enumerable.Range(free,R-free).Select(i=>Enumerable.Range(R,groups.Length-R)
                        .Select(j=>new int[D]).ToArray()).ToArray();
        Parallel.For(0,D,opt,h=>{
            var u=Digits(h);
            for(int i=0;i<3;i++)u[i]=Mod((long)roots[i]*Pow(omega,u[i]));
            var M=Model(groups,bases,u,sign);
            SolveModel(M,free);
            for(int j=free;j<R;j++)for(int k=R;k<groups.Length;k++)
                result[j-free][k-R][h]=(int)M[j][k];
        });
        Log("All 343 systems solved");
        // Tensor product of three length-seven inverse transforms.
        var w=new int[7,7];
        for(int i=0;i<7;i++)for(int j=0;j<7;j++)
            w[i,j]=Mod((long)Pow(omega,(7-i*j%7)%7)*Inv(7));
        Parallel.For(0,result.Length,opt,row=>{
            var buf=new int[7];
            foreach(var v in result[row]){
                for(int s=1;s<D;s*=7)for(int start=0;start<D;start+=7*s)for(int off=0;off<s;off++){
                    for(int i=0;i<7;i++){
                        long t=0;
                        for(int j=0;j<7;j++)t+=(long)w[i,j]*v[start+off+j*s];
                        buf[i]=Mod(t);
                    }
                    for(int i=0;i<7;i++)v[start+off+i*s]=buf[i];
                }
            }
        });
        Log("Inverse transforms complete");
        return result;
    }
    static int[][] ModelQuotient(Group[] g,int[][][] coeff,int free,int limit){
        int count=g.Take(R).Sum(v=>v.no.Length),nr=Math.Min(limit,g.Skip(R).Sum(v=>v.yes.Length));
        Check(count==24094 && nr>=count,"Quotient size");
        var diff=new int[D][];
        for(int i=0;i<D;i++){
            var x=Digits(i);diff[i]=new int[D];
            for(int j=0;j<D;j++){
                var y=Digits(j);
                diff[i][j]=Index(y[0]-x[0]+7,y[1]-x[1]+7,y[2]-x[2]+7);
            }
        }
        var Q=new int[nr][];
        int irow=0;
        for(int k=R;k<g.Length;k++)foreach(int e in g[k].yes){
            if(irow>=nr)break;
            int[] v=Q[irow++]=new int[(count+7)/8*8];
            int t=0;
            for(int j=free;j<R;j++){
                int[] c=coeff[j-free][k-R];
                foreach(int f in g[j].no)v[t++]=c[diff[e][f]];
            }
            Check(t==count,"Quotient width");
        }
        Log($"Transposed quotient {nr} by {count}");
        return Q;
    }
    // Storage for the residual is int32. Only a panel and its pivot tails
    // are expanded to doubles. A block update adds an exact integer dot product.
    const int Kblock=224;
    static unsafe void Tile(double* a,double* b,int stride,int offset,int[] r0,int[] r1,int[] r2,int[] r3){
        if(fast){
            var v00=Vector256<double>.Zero;var v01=v00;
            var v10=v00;var v11=v00;var v20=v00;var v21=v00;
            var v30=v00;var v31=v00;
            for(int t=0;t<stride;t++,a+=4,b+=8){
                var x=Avx.LoadVector256(b);var y=Avx.LoadVector256(b+4);
                var m=Avx.BroadcastScalarToVector256(a);
                v00=Fma.MultiplyAdd(m,x,v00);v01=Fma.MultiplyAdd(m,y,v01);
                m=Avx.BroadcastScalarToVector256(a+1);
                v10=Fma.MultiplyAdd(m,x,v10);v11=Fma.MultiplyAdd(m,y,v11);
                m=Avx.BroadcastScalarToVector256(a+2);
                v20=Fma.MultiplyAdd(m,x,v20);v21=Fma.MultiplyAdd(m,y,v21);
                m=Avx.BroadcastScalarToVector256(a+3);
                v30=Fma.MultiplyAdd(m,x,v30);v31=Fma.MultiplyAdd(m,y,v31);
            }
            double* sums=stackalloc double[32];
            Avx.Store(sums,v00);Avx.Store(sums+4,v01);Avx.Store(sums+8,v10);Avx.Store(sums+12,v11);
            Avx.Store(sums+16,v20);Avx.Store(sums+20,v21);Avx.Store(sums+24,v30);Avx.Store(sums+28,v31);
            for(int j=0;j<8;j++){
                r0[offset+j]=(int)(((long)sums[j]+r0[offset+j])%P);
                r1[offset+j]=(int)(((long)sums[8+j]+r1[offset+j])%P);
                r2[offset+j]=(int)(((long)sums[16+j]+r2[offset+j])%P);
                r3[offset+j]=(int)(((long)sums[24+j]+r3[offset+j])%P);
            }
        }else{
            for(int i=0;i<4;i++){
                var r=i==0?r0:i==1?r1:i==2?r2:r3;
                for(int j=0;j<8;j++){
                    long x=r[offset+j];
                    for(int k=0;k<stride;k++)x+=(long)a[4*k+i]*(long)b[8*k+j];
                    r[offset+j]=Mod(x);
                }
            }
        }
    }
    static unsafe void Trailing(int[][] Q,int end,int width,double[] left,double[] right){
        const int rows=96,cols=128;
        int n=Q[0].Length;
        int nb=(n-end+cols-1)/cols;
        Parallel.For(0,nb*((Q.Length-end+rows-1)/rows),opt,h=>{
            int start=end+(h/nb)*rows,lo=(h%nb)*cols;
            int stop=Math.Min(start+rows,Q.Length),hi=Math.Min(lo+cols,n-end);
            fixed(double* a=left,b=right){
                for(int i=start;i<stop;i+=4){
                    var r0=Q[i];var r1=Q[i+1];var r2=Q[i+2];var r3=Q[i+3];
                    for(int j=lo;j<hi;j+=8)
                        Tile(a+(i-end)*width,b+j*width,width,end+j,r0,r1,r2,r3);
                }
            }
        });
    }
    static void Rank(int[][] Q,int n){
        int m=Q.Length,padded=Q[0].Length;
        Check(n<=padded&&padded%8==0&&m%4==0&&Kblock%8==0,"Alignment");
        double[][] panel=Enumerable.Range(0,m).Select(i=>new double[Kblock]).ToArray();
        double[][] tails=Enumerable.Range(0,Kblock).Select(i=>new double[padded]).ToArray();
        double[] left=new double[m*Kblock],right=new double[padded*Kblock];
        for(int start=0;start<n;start+=Kblock){
            int end=Math.Min(n,start+Kblock),width=end-start;
            for(int i=start;i<m;i++){
                var row=Q[i];var dst=panel[i];
                for(int j=0;j<width;j++)dst[j]=row[start+j];
            }
            // Pivot rows are reduced on normalization. Lower triangular
            // entries store the additive multipliers for deferred updates.
            for(int j=0;j<width;j++){
                int pos=start+j,k=pos;
                while(k<m&&Mod((long)panel[k][j])==0)k++;
                Check(k<m,"Missing pivot "+pos);
                var v=panel[k];panel[k]=panel[pos];panel[pos]=v;
                var r=Q[k];Q[k]=Q[pos];Q[pos]=r;
                int iv=Inv(Mod((long)v[j]));
                for(int l=j;l<width;l++)v[l]=Mod((long)Mod((long)v[l])*iv);
                if(end<n){
                    var t=tails[j];
                    for(int l=end;l<padded;l++)t[l]=r[l];
                    for(int h=0;h<j;h++)Add(t,tails[h],v[h],end,padded);
                    for(int l=end;l<padded;l++){
                        int f=Mod((long)Mod((long)t[l])*iv);
                        t[l]=f;
                        right[((l-end)/8*width+j)*8+l%8]=f;
                    }
                }
                for(int i=pos+1;i<m;i++){
                    var row=panel[i];
                    int c=Mod(-(long)row[j]);row[j]=c;
                    if(c!=0)Add(row,v,c,j+1,width);
                }
            }
            if(end<n){
                for(int i=end;i<m;i+=4)for(int j=0;j<width;j++){
                    int p=(i-end)*width+4*j;
                    for(int k=0;k<4;k++)left[p+k]=panel[i+k][j];
                }
                Trailing(Q,end,width,left,right);
            }
            if(start==0||end%(Kblock*8)==0||end==n)Log("Certified residual pivots "+end);
        }
    }
    public static void CheckFamily(string[] data,int sign,int threads,bool scalar,string stage){
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        fast=!scalar&&Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check(sign==1||sign==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int omega=18372;Check(Pow(omega,7)==1,"Root of unity");
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var g=data.Select(row=>new Group(row)).ToArray();
        Check(g.Sum(x=>x.yes.Length)==181986,"Input count");
        var bases=Expand(g,sign);
        Log($"Sign {sign}, {g.Length} groups, {bases.Length} monomials, FMA={fast}");
        g=SortBasis(g,bases,roots,sign);
        if(string.Equals(stage,"Basis",StringComparison.OrdinalIgnoreCase))return;
        int free=g.Take(R).Count(x=>x.no.Length==0);
        Check(g.Take(free).All(x=>x.no.Length==0),"Leading free columns");
        int limit=24576, len=R,used=0;
        while(len<g.Length && used<limit)used+=g[len++].yes.Length;
        g=g.Take(len).ToArray();
        var coeff=ModelCoefficients(g,bases,roots,sign,omega,free);
        if(string.Equals(stage,"Split",StringComparison.OrdinalIgnoreCase))return;
        Check(string.Equals(stage,"Full",StringComparison.OrdinalIgnoreCase),"Unknown stage");
        var Q=ModelQuotient(g,coeff,free,limit);
        coeff=null;
        GC.Collect();
        Rank(Q,24094);
        Log("Full row rank certified: 172872");
    }
}
