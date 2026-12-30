// Outer pair and singleton tests for the two wider order-20 regions.
public static partial class Ninth {
  sealed partial class Sparse {
    public static void Wide(int[] roots,int sg){
      for(int a=0;a<4;a++){
        Active(roots,sg,new[]{a},24,3,22,null,new[]{Deg(a)-16});
        Active(roots,sg,new[]{a},25,3,23,null,new[]{a==0?17:16});
        for(int b=a+1;b<4;b++){
          if(a==0){
            Active(roots,sg,new[]{a,b},23,2,2079,null,new[]{15,16});
            Active(roots,sg,new[]{a,b},25,3,2415,null,new[]{17,16});
          }else{
            Active(roots,sg,new[]{a,b},24,3,2233,null,new[]{16,16});
            Active(roots,sg,new[]{a,b},24,2,2254,null,new[]{16,16});
          }
        }
      }
    }
  }
  public static void CheckWide(int sg){
    Check(Math.Abs(sg)==1 && Sparse.ValidPhase(),"sign and root of unity");
    for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
    fast=Avx.IsSupported&&Fma.IsSupported;
    watch.Restart();
    var roots=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
    Sparse.Wide(roots,sg);
  }
}
