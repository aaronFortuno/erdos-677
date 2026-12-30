// Order-by-order comparison with a relaxation that retains pair ceilings
// only. At order 19 the extra interior pass measures three attainable
// subspaces from the nested all-five regions at starts 33, 32, 31.
public static partial class Ninth {
    sealed partial class Sparse {
    public void Relax(int[] roots,int sg,int k,bool interior=false,bool firstFace=false,bool extraCap=false){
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
        int n0=2*(k-10),rank=0,tested=0;
        bool wide=interior&&k==20&&extraCap;
        int from=interior?wide?21:17:k>=19?n0-1:n0;
        int to=interior?wide?22:extraCap?20:19:n0+1+(k>12&&k%2==0?1:0);
        var jet=new int[size];
        int prevA=0,prevB=0;
        for(int n=from;n<=to;n++){
            int A=29+(n+1)/2,B=n==5?33:30+n/2;
            if(wide){A=n==21?39:40; B=40;}
            else if(interior){A=n==17?37:n==20?39:38;B=n>=19?39:38;}
            int expect=interior?0:k==20?new[]{5766,5775,5778,5779}[n-19]:k==19?(n==17?4878:n==18?4888:4892):height-(n==n0?4:(n==n0+1&&k>12&&k%2==0?1:0));
            var choices=new List<int[]>();
            int min=interior?5:k==20?3:k==19?4:0;
            for(int a=firstFace?4:min;a<=A;a++)for(int b=min;b<=B;b++)for(int c=min;c<=B;c++){
                int d=50-a-b-c;if(d<min)continue;
                int x=a+Math.Max(b,Math.Max(c,d)),y=Math.Max(b+c,Math.Max(b+d,c+d));
                int largest=Math.Max(Math.Max(a,b),Math.Max(c,d));
                if((k==19||interior)&&largest>(wide?32:30))continue;
                if(interior&&n==17&&Math.Max(Math.Max(a,b),Math.Max(c,d))>29)continue;
                bool extra=interior&&n==18&&Math.Max(Math.Max(a,b),Math.Max(c,d))==30;
                if(x<=A&&y<=B&&(extra||x>prevA||y>prevB))choices.Add(new[]{a,b,c,d});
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
                if(!interior&&rank==expect)break;
            }
            if(!interior)Check(rank==expect&&RankOf(rows)==rank,"Relaxed rank");
            prevA=A;prevB=B;
            if(interior&&k==20){
                var sizes=wide?new[]{5767,5842}:new[]{4962,5202,5400};
                var ranks=wide?new[]{5239,5277}:new[]{4793,4936,5071};
                Check(tested==sizes[n-from]&&rank==ranks[n-from],"order 20 projection");
                Log($"sg {sg} order {k}, first face {A},{B}, after {tested} tests rank {rank} of {height}");
            }
            else if(interior){
                var sizes=firstFace?new[]{4962,5202,5400,5532}:new[]{4689,4926,5058,5190};
                var ranks=firstFace?new[]{4666,4791,4857,4861}:new[]{4436,4561,4642,4717};
                Check(tested==sizes[n-17],"interior counts");
                Check(rank==ranks[n-17],"interior ranks");
                Log($"sg {sg} order {k}, firstFace={firstFace}, interior {A},{B}, after {tested} tests rank {rank} of {height}");
            }
            else Log($"sg {sg} order {k}, caps {A},{B}, after {tested} tests rank {rank} of {height}, wanted {expect}");
        }
    }
    }
    public static void CheckApexLayers(int s){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check(s==1||s==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        new Sparse().Relax(roots,s,19,true,false,true);
        new Sparse().Relax(roots,s,19,true,true,true);
    }
    public static void CheckRelax(int s,int low,int high){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check((s==1||s==-1)&&low>=12&&low<=high&&high<=20,"Inputs");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        for(int k=low;k<=high;k++){
            if(k==19)new Sparse().Relax(roots,s,k,true);
            if(k==20){
                new Sparse().Relax(roots,s,k,true,true);
                new Sparse().Relax(roots,s,k,true,true,true);
            }
            new Sparse().Relax(roots,s,k);
        }
    }
}
