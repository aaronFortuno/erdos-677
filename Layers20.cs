// Nested full monomial regions at order twenty.
public static partial class Ninth {
    sealed partial class Sparse {
        public static void LayerPairs(int[] roots,int sg){
            for(int j=1;j<=3;j++)Active(roots,sg,new[]{0,j},23,3,2058,null,new[]{15,16});
        }
    }
    public static void CheckLayers20(int s){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        Check(s==1||s==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        Sparse.LayerPairs(roots,s);
        int Group(int[] v,int x,int y){
            if(x>40 || y>40 || v[0]>32)return -1;
            int m=v.Max();
            if(x<=38 && y<=39 && m<=30)return 0;
            if(x<=39 && y<=39 && m<=31)return 1;
            if(x<=39 && m<=32)return 2;
            return 3;
        }
        new Sparse().Projection20(roots,s,Group,new[]{6294,6630,6895,7156},new[]{5745,5766,5775,5778});
    }
}
