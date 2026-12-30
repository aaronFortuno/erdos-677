// Exponent three at index 1. Active degrees (32,32,32).
public static partial class Ninth {
  sealed partial class Sparse {
    public static void Cascade21(int sg,int threads,bool quick){
      // FaberTable supplies rows through power 15. Start with the monic
      // even polynomial X*C_15(X), then remove its lower nonnegative
      // Laurent terms, just as in the construction of C_15.
      const int q=22;
      var F=FaberTable(q);
      var t=new int[q+1];
      for(int d=0;d<=q;d++){
        long z=0;
        for(int a=0;a<=d;a++)z+=(long)F[1][a]*F[15][d-a];
        t[d]=Mod(z);
      }
      for(int a=1;a<=8;a++){
        int scale=t[a];
        for(int d=a;d<=q;d++)t[d]=Mod(t[d]-(long)scale*F[16-2*a][d-a]);
      }
      Check(t[0]==1 && t.Skip(1).Take(8).All(x=>x==0),"Faber row 16");
      new Cascade().Test(sg,0,threads,quick,47,new[]{8,8,9},
                         F.Append(t).ToArray(),112700,114443);
    }
  }
  public static void TestTriple21(int sg,int threads,bool quick){
    Check(Math.Abs(sg)==1 && Sparse.ValidPhase(),"configuration");
    for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
    fast=Avx.IsSupported && Fma.IsSupported;
    watch.Restart();
    Sparse.Cascade21(sg,threads,quick);
  }
}
