public static partial class Ninth {
    sealed partial class Sparse {
        public static bool ValidPhase(){return Omega!=1&&Pow(Omega,7)==1;}
        static void Active(int[] roots,int sg,int[] active,int top,int skip, int expected,int[][] last=null,int[] prescribedCaps=null){
            int[] R=roots.Append(Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])))).ToArray();
            // Powers at the threshold. Indices in the code start at zero.
            int[] cap=prescribedCaps??active.Select(i=>i==0?7:6).ToArray();
            int count=active.Length;
            var C=active.Select(i=>Branches(R[i],top)).ToArray();
            var phases=new List<int[]>();
            for(int t=0;t<343;t++){
                var d=Digits(t);
                int[] ph={d[0],d[1],d[2],(d[0]+d[1]+sg*d[2]+7)%7};
                if(Enumerable.Range(0,4).All(i=>active.Contains(i)||ph[i]==0))phases.Add(active.Select(i=>ph[i]).ToArray());
            }
            int m=phases.Count;
            Check(m==(count==3?49:count==2?7:1),"phases");
            var list=new List<int[]>();
            for(int l=skip;l<=top;l++)for(int a=0;a<=l;a++)for(int b=0;b<=l-a;b++){
                if(count==1){if(a==l&&b==0)list.Add(new[]{a});continue;}
                if(count==2&&a+b!=l)continue;
                list.Add(count==2?new[]{a,b}:new[]{a,b,l-a-b});
            }
            int cells=list.Count-(last==null?0:top+1);
            int n=m*(cells+(last==null?0:1)),inputs=0,rank=0;
            var rows=new double[n][];
            foreach(var u in list.AsEnumerable().Reverse()){
                var e=new int[count];
                void AddInput(int h){
                    if(h<count){
                        int limit=Math.Min(6,cap[h]-2*u[h]);
                        for(e[h]=0;e[h]<=limit;e[h]++)AddInput(h+1);
                        return;
                    }
                    inputs++;
                    var v=new double[n];
                    for(int t=0;t<list.Count;t++){
                        var a=list[t];
                        bool ok=true;
                        for(int k=0;k<count;k++)if(a[k]<u[k])ok=false;
                        if(!ok)continue;
                        for(int j=0;j<m;j++){
                            long z=1;
                            for(int k=0;k<count;k++)z*=C[k][phases[j][k],e[k],a[k]-u[k]];
                            if(t<cells)v[t*m+j]=Mod(z);
                            else v[cells*m+j]+=(long)Mod(z)*last[j][a[0]];
                        }
                    }
                    if(last!=null)Normalize(v);
                    if(Put(rows,v))rank++;
                }
                AddInput(0);
            }
            Check(rank==expected,"Active rank");
            Log($"sg={sg} active={string.Join(",",active)} q={top} skip={skip} inputs={inputs} rank={rank}/{n} missing={n-rank}");
        }
        // At fixed exponent 5 in index 1, use bases 12,12,13 at indices 2,3,4.
        public static void Triple16(int sg,int[] roots){
            Active(roots,sg,new[]{1,2,3},8,0,8085,null,new[]{8,8,6});
        }
        public static void CheckActive(int sg,int[] roots){
            // The six-drop pairs include the terminal maps outside the box.
            for(int i=0;i<4;i++)Active(roots,sg,new[]{i},6,1,6);
            for(int i=0;i<3;i++)for(int j=i+1;j<4;j++){
                Active(roots,sg,new[]{i,j},6,1,189);
                Active(roots,sg,new[]{i,j},7,1,i==0?245:207);
            }
            for(int k=0;k<4;k++){
                var a=Enumerable.Range(0,4).Where(i=>i!=k).ToArray();
                Active(roots,sg,a,k==0?4:5,0,k==0?1715:2744);
            }
        }

        // Column reduction in each of the seven embeddings fixing roots 1 and 2.
        // Leave the final eight columns unpivoted and read one residual row.
        static int[] Residual(int[] roots,int sg,int h){
            var cols=new List<int[]>();
            for(int a=7;a<=18;a++)for(int b=7;b<=19;b++)for(int c=7;c<=19;c++){
                int d=50-a-b-c;
                if(d<7||d>19||a+Math.Max(b,Math.Max(c,d))>31||
                   Math.Max(b+c,Math.Max(b+d,c+d))>32)continue;
                cols.Add(new[]{a,b,c,d});
            }
            Check(cols.Count==994,"Box size");
            for(int i=1;i<=3;i++)for(int a=12;a<=19;a++){
                int[] v={a,9,9,9};
                v[i]=32-a;
                cols.Add(v);
            }
            for(int a=13;a<=20;a++)cols.Add(new[]{8,9,a,33-a});
            var r=(int[])roots.Clone();
            r[2]=Mod((long)r[2]*Pow(Omega,h));
            var M=Matrix12(cols.ToArray(),Points(r,sg));
            int rank=0;
            for(int j=0;j<1018;j++){
                int row=rank;
                while(row<990&&Mod((long)M[row][j])==0)row++;
                if(row<990){
                    var v=M[row];M[row]=M[rank];M[rank++]=v;
                    int factor=Inv(Mod((long)v[j]));
                    for(int i=j+1;i<cols.Count;i++)v[i]=Mod((long)Mod((long)v[i])*factor);
                    for(int i=rank;i<990;i++)Add(M[i],v,Mod(-(long)M[i][j]),j+1,cols.Count);
                }
                if(j==993)Check(rank==986,"Box rank");
            }
            Check(rank==989,"Box plus three pairs");
            return M[989].Skip(1018).Select(z=>Mod((long)z)).ToArray();
        }
        public static void CheckTerminal(int sg,int[] roots){
            var residual=Enumerable.Range(0,7).Select(h=>Residual(roots,sg,h)).ToArray();
            // The enumeration in Active runs through Digits(0),...,Digits(6)
            // for the active indices 2,3 and thus uses exactly this order.
            Active(roots,sg,new[]{2,3},7,1,196,residual);
            Log($"sign {sg}: 986 + 3 field coordinates, terminal increment 7 over the passive field");
        }
    }
    public static void VerifyBox(int sg,bool triple16=false){
        Check(sg==1||sg==-1,"Sign");
        for(int d=2;d*d<=P;d++)Check(P%d!=0,"Prime");
        Check(Sparse.ValidPhase(),"Seventh root of unity");
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        var roots=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        if(triple16){Sparse.Triple16(sg,roots);return;}
        Sparse.CheckActive(sg,roots);
        Sparse.CheckTerminal(sg,roots);
    }
}
