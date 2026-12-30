// Larger necessary pair ceilings. Inputs are ordered by decreasing
// starting degree, and pivots by increasing output degree.
public static partial class Ninth {
  sealed partial class Sparse {
  public static void Future(int[] roots,int sg,int threads){
    int last=Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])));
    int[] s={1,1,sg,-1};
    var C=roots.Append(last).Select(z=>Branches(z,32)).ToArray();
    var pairs=new[]{(0,1),(1,2),(0,2),(1,3),(0,3),(2,3)};
    Parallel.ForEach(pairs,new ParallelOptions{MaxDegreeOfParallelism=threads},pair=>{
        var (i,j)=pair;
        int cap=Deg(i)/2+Deg(j)/2,lo=i==0?14:15,end=i==0?46:47;
        int width=cap-lo+1;
        int Key(int l){int r=l-lo;return 7*(r*width+r*(r-1)/2);}
        var rows=new double[Key(end)][];
        int inputs=0;
        var bounds=Enumerable.Repeat(50,33).ToArray();
        for(int l=cap;l>=lo;l--){
            for(int a=Math.Max(0,l-Deg(j)/2);a<=Math.Min(l,Deg(i)/2);a++){
                int b=l-a;
                for(int e=0;e<=Math.Min(6,Deg(i)-2*a);e++)for(int f=0;f<=Math.Min(6,Deg(j)-2*b);f++){
                    var v=new double[rows.Length];inputs++;
                    for(int du=0;du<end-l;du++)for(int dv=0;dv<end-l-du;dv++){
                        int m=l+du+dv,k=Key(m)+7*(a+du-(lo-Deg(j)/2));
                        for(int h=0;h<7;h++)
                            v[k+h]=Mod((long)C[i][h,e,du]*C[j][(7-s[i]*s[j]*h)%7,f,dv]);
                    }
                    Put(rows,v);
                }
            }
            Check(RankOf(rows)==inputs,"input dependence");
            int lastPivot=Array.FindLastIndex(rows,r=>r!=null);
            for(int n=22;n<=32&&l+n<=end;n++)if(lastPivot<Key(l+n))
                bounds[n]=Math.Min(bounds[n],l+n-1);
        }
        Log($"sg {sg} pair {i+1},{j+1} {inputs} inputs, {rows.Length} outputs, caps {string.Join(",",bounds.Skip(22))}");
        for(int n=22;n<=32;n++)Check(bounds[n]<=(i==0?29+(n+1)/2:30+n/2),"pair bound");
    });
  }
  }
  public static void CheckFuture(int s,int threads){
    fast=Avx.IsSupported&&Fma.IsSupported;
    watch.Restart();
    Check((s==1||s==-1)&&Sparse.ValidPhase(),"configuration");
    for(int i=2;i*i<=P;i++)Check(P%i!=0,"prime");
    int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
    Sparse.Future(roots,s,threads);
  }
}
