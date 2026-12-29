// The four-dimensional quotient by the pair-constrained degree-50 span.
public static partial class Ninth {
    sealed partial class Sparse {
    public void Boundary(int[] roots,int sg){
        sign=sg;
        Check(Omega!=1&&Pow(Omega,7)==1,"Seventh root");
        var families=new List<Family>();
        for(int i=0;i<3;i++)for(int j=i+1;j<4;j++)
            families.Add(i==0?new Family(i,j,9,9,5,189,199):new Family(i,j,8,9,5,150,151));
        // Each added family has its entire ordinary kernel available modulo S.
        // The extra starts at 48 and 49 in REPAIRS.md project to zero here.
        for(int i=0;i<3;i++)for(int j=i+1;j<4;j++){
            if(i==0){
                families.Add(new Family(i,j,10,8,5,189,199,true));
                families.Add(new Family(i,j,8,10,5,189,199,true));
            }else{
                families.Add(new Family(i,j,9,8,5,150,151,true));
                families.Add(new Family(i,j,7,10,5,150,151,true));
            }
        }
        var keys=new SortedSet<int>();
        foreach(var f in families)
            for(int a=f.E-5-Deg(f.j)/2;a<=Deg(f.i)/2+5;a++)keys.Add(f.Key(a,f.E-a));
        var box=new List<int[]>();
        for(int a=0;a<=23;a++)for(int b=0;b<=23;b++)for(int c=0;c<=23;c++){
            int d=50-a-b-c;
            if(d<0||a+Math.Max(b,Math.Max(c,d))>31||Math.Max(b+c,Math.Max(b+d,c+d))>32)continue;
            box.Add(new[]{a,b,c,d});
        }
        Check(box.Count==1372&&keys.Count==180,"Pair domain");
        var cols=box.OrderBy(z=>((long)(z[0]*2601+z[1]*51+z[2])*74590631)%100000007).Concat(keys.Select(Ex)).ToArray();
        var U=new int[24*24*24][][];
        foreach(int k in keys)U[k]=new int[D][];
        int complete=0;
        Parallel.For(0,D,opt,h=>{
            var d=Digits(h);
            var p=roots.Select((z,i)=>Mod((long)z*Pow(Omega,d[i]))).ToArray();
            var M=Matrix12(cols,Points(p,sg));
            int rank=0;
            for(int j=0;j<box.Count&&rank<986;j++){
                int t=rank;
                while(t<990&&Mod((long)M[t][j])==0)t++;
                if(t==990)continue;
                var row=M[t];M[t]=M[rank];M[rank++]=row;
                int iv=Inv(Mod((long)row[j]));
                for(int k=j+1;k<cols.Length;k++)row[k]=Mod((long)Mod((long)row[k])*iv);
                for(int r=rank;r<990;r++)Add(M[r],row,Mod(-(long)M[r][j]),j+1,cols.Length);
            }
            Check(rank==986,"Quotient rank "+h);
            int pos=box.Count;
            foreach(int k in keys){
                U[k][h]=new int[4];
                for(int t=0;t<4;t++)U[k][h][t]=Mod((long)M[986+t][pos]);
                pos++;
            }
            int done=System.Threading.Interlocked.Increment(ref complete);
            if(done%49==0||done==1)Log($"Sign {sg} prepared {done} of {D}");
        });
        var phases=new int[D][];
        for(int h=0;h<D;h++){
            var d=Digits(h);
            phases[h]=new[]{d[0],d[1],d[2],(d[0]+d[1]+sign*d[2]+7)%7};
        }
        int last=Mod((long)roots[0]*roots[1]*(sign==1?roots[2]:Inv(roots[2])));
        var C=roots.Append(last).Select(z=>Branches(z,5)).ToArray();
        const int kept=4*D;
        var gain=new double[kept][];
        int step=0;
        foreach(var f in families){
            int i=f.i,j=f.j,n=f.n,E=f.E,lo=E-n;
            int min=lo-Deg(j)/2,width=Deg(i)/2+n-min+1;
            int prefix=7*n*width;
            var contributions=new double[49][][];
            Parallel.For(0,49,opt,group=>{
                int x=group/7,y=group%7;
                var match=Enumerable.Range(0,D).Where(h=>phases[h][f.r]==x&&phases[h][f.s]==y).ToArray();
                Check(match.Length==7,"Compatible roots");
                var rows=new double[prefix][];
                var extra=contributions[group]=new double[28][];
                int inputs=0;
                for(int l=E;l>=lo;l--)for(int a=min;a<=Deg(i)/2;a++){
                    int b=l-a;
                    for(int e=0;e<=Math.Min(6,Deg(i)-2*a);e++)for(int t=0;t<=Math.Min(6,Deg(j)-2*b);t++){
                        inputs++;
                        var v=new double[prefix+28];
                        void Project(int key,int z,int coef){
                            var u=U[key][match[z]];
                            for(int k=0;k<4;k++)v[prefix+z*4+k]+=(long)coef*u[k];
                        }
                        for(int du=0;du<=E-l;du++)for(int dv=0;dv<=E-l-du;dv++){
                            int m=l+du+dv;
                            for(int z=0;z<7;z++){
                                int h=match[z];var ph=phases[h];
                                int c=Mod((long)C[i][ph[i],e,du]*C[j][ph[j],t,dv]);
                                if(m<E)v[((m-lo)*width+a+du-min)*7+z]=c;
                                else Project(f.Key(a+du,b+dv),z,c);
                            }
                        }
                        // Either passive correction lowers the active sum and is killed.
                        if(!Put(rows,v))Put(extra,v.Skip(prefix).ToArray());
                    }
                }
                for(int r=0;r<28;r++)if(extra[r]!=null){
                    var w=new double[kept];
                    for(int z=0;z<7;z++)Array.Copy(extra[r],z*4,w,4*match[z],4);
                    extra[r]=w;
                }
                Check(inputs==f.number&&RankOf(rows)==f.expected,"Pair prefix");
            });
            var local=new double[kept][];
            foreach(var block in contributions)foreach(var row in block)if(row!=null){
                Put(local,(double[])row.Clone());Put(gain,row);
            }
            Check(RankOf(local)==(i==0?343:49),"Individual quotient rank");
            Check(RankOf(gain)==(step<5?new[]{343,686,1029,1078,1127}[step]:1155),"Cumulative quotient rank");
            step++;
            Log($"Pair {i+1},{j+1} ({f.x},{f.y}) rank {RankOf(local)}, accumulated {RankOf(gain)}");
        }
        Check(step==18,"All quotient blocks");
    }
    }
    public static void CheckBoundary(int sign,int threads){
        Check(sign==1||sign==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        fast=Avx.IsSupported&&Fma.IsSupported;
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        new Sparse().Boundary(roots,sign);
    }
}
