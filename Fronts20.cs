public static partial class Ninth {
    sealed partial class Sparse {
    public void Fronts(int[] roots,int sg){
        Projection20(roots,sg,FrontGroup,new[]{5914,5950,6380,6406,6836,7266},new[]{5313,5313,5631,5642,5758,5779});
    }
    static int FrontGroup(int[] v,int x,int y){
        if(x>40||y>41)return -1;
        int j=Array.IndexOf(v,4);
        if((j>=2 && y>40) || (j>=1 && v[0]>32))return -1;
        return j<1?(v.Max()>32?1:0):j==1?(y<=40?2:3):j+2;
    }
    public void Projection20(int[] roots,int sg,Func<int[],int,int,int> group,int[] counts,int[] ranks){
        const int k=20;
        var pts=Points(roots,sg);
        int C(int t){return (t+1)*(t+2)*(t+3)/6;}
        int size=C(k),keep=C(k-4),height=6*keep;
        var grid=new List<int[]>();
        for(int d=0;d<=k;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++)grid.Add(new[]{a,b,d-a-b});
        var succ=new int[C(k-1)][];
        for(int l=0;l<succ.Length;l++){
            succ[l]=new int[3];
            for(int i=0;i<3;i++){
                var a=(int[])grid[l].Clone();a[i]++;
                succ[l][i]=grid.FindIndex(x=>x.SequenceEqual(a));
                Check(succ[l][i]>l,"Successor");
            }
        }
        var tab=new int[6][][][];
        for(int j=0;j<6;j++){
            tab[j]=new int[3][][];
            for(int i=0;i<3;i++){
                var w=tab[j][i]=new int[51][];
                w[0]=new int[k+1];w[0][0]=1;
                for(int l=1;l<=50;l++){
                    w[l]=new int[k+1];
                    for(int t=0;t<=k;t++)w[l][t]=Mod((long)pts[j][i]*w[l-1][t]+(t==0?0:w[l-1][t-1]));
                }
            }
        }
        var degrees=grid.Select(v=>v.Sum()).ToArray();
        var rows=new double[height][];
        int rank=0,tested=0;
        var jet=new int[size];
        for(int batch=0;batch<counts.Length;batch++){
            var choices=new List<int[]>();
            for(int a=4;a<=33;a++)for(int b=4;b<=33;b++)for(int c=4;c<=33;c++){
                int d=50-a-b-c;if(d<4||d>33)continue;
                int x=a+Math.Max(b,Math.Max(c,d)),y=Math.Max(b+c,Math.Max(b+d,c+d));
                int[] v={a,b,c,d};
                if(group(v,x,y)==batch)choices.Add(v);
            }
            foreach(var v in choices.OrderBy(z=>((long)(z[0]*2601+z[1]*51+z[2])*74590631)%100000007)){
                var col=new double[height];tested++;
                for(int j=0;j<6;j++){
                    var t=tab[j];var p=pts[j];
                    var a=t[0][v[0]];var b=t[1][v[1]];var c=t[2][v[2]];
                    for(int l=0;l<size;l++){
                        var r=grid[l];jet[l]=Mod((long)a[r[0]]*b[r[1]]*c[r[2]]);
                    }
                    for(int q=0;q<4;q++)for(int l=0;l<C(k-1-q);l++){
                        long u=(degrees[l]-47-q)*jet[l];
                        for(int i=0;i<3;i++)u+=(long)(grid[l][i]+1)*(p[i]-1)*jet[succ[l][i]];
                        jet[l]=Mod(u);
                    }
                    for(int l=0;l<keep;l++)col[j*keep+l]=jet[l];
                }
                if(Put(rows,col))rank++;
            }
            Check(tested==counts[batch],"front size");
            Check(rank==ranks[batch],"front rank");
            Log($"sg {sg} order {k}, batch {batch}, after {tested} tests rank {rank} of {height}");
        }
    }
    public static void FrontShells(int[] roots,int sg,int j){
      int[] I=Enumerable.Range(0,4).Where(x=>x!=j).OrderBy(x=>x==0?4:x).ToArray();
      void TestPair(int i,int k,int a,int b,int z){
        int q=46-a-b-z;
        Active(roots,sg,new[]{i,k},q,0,7*(q+1)*(q+2)/2,null,new[]{Deg(i)-2*a,Deg(k)-2*b});
      }
      for(int l=9;l<=10;l++){
        TestPair(I[1],I[2],l,l,l);
        TestPair(I[0],I[2],l+1,l,l);
        TestPair(I[0],I[1],l+1,l+1,l);
      }
    }
    }
    public static void CheckFronts(int s,bool project,bool small){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check(s==1||s==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        if(small)for(int j=1;j<=3;j++)Sparse.FrontShells(roots,s,j);
        if(project)new Sparse().Fronts(roots,s);
    }
}
