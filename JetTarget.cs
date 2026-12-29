// Uses the field arithmetic, point order and pivot routines of Ninth.cs.
public static partial class Ninth {
    sealed partial class Sparse {
    const int Size=720;
    static readonly int[][] indices=Multi();
    static int[][] Multi(){
        var v=new List<int[]>();
        for(int d=0;d<=11;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++)v.Add(new[]{a,b,d-a-b});
        return v.ToArray();
    }
    static readonly int[][] next=Next();
    static int[][] Next(){
        var list=new int[286][];
        for(int i=0;i<286;i++){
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
    static readonly int[] cut={286,220,165,120};
    static double[][] Matrix(int[][] cols,int[][] pts){
        int count=364, keep=120;
        var M=Enumerable.Range(0,6*keep).Select(i=>new double[cols.Length]).ToArray();
        int[] jet=new int[count];
        for(int h=0;h<6;h++){
            var z=pts[h];var tab=new int[3][][];
            for(int i=0;i<3;i++){
                tab[i]=new int[22][];tab[i][0]=new int[12];tab[i][0][0]=1;
                for(int l=1;l<=21;l++){
                    var row=tab[i][l]=new int[12];var pre=tab[i][l-1];
                    for(int t=0;t<12;t++)row[t]=Mod((long)z[i]*pre[t]+(t==0?0:pre[t-1]));
                }
            }
            for(int j=0;j<cols.Length;j++){
                var v=cols[j];
                int[] a=tab[0][v[0]],b=tab[1][v[1]],c=tab[2][v[2]];
                for(int i=0;i<count;i++){
                    var m=indices[i];jet[i]=Mod((long)a[m[0]]*b[m[1]]*c[m[2]]);
                }
                for(int t=0;t<4;t++)for(int i=0;i<cut[t];i++){
                    long x=(degree[i]-47-t)*jet[i];
                    for(int u=0;u<3;u++)x+=(long)(indices[i][u]+1)*(z[u]-1)*jet[next[i][u]];
                    jet[i]=Mod(x);
                }
                for(int i=0;i<keep;i++)M[keep*h+i][j]=jet[i];
            }
        }
        return M;
    }
    static void SolveModel(double[][] m,int free){
        int w=m[0].Length;
        for(int j=0;j<Size;j++){
            Pivot(m,j,w);
            for(int i=j+1;i<Size;i++){
                int c=Mod(-(long)m[i][j]);
                if(c!=0)Add(m[i],m[j],c,j+1,w);
            }
        }
        for(int j=Size-1;j>=free;j--){
            for(int k=Size;k<w;k++)m[j][k]=Mod((long)m[j][k]);
            for(int i=free;i<j;i++){
                int c=Mod(-(long)m[i][j]);
                if(c!=0)Add(m[i],m[j],c,Size,w);
            }
        }
    }

    int[][][] Coeff(int[] basis,int[] ext,int[] roots,int omega,int free){
        var cols=basis.Concat(ext).Select(Ex).ToArray();
        var result=Enumerable.Range(free,Size-free).Select(i=>Enumerable.Range(0,ext.Length)
                        .Select(j=>new int[D]).ToArray()).ToArray();
        Parallel.For(0,D,opt,h=>{
            var u=Digits(h);
            for(int i=0;i<3;i++)u[i]=Mod((long)roots[i]*Pow(omega,u[i]));
            var M=Matrix(cols,Points(u,sign));
            SolveModel(M,free);
            for(int j=free;j<Size;j++)for(int k=0;k<ext.Length;k++)
                result[j-free][k][h]=(int)M[j][Size+k];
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

    // Reduce an arbitrary projected row against the echelon rows supported
    // inside S_720. Dropping the trailing S_555 block gives the first test.
    Packed[] Reduce(int[][][] coeff,int free,int n,int[] inputs,int rows,Dictionary<int,int> loc){

        int w=(Size-free)*D;
        var Q=new Packed[rows];
        var diff=new int[D][];
        for(int i=0;i<D;i++){
            var x=Digits(i);diff[i]=new int[D];
            for(int j=0;j<D;j++){
                var y=Digits(j);
                diff[i][j]=Index(y[0]-x[0]+7,y[1]-x[1]+7,y[2]-x[2]+7);
            }
        }
        var active=Enumerable.Range(0,w).Where(i=>piv[Inner+i]!=singleton).ToArray();
        var pivots=active.Select(i=>piv[Inner+i]?.Where(t=>t.k<Inner+w).Select(t=>new Item(t.k-Inner,t.val)).ToArray()).ToArray();
        Check(pivots.Count(z=>z==null)==n,"Missing slots");
        Log($"Quotient {rows} by {n} via {active.Length} active slots");
        Parallel.For(0,rows,opt,()=>new long[w],(r,state,tmp)=>{
            var dest=new int[(n+7)/8*8];
            int top=0;
            for(int l=r;l<inputs.Length;l+=rows){
                int t=inputs[l];
                int k=loc[id[(t-Begin)/D]];int[] d=diff[t%D];
                if(l==r)foreach(int i in active)tmp[i]=coeff[Size-free-1-i/D][k][d[i%D]];
                else foreach(int i in active)tmp[i]+=coeff[Size-free-1-i/D][k][d[i%D]];
                top+=piv[t].Length;
                foreach(var e in piv[t]){
                    if(e.k>=Inner){
                        if(e.k<Inner+w)tmp[e.k-Inner]+=e.val;
                    }else{
                        k=loc[id[(e.k-Begin)/D]];d=diff[e.k%D];
                        foreach(int i in active)tmp[i]+=(long)e.val*coeff[Size-free-1-i/D][k][d[i%D]];
                    }
                }
            }
            Check(top<=30000,"Accumulation bound");
            int h=0;
            for(int j=0;j<active.Length;j++){
                int v=Mod(tmp[active[j]]);
                var tail=pivots[j];
                if(tail==null)dest[h++]=v;
                else if(v!=0)foreach(var e in tail)tmp[e.k]+=(long)(P-v)*e.val;
            }
            Check(h==n,"Output width");
            Q[r]=new Packed(dest);
            return tmp;
        },tmp=>{});
        return Q;
    }
    public void Test(int[] basis,int[] roots,bool full,string path=null){
        int free=full?0:555,n=full?35728:8610;
        var pool=Enumerable.Range(Begin,Inner-Begin).Where(i=>piv[i]!=null).ToArray();
        Check(pool.Length==75026,"Outer dimension");
        int rows=full?36512:10000;
        var inputs=pool.Where(i=>full||piv[i].Length<=32).OrderBy(i=>((long)i*1276217%100000007)).Take(full?pool.Length:rows).ToArray();
        Check(inputs.Length==(full?75026:rows),"Insufficient candidates");
        var keys=new SortedSet<int>();
        foreach(int i in inputs){
            keys.Add(id[(i-Begin)/D]);
            foreach(var e in piv[i])if(e.k<Inner)keys.Add(id[(e.k-Begin)/D]);
        }
        var ext=keys.ToArray();
        var loc=ext.Select((k,i)=>(k,i)).ToDictionary(x=>x.k,x=>x.i);
        Log($"External terms {ext.Length} for {rows} rows");
        var coeff=Coeff(basis,ext,roots,18372,free);
        var Q=Reduce(coeff,free,n,inputs,rows,loc);
        coeff=null;
        piv=null;
        GC.Collect();
        Log("Starting rank");
        var positions=path==null?null:new int[n];
        int rank=PackedRank(Q,n,positions);
        Check(rank==(full?35670:8610),"Residual rank");
        if(path!=null)SaveNull(Q,n,rank,positions,sign,path);
        Log($"Sign {sign} extra rank {rank} of {n}, rational rank at least {211232+rank}");
    }
    }
    public static void TestSplit(int[] basis,int sign,bool full,int threads,string path=null){
        Check(sign==1||sign==-1,"Sign");
        Check(basis.Length==720&&basis.Distinct().Count()==720,"Monomial basis");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        Check(Pow(18372,7)==1&&18372!=1,"Root of unity");
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var solver=new Sparse();
        Log($"P={P}, roots={string.Join(",",roots)}, FMA={fast}, full={full}");
        solver.Run(sign,basis,roots);
        solver.Test(basis,roots,full,path);
    }
}
