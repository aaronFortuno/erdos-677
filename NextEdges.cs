// Testing individual boundary data for four prospective starts.
// The tests in this file alone do not compute any full order-k projection.
public static partial class Ninth {
  sealed partial class Sparse {
    public static void Edge(int[] roots,int sg,int k,int i,int j,int x,int y,int expectedInputs,int prefix){
      int a=68-2*k+k%2,n=50-a,E=k+20+(1-k%2),p0=(3*E-50)/2;
      int low=E-n,depth=1+k%2;
      int[] s={1,1,sg,-1};
      var R=roots.Append(Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])))).ToArray();
      var A=Branches(R[i],n);var B=Branches(R[j],n);
      int[] off=new int[E+1];
      for(int l=low;l<E;l++)off[l+1]=off[l]+7*(l-x-y+1);
      Check(off[E]==prefix,"edge prefix");
      int[] other=new int[7],rho=new int[7];int height=prefix+7*depth;
      var rows=new double[height][];
      int inputs=0,rank=0;
      for(int h=0;h<7;h++){
        other[h]=(7-s[i]*s[j]*h)%7;
        int g(int z,int t)=>Mod(s[z]*(Pow(Mod((long)R[z]*Pow(Omega,t)),P-3)-1L));
        rho[h]=Mod(-(long)g(i,h)*Inv(g(j,other[h])));
        Check(rho[h]!=0,"nonzero tangent");
      }
      for(int l=E;l>=low;l--)for(int u=x;u<=l-y;u++){
        int v=l-u;
        for(int e=0;e<=Math.Min(6,Deg(i)-2*u);e++)
        for(int f=0;f<=Math.Min(6,Deg(j)-2*v);f++){
          var w=new double[height];inputs++;
          for(int r=0;r<=E-l;r++)for(int t=0;t<=E-l-r;t++)for(int h=0;h<7;h++){
            int z=Mod((long)A[h,e,r]*B[other[h],f,t]);
            if(l+r+t<E)w[off[l+r+t]+7*(u+r-x)+h]=z;
            else{
              int b=p0-u-r;Check(b>=0,"power");
              w[prefix+h]+=(long)z*Pow(rho[h],b);
              if(depth>1&&b>0)w[prefix+7+h]+=(long)z*Mod((long)b*Pow(rho[h],b-1));
            }
          }
          if(Put(rows,w))rank++;
        }
      }
      Log($"sign {sg}, order {k}, pair {i+1}{j+1}, inputs {inputs}, joint {rank}/{height}");
      Check(inputs==expectedInputs && rank==height,"edge data");
    }
    public static void EdgeList(int[] roots,int sg,int threads){
      var pairs=new[]{(1,2),(1,3),(2,3),(0,1),(0,2),(0,3)};
      Parallel.ForEach(pairs,new ParallelOptions{MaxDegreeOfParallelism=threads},p=>{
        var (i,j)=p;
        if(i>0){
          Edge(roots,sg,22,i,j,7,7,3070,3003);
          Active(roots,sg,new[]{i,j},28,2,3024,null,new[]{18,18});
          Edge(roots,sg,24,i,j,6,6,3931,3885);
        }else{
          Edge(roots,sg,23,i,j,6,7,3244,3213);
          Edge(roots,sg,25,i,j,5,5,4406,4340);
        }
      });
    }
  }
  public static void CheckEdges(int s,int threads){
    fast=Avx.IsSupported&&Fma.IsSupported;
    watch.Restart();
    Check((s==1||s==-1)&&Sparse.ValidPhase(),"configuration");
    for(int i=2;i*i<=P;i++)Check(P%i!=0,"prime");
    int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
    Sparse.EdgeList(roots,s,threads);
  }
}
