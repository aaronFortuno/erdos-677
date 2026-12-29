public static partial class Ninth {
    sealed partial class Sparse {
    static readonly int[][] ind12=Multi12();
    static int[][] Multi12(){
        var v=new List<int[]>();
        for(int d=0;d<=12;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++)v.Add(new[]{a,b,d-a-b});
        return v.ToArray();
    }
    static readonly int[][] next12=Next12();
    static int[][] Next12(){
        var list=new int[364][];
        for(int i=0;i<364;i++){
            list[i]=new int[3];
            for(int j=0;j<3;j++){
                var v=(int[])ind12[i].Clone();v[j]++;
                list[i][j]=Array.FindIndex(ind12,w=>w.SequenceEqual(v));
                Check(list[i][j]>i,"Taylor order");
            }
        }
        return list;
    }
    static readonly int[] degree12=ind12.Select(x=>x.Sum()).ToArray();
    static readonly int[] cut12={364,286,220,165};
    static double[][] Matrix12(int[][] cols,int[][] pts){
        int count=455, keep=165;
        var M=Enumerable.Range(0,6*keep).Select(i=>new double[cols.Length]).ToArray();
        int[] jet=new int[count];
        for(int h=0;h<6;h++){
            var z=pts[h];var tab=new int[3][][];
            for(int i=0;i<3;i++){
                tab[i]=new int[21][];tab[i][0]=new int[13];tab[i][0][0]=1;
                for(int l=1;l<=20;l++){
                    var row=tab[i][l]=new int[13];var pre=tab[i][l-1];
                    for(int t=0;t<13;t++)row[t]=Mod((long)z[i]*pre[t]+(t==0?0:pre[t-1]));
                }
            }
            for(int j=0;j<cols.Length;j++){
                var v=cols[j];
                int[] a=tab[0][v[0]],b=tab[1][v[1]],c=tab[2][v[2]];
                for(int i=0;i<count;i++){
                    var m=ind12[i];jet[i]=Mod((long)a[m[0]]*b[m[1]]*c[m[2]]);
                }
                for(int t=0;t<4;t++)for(int i=0;i<cut12[t];i++){
                    long x=(degree12[i]-47-t)*jet[i];
                    for(int u=0;u<3;u++)x+=(long)(ind12[i][u]+1)*(z[u]-1)*jet[next12[i][u]];
                    jet[i]=Mod(x);
                }
                for(int i=0;i<keep;i++)M[keep*h+i][j]=jet[i];
            }
        }
        return M;
    }

    public void NextRanks(int[] roots){
        var support=new List<int>();
        var sparse=new List<Item[]>();
        var red=new Item[Span/D][];
        var tmp=new long[Span/D];
        for(int i=4*Span-1;i>=Begin;i--){
            var z=piv[i];if(z==null)continue;
            int k=(i-Begin)/D;
            if(red[k]?.Length==0&&z.Length==0)continue;
            tmp[k]=1;
            int high=k;
            foreach(var e in z){int m=(e.k-Begin)/D;tmp[m]+=e.val;high=m;}
            for(int j=k;j<=high;j++){
                int f=Mod(tmp[j]);tmp[j]=0;if(f==0)continue;
                if(red[j]==null){
                    int q=Inv(f);
                    var nz=new List<Item>();
                    for(int l=j+1;l<=high;l++){
                        int t=Mod((long)Mod(tmp[l])*q);tmp[l]=0;
                        if(t!=0)nz.Add(new Item(l,t));
                    }
                    red[j]=nz.ToArray();
                    support.Add(i);sparse.Add(z);break;
                }
                foreach(var e in red[j]){
                    tmp[e.k]+=(long)(P-f)*e.val;
                    high=Math.Max(high,e.k);
                }
            }
        }
        var cols=new SortedSet<int>();
        int Key(int k){return id[(k-Begin)/D];}
        for(int i=0;i<support.Count;i++){
            cols.Add(Key(support[i]));foreach(var e in sparse[i])cols.Add(Key(e.k));
        }
        var list=new List<int[]>();
        for(int p=1;p<4;p++)for(int l=12;l<=18;l++){
            var v=new[]{l,10,10,10};v[p]=30-l;list.Add(v);
        }
        for(int p=1;p<4;p++)for(int l=13;l<=19;l++){
            var v=new[]{l,9,9,9};v[p]=32-l;list.Add(v);
        }
        for(int a=14;a<=19;a++)list.Add(new[]{8,9,a,33-a});
        var extra=list.ToArray();
        var vv=cols.Select(Ex).Concat(extra).ToArray();
        var idx=cols.Select((k,i)=>(k,i)).ToDictionary(x=>x.k,x=>x.i);
        var A=Matrix12(vv,Points(roots,sign));
        Check(sparse.All(v=>v.Length<=30000),"Taylor accumulation");
        int L=support.Count;
        Log($"Basis candidates {L}, total positions {cols.Count}");
        var C=Enumerable.Range(0,990).Select(i=>new double[L+extra.Length]).ToArray();
        int rank=0;
        for(int j=0;j<L+extra.Length;j++){
            for(int r=0;r<990;r++){
                if(j>=L){C[r][j]=A[r][cols.Count+j-L];continue;}
                long z=(long)A[r][idx[Key(support[j])]];
                foreach(var e in sparse[j])z+=(long)A[r][idx[Key(e.k)]]*e.val;
                C[r][j]=Mod(z);
            }
        }
        // The last six monomials form a single vector from pair-lift.mjs.
        var z1=sign==1?new[]{1,4731,48466,31592,68206,71437}:new[]{1,46382,42808,44621,49896,25041};
        for(int r=0;r<990;r++)for(int j=1;j<6;j++)C[r][L+42]=Mod((long)C[r][L+42]+(long)z1[j]*(long)C[r][L+42+j]);
        for(int j=0;j<L+43;j++){
            int u=rank;
            while(u<990&&Mod((long)C[u][j])==0)u++;
            if(u<990){
                var row=C[u];C[u]=C[rank];C[rank]=row;rank++;
                int iv=Inv(Mod((long)row[j]));
                for(int l=j;l<L+extra.Length;l++)row[l]=Mod((long)Mod((long)row[l])*iv);
                for(int r=rank;r<990;r++)Add(C[r],row,Mod(-(long)C[r][j]),j+1,L+extra.Length);
            }
            if(j==L-1||j==L+20||j==L+42){
                Log($"added={j+1-L} rank={rank}");
                Check(L==1062&&rank==(j==L-1?982:j==L+20?985:990),"Twelfth rank");
            }
        }
    }
    }
    public static void Higher(int[] basis,int sign){
        Check(basis.Length==720&&(sign==1||sign==-1),"Input");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var solver=new Sparse();
        solver.Run(sign,basis,roots);
        solver.NextRanks(roots);
    }
}
