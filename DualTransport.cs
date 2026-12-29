// Transport the residual linear forms back to the full 720-by-343 target.
// No projection coefficients or packed rows are needed from a previous run.
public static partial class Ninth {
    sealed partial class Sparse {
    const int Defect=58, Omega=18372;
    static double[] Zero(){return new double[Defect];}
    static void Normalize(double[] x,int factor=1){
        for(int i=0;i<x.Length;i++)x[i]=Mod((long)Mod((long)x[i])*factor);
    }
    static bool Nonzero(double[] x){return x.Any(a=>a!=0);}
    // Internal rows are stored in the reverse basis order. Their right
    // kernel is freely parametrized by the slots without a pivot.
    double[][] LoadNull(string path){
        int n=Size*D;
        var a=new double[n][];
        using(var file=new System.IO.BinaryReader(System.IO.File.OpenRead(path))){
            Check(file.ReadInt32()==sign&&file.ReadInt32()==35728&&file.ReadInt32()==Defect,"Header");
            int[] free=Enumerable.Range(0,Defect).Select(i=>file.ReadInt32()).ToArray();
            int j=0,k=0;
            for(int i=0;i<n;i++){
                var v=a[i]=Zero();
                if(piv[Inner+i]!=null)continue;
                for(int l=0;l<Defect;l++){
                    int x=file.ReadInt32();
                    Check(x>=0&&x<P,"Residue");
                    if(k<Defect&&j==free[k])Check(x==(l==k?1:0),"Dual independence");
                    v[l]=x;
                }
                if(k<Defect&&j==free[k])k++;
                j++;
            }
            Check(j==35728&&k==Defect&&file.BaseStream.Position==file.BaseStream.Length,"Free slots");
        }
        for(int i=n-1;i>=0;i--){
            var tail=piv[Inner+i];
            if(tail==null||tail.Length==0)continue;
            foreach(var e in tail)Add(a[i],a[e.k-Inner],e.val,0,Defect);
            Normalize(a[i],-1);
        }
        Log($"Dual support on basis {a.Count(Nonzero)}/{n}");
        return a;
    }
    // Length-seven tensor transforms on vectors of 58 components.
    static double[][] Fourier(double[][] src,bool inverse){
        var a=src.Select(x=>(double[])x.Clone()).ToArray();
        var w=new int[7,7];
        for(int i=0;i<7;i++)for(int j=0;j<7;j++)
            w[i,j]=Mod((long)Pow(Omega,(inverse?6:1)*i*j%7)*(inverse?Inv(7):1));
        var tmp=Enumerable.Range(0,7).Select(i=>Zero()).ToArray();
        for(int s=1;s<D;s*=7)for(int start=0;start<D;start+=7*s)for(int off=0;off<s;off++){
            for(int i=0;i<7;i++){
                Array.Clear(tmp[i],0,Defect);
                for(int j=0;j<7;j++)Add(tmp[i],a[start+off+j*s],w[i,j],0,Defect);
                Normalize(tmp[i]);
            }
            for(int i=0;i<7;i++){
                int k=start+off+i*s;
                var t=a[k];a[k]=tmp[i];tmp[i]=t;
            }
        }
        return a;
    }
    // U[k][h] is the value of all the dual forms on a single monomial
    // in the h-th component only. A[k][f] instead tests the z^f multiple.
    double[][][] Transport(int[] basis,int[] ext,int[] roots,double[][] a){
        var U=new double[Span/D][][];
        Parallel.For(0,Size,opt,j=>{
            int k=basis[j],off=(Size-1-j)*D;
            U[k]=Fourier(new ArraySegment<double[]>(a,off,D).ToArray(),true);
            var v=Fourier(U[k],false);
            for(int i=0;i<D;i++)Check(v[i].SequenceEqual(a[off+i]),"Fourier inverse");
        });
        foreach(int k in ext)U[k]=new double[D][];
        var cols=basis.Concat(ext).Select(Ex).ToArray();
        Parallel.For(0,D,opt,h=>{
            var u=Digits(h);
            for(int i=0;i<3;i++)u[i]=Mod((long)roots[i]*Pow(Omega,u[i]));
            var M=Matrix(cols,Points(u,sign));
            SolveModel(M,0);
            for(int l=0;l<ext.Length;l++){
                var row=U[ext[l]][h]=Zero();
                for(int j=0;j<Size;j++)Add(row,U[basis[j]][h],M[j][Size+l],0,Defect);
                Normalize(row);
            }
        });
        Log($"Transported to {Size+ext.Length} positions at all {D} evaluations");
        return U;
    }
    // Echelon insertion. On failure to find a pivot, leave the part
    // after the prefix reduced in the supplied vector.
    static bool Put(double[][] rows,double[] v){
        for(int i=0;i<rows.Length;i++){
            int t=Mod((long)v[i]);if(t==0)continue;
            if(rows[i]==null){
                Array.Clear(v,0,i);
                Normalize(v,Inv(t));
                rows[i]=v;
                return true;
            }
            Add(v,rows[i],P-t,i+1,v.Length);
        }
        for(int i=rows.Length;i<v.Length;i++)v[i]=Mod((long)v[i]);
        return false;
    }
    static int RankOf(double[][] rows){return rows.Count(r=>r!=null);}
    public void Audit(int[] basis,int[] roots,string path){
        var a=LoadNull(path);
        var inputs=Enumerable.Range(Begin,Inner-Begin).Where(i=>piv[i]!=null)
            .OrderBy(i=>((long)i*1276217%100000007)).ToArray();
        Check(inputs.Length==75026,"External pivots");
        var keys=new SortedSet<int>();
        foreach(int i in inputs){
            keys.Add(id[(i-Begin)/D]);
            foreach(var e in piv[i])if(e.k<Inner)keys.Add(id[(e.k-Begin)/D]);
        }
        var pairs=Families(true);
        foreach(var f in pairs)f.Register(keys);
        var ext=keys.Except(basis).OrderBy(x=>x).ToArray();
        var U=Transport(basis,ext,roots,a);
        var A=new double[Span/D][][];
        Parallel.ForEach(ext,opt,k=>A[k]=Fourier(U[k],false));
        double[] Value(int at){
            if(at>=Inner)return a[at-Inner];
            return A[id[(at-Begin)/D]][at%D];
        }
        var fold=Enumerable.Range(0,36512).Select(i=>Zero()).ToArray();
        var gain=new double[Defect][];
        int bad=0;
        for(int j=0;j<inputs.Length;j++){
            int i=inputs[j];
            var v=(double[])Value(i).Clone();
            Check(piv[i].Length<=30000,"Outer tail length");
            foreach(var e in piv[i])Add(v,Value(e.k),e.val,0,Defect);
            Normalize(v);
            Add(fold[j%fold.Length],v,1,0,Defect);
            if(Nonzero(v)){bad++;Put(gain,v);}
        }
        foreach(var v in fold){Normalize(v);Check(!Nonzero(v),"Compressed rows");}
        Log($"External nonzero {bad} of {inputs.Length}, gain {RankOf(gain)}");
        Check(bad==0,"Ungrouped rows");
        Pairs(pairs,U,roots,gain);
        Check(RankOf(gain)==Defect,"Total gain");
    }
    }
    public static void CheckDual(int[] basis,int sign,int threads,string path){
        Check(sign==1||sign==-1,"Sign");
        Check(basis.Length==720&&basis.Distinct().Count()==720,"Monomial basis");
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var solver=new Sparse();
        solver.Run(sign,basis,roots);
        solver.Audit(basis,roots,path);
    }
}
