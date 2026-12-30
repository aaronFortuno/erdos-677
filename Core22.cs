// Successive admissible and comparison supports at order 22.
public static partial class Ninth {
    sealed partial class Sparse {
    static int CoreLevel22(int[] v,int x,int y){
        if(v[0]<3||v[1]<3||v[2]<4||v[3]<4)return -1;
        if(x<=42&&y<=42&&v[0]<=32&&v.Max()<=33){
            if(x<=40&&y<=40)return v[1]==3?1:0;
            if(x<=41&&y<=41)return 2;
            if(x<=41)return 3;
            return 4;
        }
        if(y==43&&x<=42){
            if(v[1]+v[2]==43&&v[1]>=7&&v[2]>=7)return 5;
            if(v[1]+v[3]==43&&v[1]>=7&&v[3]>=7)return 6;
            if(v[2]+v[3]==43&&v[2]>=7&&v[3]>=7)return v[0]==3?7:8;
            for(int i=1;i<4;i++)for(int j=i+1;j<4;j++)
                if(v[i]+v[j]==43&&v[i]>=6&&v[j]>=7)return 9;
        }
        return -1;
    }
    public void CoreProjection22(int[] roots,int sg){
        const int k=22;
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
        for(int batch=0;batch<=9;batch++){
            var choices=new List<int[]>();
            for(int a=3;a<=38;a++)for(int b=3;b<=38;b++)for(int c=3;c<=38;c++){
                int d=50-a-b-c;if(d<4||d>38)continue;
                int x=a+Math.Max(b,Math.Max(c,d)),y=Math.Max(b+c,Math.Max(b+d,c+d));
                int[] v={a,b,c,d};
                if(CoreLevel22(v,x,y)==batch)choices.Add(v);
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
            Log($"sg {sg} order {k}, batch {batch}, after {tested} tests rank {rank} of {height}");
        }
    }
    }
    public static void Core22(int s){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check(s==1||s==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        new Sparse().CoreProjection22(roots,s);
    }
}
