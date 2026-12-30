public static partial class Ninth {
    sealed partial class Sparse {
    static readonly int[][] ind13=Multi13();
    static int[][] Multi13(){
        var v=new List<int[]>();
        for(int d=0;d<=13;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++)v.Add(new[]{a,b,d-a-b});
        return v.ToArray();
    }
    static readonly int[][] next13=Next13();
    static int[][] Next13(){
        var list=new int[455][];
        for(int i=0;i<455;i++){
            list[i]=new int[3];
            for(int j=0;j<3;j++){
                var v=(int[])ind13[i].Clone();v[j]++;
                list[i][j]=Array.FindIndex(ind13,w=>w.SequenceEqual(v));
                Check(list[i][j]>i,"Taylor order");
            }
        }
        return list;
    }
    static readonly int[] degree13=ind13.Select(x=>x.Sum()).ToArray();
    static readonly int[] cut13={455,364,286,220};
    static double[][] Matrix13(int[][] cols,int[][] pts){
        int count=560, keep=220;
        var M=Enumerable.Range(0,6*keep).Select(i=>new double[cols.Length]).ToArray();
        int[] jet=new int[count];
        for(int h=0;h<6;h++){
            var z=pts[h];var tab=new int[3][][];
            for(int i=0;i<3;i++){
                tab[i]=new int[24][];tab[i][0]=new int[14];tab[i][0][0]=1;
                for(int l=1;l<=23;l++){
                    var row=tab[i][l]=new int[14];var pre=tab[i][l-1];
                    for(int t=0;t<14;t++)row[t]=Mod((long)z[i]*pre[t]+(t==0?0:pre[t-1]));
                }
            }
            for(int j=0;j<cols.Length;j++){
                var v=cols[j];
                int[] a=tab[0][v[0]],b=tab[1][v[1]],c=tab[2][v[2]];
                for(int i=0;i<count;i++){
                    var m=ind13[i];jet[i]=Mod((long)a[m[0]]*b[m[1]]*c[m[2]]);
                }
                for(int t=0;t<4;t++)for(int i=0;i<cut13[t];i++){
                    long x=(degree13[i]-47-t)*jet[i];
                    for(int u=0;u<3;u++)x+=(long)(ind13[i][u]+1)*(z[u]-1)*jet[next13[i][u]];
                    jet[i]=Mod(x);
                }
                for(int i=0;i<keep;i++)M[keep*h+i][j]=jet[i];
            }
        }
        return M;
    }

    public static int HigherBox(int sg,int[] roots){
        var cols=new List<int[]>();
        for(int a=6;a<=19;a++)for(int b=6;b<=20;b++)for(int c=6;c<=20;c++){
            int d=50-a-b-c;
            if(d<6||d>20||a+Math.Max(b,Math.Max(c,d))>32||Math.Max(b+c,Math.Max(b+d,c+d))>33)continue;
            cols.Add(new[]{a,b,c,d});
        }
        Check(cols.Count==1516,"Domain");
        // Spread the trial columns over the support before elimination.
        cols=cols.OrderBy(z=>((long)(z[0]*2601+z[1]*51+z[2])*74590631)%100000007).ToList();
        for(int i=1;i<=3;i++)for(int a=12;a<=20;a++){
            var v=new int[4];var rest=Enumerable.Range(1,3).Where(t=>t!=i).ToArray();
            v[0]=a;v[i]=33-a;v[rest[0]]=8;v[rest[1]]=9;
            cols.Add(v);
        }
        var phases=new int[343][];
        int done=0;
        var U=new int[343][][];
        Parallel.For(0,343,opt,h=>{
            var digits=Digits(h);
            phases[h]=new[]{digits[0],digits[1],digits[2],(digits[0]+digits[1]+sg*digits[2]+7)%7};
            var p=roots.Select((z,i)=>Mod((long)z*Pow(Omega,digits[i]))).ToArray();
            var M=Matrix13(cols.ToArray(),Points(p,sg));
            int rank=0;
            for(int j=0;j<1516;j++){
                int row=rank;
                while(row<1320&&Mod((long)M[row][j])==0)row++;
                if(row<1320){
                    var v=M[row];M[row]=M[rank];M[rank++]=v;
                    int factor=Inv(Mod((long)v[j]));
                    for(int i=j+1;i<cols.Count;i++)v[i]=Mod((long)Mod((long)v[i])*factor);
                    for(int i=rank;i<M.Length;i++)Add(M[i],v,Mod(-(long)M[i][j]),j+1,cols.Count);
                }
            }
            Check(rank==1316,"Rank "+h);
            U[h]=M.Skip(1316).Select(v=>v.Skip(1516).Select(z=>Mod((long)z)).ToArray()).ToArray();
            int progress=System.Threading.Interlocked.Increment(ref done);
            if(progress==1||progress%49==0)Log($"sign {sg} prepared {progress} of 343");
        });
        int last=Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])));
        var C=roots.Append(last).Select(z=>Branches(z,7)).ToArray();
        const int prefix=245, width=1372;
        var common=new double[width][];
        for(int j=1;j<=3;j++){
            var rest=Enumerable.Range(1,3).Where(t=>t!=j).ToArray();
            var local=new double[width][];
            for(int g=0;g<49;g++){
                var match=Enumerable.Range(0,343).Where(h=>phases[h][rest[0]]==g/7&&phases[h][rest[1]]==g%7).ToArray();
                Check(match.Length==7,"Match");
                var basis=new double[prefix][];
                int inputs=0;
                for(int l=1;l<=8;l++)for(int a=0;a<=l;a++){
                    int b=l-a;
                    for(int e=0;e<=Math.Min(6,7-2*a);e++)for(int f=0;f<=Math.Min(6,6-2*b);f++){
                        inputs++;
                        var v=new double[prefix+28];
                        for(int u=0;u<=8-l;u++)for(int w=0;w<=8-l-u;w++)for(int z=0;z<7;z++){
                            int h=match[z],m=l+u+w;
                            var ph=phases[h];
                            int value=Mod((long)C[0][ph[0],e,u]*C[j][ph[j],f,w]);
                            if(m<8)v[((m*(m+1)/2-1)+a+u)*7+z]=value;
                            else for(int r=0;r<4;r++)
                                v[prefix+4*z+r]+=(long)value*U[h][r][9*(j-1)+a+u];
                        }
                        if(Put(basis,v))continue;
                        var y=new double[width];
                        for(int z=0;z<7;z++)Array.Copy(v,prefix+4*z,y,4*match[z],4);
                        Put(local,(double[])y.Clone());
                        Put(common,y);
                    }
                }
                Check(inputs==255&&RankOf(basis)==prefix,"Prefix rank");
            }
            Log($"sign {sg} pair 1,{j+1} rank {RankOf(local)} cumulative {RankOf(common)}");
        }
        return RankOf(common);
    }
    }
    public static void Order13(int sign,int threads){
        Check(sign==1||sign==-1,"Sign");
        for(int d=2;d*d<=P;d++)Check(P%d!=0,"Prime");
        Check(Sparse.ValidPhase(),"Seventh root");
        fast=Avx.IsSupported&&Fma.IsSupported;
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        int rank=Sparse.HigherBox(sign,roots);
        Log($"sign {sign} lower {1316*343+rank} deficit at most {1372-rank}");
    }
}
