// Order-13 boundary at start 44. Variable indices are zero-based here.
public static partial class Ninth {
    sealed partial class Sparse {
        static int[][] Residual44(int sg,int[] roots,int[][] cols,int[] ph){
            var R=roots.Select((r,t)=>Mod((long)r*Pow(Omega,ph[t]))).ToArray();
            var M=Matrix13(cols,Points(R,sg));
            int rank=0;
            for(int j=0;j<1372;j++){
                int row=rank;
                while(row<1320&&Mod((long)M[row][j])==0)row++;
                if(row<1320){
                    var v=M[row];M[row]=M[rank];M[rank++]=v;
                    int factor=Inv(Mod((long)v[j]));
                    for(int i=j+1;i<cols.Length;i++)v[i]=Mod((long)Mod((long)v[i])*factor);
                    for(int i=rank;i<M.Length;i++)Add(M[i],v,Mod(-(long)M[i][j]),j+1,cols.Length);
                }
            }
            Check(rank==1306,"Free rank");
            return M.Skip(1306).Select(v=>v.Skip(1372).Select(z=>Mod((long)z)).ToArray()).ToArray();
        }
        public static void At44(int sg,int[] roots){
            var free=new List<int[]>();
            for(int a=6;a<=19;a++)for(int b=6;b<=20;b++)for(int c=6;c<=20;c++){
                int d=50-a-b-c;
                if(d<6||d>20||a+Math.Max(b,Math.Max(c,d))>32||Math.Max(b+c,Math.Max(b+d,c+d))>32)continue;
                free.Add(new[]{a,b,c,d});
            }
            Check(free.Count==1372,"Free region");
            var cols=free.OrderBy(z=>((long)(z[0]*2601+z[1]*51+z[2])*74590631)%100000007).ToList();
            var pairs=new[]{new[]{1,2,3},new[]{1,3,2},new[]{2,3,1}};
            foreach(var pair in pairs)for(int x=6;x<=11;x++)for(int a=0;a<8;a++){
                int[] v={x,0,0,0};
                v[pair[0]]=13+a;v[pair[1]]=20-a;v[pair[2]]=17-x;
                cols.Add(v);
            }
            Check(cols.Count==1516,"Total domain");
            var domain=cols.ToArray();
            // The common scalar field F contains the first radical only.
            var ph=Enumerable.Range(0,49).Select(h=>new[]{0,h/7,h%7,(h/7+sg*(h%7)+7)%7}).ToArray();
            var U=new int[49][][];
            int done=0;
            Parallel.For(0,49,opt,h=>{
                U[h]=Residual44(sg,roots,domain,ph[h]);
                int progress=System.Threading.Interlocked.Increment(ref done);
                if(progress%7==0)Log($"sign {sg} prepared {progress} of 49");
            });
            int last=Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])));
            var C=roots.Append(last).Select(z=>Branches(z,6)).ToArray();
            const int prefix=189, residual=14, width=residual*49;
            var common=new double[width][];
            for(int p=0;p<3;p++){
                int i=pairs[p][0],j=pairs[p][1],k=pairs[p][2];
                var local=new double[width][];
                for(int g=0;g<7;g++){
                    var match=Enumerable.Range(0,49).Where(h=>ph[h][k]==g).ToArray();
                    Check(match.Length==7,"Match");
                    var basis=new double[prefix][];
                    int inputs=0;
                    for(int l=1;l<=7;l++)for(int a=0;a<=l;a++){
                        int b=l-a;
                        for(int e=0;e<=Math.Min(6,6-2*a);e++)for(int f=0;f<=Math.Min(6,6-2*b);f++){
                            inputs++;
                            var v=new double[prefix+56];
                            for(int u=0;u<=7-l;u++)for(int w=0;w<=7-l-u;w++)for(int z=0;z<7;z++){
                                int h=match[z],m=l+u+w;
                                int value=Mod((long)C[i][ph[h][i],e,u]*C[j][ph[h][j],f,w]);
                                if(m<7)v[(m*(m+1)/2-1+a+u)*7+z]=value;
                                else v[prefix+8*z+a+u]=value;
                            }
                            if(Put(basis,v))continue;
                            for(int x=0;x<6;x++){
                                var y=new double[width];
                                for(int z=0;z<7;z++)for(int r=0;r<residual;r++){
                                    int h=match[z];
                                    long t=0;
                                    for(int u=0;u<8;u++)t+=(long)v[prefix+8*z+u]*U[h][r][48*p+8*x+u];
                                    y[residual*h+r]=Mod(t);
                                }
                                Put(local,(double[])y.Clone());
                                Put(common,y);
                            }
                        }
                    }
                    Check(inputs==207&&RankOf(basis)==prefix,"Prefix rank");
                }
                Log($"sign {sg} pair {i+1},{j+1} rank {RankOf(local)} cumulative {RankOf(common)}");
            }
            Log($"sign {sg} lower {(1306*49+RankOf(common))*7} deficit at most {(490-RankOf(common))*7}");
        }
    }
    public static void VerifyW44(int sign,int threads){
        Check(sign==1||sign==-1,"Sign");
        for(int d=2;d*d<=P;d++)Check(P%d!=0,"Prime");
        Check(Sparse.ValidPhase(),"Seventh root");
        fast=Avx.IsSupported&&Fma.IsSupported;
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        Sparse.At44(sign,roots);
    }
}
