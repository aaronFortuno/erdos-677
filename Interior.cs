// Order twelve. Fix the phase of the first radical and keep 49 embeddings.
public static partial class Ninth {
    sealed partial class Sparse {
    public void Interior(int[] roots,int sg){
        sign=sg;
        Check(Omega!=1&&Pow(Omega,7)==1,"Seventh root");
        var inner=new List<int[]>();
        var edge=new Dictionary<int,int>();
        for(int a=0;a<=17;a++)for(int b=0;b<=18;b++)for(int c=0;c<=18;c++){
            int d=50-a-b-c;
            int B=Math.Max(b+c,Math.Max(b+d,c+d));
            if(d<0||d>18||a+Math.Max(b,Math.Max(c,d))>31||B>32)continue;
            if(B==32)edge.Add(576*a+24*b+c,edge.Count);
            else inner.Add(new[]{a,b,c,d});
        }
        Check(inner.Count==926&&edge.Count==166,"Interior");
        var cols=inner.Concat(edge.OrderBy(kv=>kv.Value).Select(kv=>Ex(kv.Key))).ToArray();
        const int keep=990-926, slots=49*keep;
        var U=new int[49][][];
        var phases=new int[49][];
        Parallel.For(0,49,opt,h=>{
            var d=Digits(h);
            phases[h]=new[]{0,d[1],d[2],(d[1]+sg*d[2]+7)%7};
            var p=roots.Select((z,i)=>Mod((long)z*Pow(Omega,d[i]))).ToArray();
            var M=Matrix12(cols,Points(p,sg));
            for(int j=0;j<inner.Count;j++){
                Pivot(M,j,cols.Length);
                for(int r=j+1;r<990;r++)Add(M[r],M[j],Mod(-(long)M[r][j]),j+1,cols.Length);
            }
            U[h]=Enumerable.Range(926,keep).Select(r=>M[r].Skip(926).Select(z=>Mod((long)z)).ToArray()).ToArray();
        });
        Log($"Sign {sg} prepared 49 matrices");
        int last=Mod((long)roots[0]*roots[1]*(sign==1?roots[2]:Inv(roots[2])));
        var C=roots.Append(last).Select(z=>Branches(z,3)).ToArray();

        var owner=new Dictionary<int,int>();
        var links=new Dictionary<(int key,int k),int>();
        for(int k=1;k<=3;k++)foreach(int key in edge.Keys){
            var v=Ex(key);
            if(v[0]+v[k]!=18)continue;
            if(!owner.ContainsKey(key))owner.Add(key,k);
            else links.Add((key,k),links.Count);
        }
        Check(owner.Count==166,"Owners");
        var forbidden=new Dictionary<(int key,int k),int>();
        for(int k=1;k<=3;k++)for(int x=2;x<=15;x++)for(int a=14;a<=18;a++){
            int i=k==1?2:1, j=k==3?2:3;
            var v=new int[4];v[0]=x;v[k]=18-x;v[i]=a;v[j]=32-a;
            int key=576*v[0]+24*v[1]+v[2];
            if(!owner.ContainsKey(key))forbidden.Add((key,k),links.Count+forbidden.Count);
        }
        int extra=(links.Count+forbidden.Count)*49;
        Log($"links {links.Count} forbidden {forbidden.Count}");
        var rows=new double[slots+extra][];
        int attempts=0;
        Check(links.Count==8&&forbidden.Count==36,"Boundary restrictions");
        const int n=3,lo=29,min=13,width=7,prefix=n*width*7;
        // The extra slots enforce zeros outside the box and equality of
        // repeated coefficients. Only their first copy enters the jets.
        {
            for(int k=1;k<=3;k++)for(int g=0;g<7;g++){
                int i=k==1?2:1, j=k==3?2:3;
                var match=Enumerable.Range(0,49).Where(h=>phases[h][k]==g).ToArray();
                Check(match.Length==7,"Match");
                var basis=new double[prefix][];
                var terminal=new double[width*7][];
                int count=0;
                for(int l=32;l>=lo;l--)for(int a=min;a<=16;a++){
                    int b=l-a;
                    for(int e=0;e<=Math.Min(6,32-2*a);e++)for(int f=0;f<=Math.Min(6,32-2*b);f++){
                        count++;
                        var v=new double[prefix+width*7];
                        for(int u=0;u<=32-l;u++)for(int w=0;w<=32-l-u;w++)for(int t=0;t<7;t++){
                            var ph=phases[match[t]];
                            v[((l+u+w-lo)*width+a+u-min)*7+t]=Mod((long)C[i][ph[i],e,u]*C[j][ph[j],f,w]);
                        }
                        if(!Put(basis,v))Put(terminal,v.Skip(prefix).ToArray());
                    }
                }
                Check(count==70&&RankOf(basis)==66&&RankOf(terminal)==4,"Pair ranks");
                for(int x=2;x<=15;x++){
                    foreach(var z in terminal)if(z!=null){
                        var row=new double[slots+extra];
                        for(int a=min;a<=16+n;a++)if(a<14||a>18)
                            for(int t=0;t<7;t++)Check(z[(a-min)*7+t]==0,"Support");
                        for(int a=14;a<=18;a++){
                            var v=new int[4];v[0]=x;v[k]=18-x;v[i]=a;v[j]=32-a;
                            int key=576*v[0]+24*v[1]+v[2];
                            int who=owner.GetValueOrDefault(key);
                            for(int t=0;t<7;t++){
                                int h=match[t],m=(int)z[(a-min)*7+t];
                                if(who==0)row[49*forbidden[(key,k)]+h]=m;
                                else if(who!=k)row[49*links[(key,k)]+h]=m;
                                else {
                                    for(int b=1;b<=3;b++)if(links.TryGetValue((key,b),out int id))row[49*id+h]=-m;
                                    int column=edge[key];
                                    for(int r=0;r<keep;r++)row[extra+h*keep+r]+=(long)m*U[h][r][column];
                                }
                            }
                        }
                        Normalize(row);
                        attempts++;
                        Put(rows,row);
                    }
                }
            }
            Check(attempts==1176&&RankOf(rows)==1174,"Three-drop test");
            Log($"Sign {sg} n={n} rows={attempts} rank={RankOf(rows)}");
        }
        // Adjoin the individual coordinates. Their spans already contain
        // all the three-drop inputs at the same split after prefix removal.
        foreach(int x in new[]{8,9,10}){
            Check(edge.Keys.Count(key=>Ex(key)[0]==x)==15,"Free positions");
            foreach(var kv in edge)if(Ex(kv.Key)[0]==x){
                for(int h=0;h<49;h++){
                    var row=new double[slots+extra];
                    for(int r=0;r<keep;r++)row[extra+keep*h+r]=U[h][r][kv.Value];
                    Put(rows,row);
                }
            }
            Check(RankOf(rows)==new[]{1825,2476,2991}[x-8],"Augmented ranks");
            Log($"Sign {sg} x={x} rank={RankOf(rows)}");
        }
    }
    }
    public static void CheckInterior(int sign,int threads){
        Check(sign==1||sign==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        fast=Avx.IsSupported&&Fma.IsSupported;
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        new Sparse().Interior(roots,sign);
    }
}
