public static partial class Ninth {
  sealed partial class Sparse {
    // Normalize after completing a row. The largest sum has fewer than
    // (binom(19,6)+23177) products, each bounded by P^2.
    sealed class Slice {
      public int first;
      public int[] idx, val;
      public Slice(double[] x,int i,int lead){
        int count=0,last=i,inv=Inv(lead);
        for(int j=i+1;j<x.Length;j++)if(x[j]!=0){
          int t=Mod((long)x[j]);
          x[j]=t;
          if(t!=0){count++;last=j;}
        }
        first=i+1;
        if(last==i){val=Array.Empty<int>();return;}
        while(x[first]==0)first++;
        if(8*count<last-first+1){
          idx=new int[count];val=new int[count];
          for(int k=0,j=first;j<=last;j++)if(x[j]!=0){idx[k]=j;val[k++]=Mod((long)x[j]*inv);}
        }else{
          val=new int[last-first+1];
          for(int j=first;j<=last;j++)val[j-first]=Mod((long)x[j]*inv);
        }
      }
      public unsafe void Reduce(double[] x,double c){
        if(idx!=null){
          for(int j=0;j<idx.Length;j++)x[idx[j]]+=c*val[j];
        }else{
          int n=val.Length,k=0;
          if(fast&&n>=4){
            var t=Vector256.Create(c);
            fixed(double* a=x)fixed(int* b=val){
              double* d=a+first;
              for(;k+4<=n;k+=4)
                Avx.Store(d+k,Fma.MultiplyAdd(t,Avx.ConvertToVector256Double(Sse2.LoadVector128(b+k)),Avx.LoadVector256(d+k)));
            }
          }
          for(;k<n;k++)x[first+k]+=c*val[k];
        }
      }
    }
    static int[][] FaberTable(int n){
      int[] b=new int[n+1];b[0]=1;
      int[][] Powers(int cap){
        var f=new int[cap+1][];f[0]=new int[n+1];f[0][0]=1;
        for(int i=1;i<=cap;i++){
          f[i]=new int[n+1];
          for(int j=0;j<=n;j++){
            long v=0;
            for(int t=0;t<=j;t++)v+=(long)f[i-1][t]*b[j-t];
            f[i][j]=Mod(v);
          }
        }
        return f;
      }
      for(int j=1;j<=n;j++){
        var g=Powers(7);
        long r= -g[7][j]+14L*g[5][j-1]-(j>1?49L*g[3][j-2]:0)+(j>2?36L*g[1][j-3]:0);
        b[j]=Mod(r*Inv(7));
      }
      var F=Powers(15);
      for(int k=2;k<F.Length;k++)for(int j=1;j<=Math.Min(n,k/2);j++){
        var a=F[k][j];for(int t=j;t<=n;t++)F[k][t]=Mod(F[k][t]-(long)a*F[k-2*j][t-j]);
      }
      return F;
    }
    static int Seven(int x){return (x%7+7)%7;}
    public static void FullSlice(int[] roots,int sg,int passive,int[] start,int height=3){
      int[] I=Enumerable.Range(0,4).Where(i=>i!=passive).ToArray();
      int[] s={1,1,sg,-1};
      var sig=I.Select(i=>s[i]).ToArray();
      var cap=I.Select((i,j)=>Deg(i)-2*start[j]).ToArray();
      int top=46-start.Sum();
      int[] R=roots.Append(Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])))).ToArray();
      var F=FaberTable(top);
      var cells=new List<int[]>();
      int[,,] index=new int[top+1,top+1,top+1];
      for(int d=0;d<=top;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++){
        index[a,b,d-a-b]=49*cells.Count;
        cells.Add(new[]{a,b,d-a-b});
      }
      var terms=new List<(int d,int w,int v)>[3,8,7];
      for(int i=0;i<3;i++)for(int a=0;a<=cap[i]/2;a++)for(int e=0;e<=Math.Min(6,cap[i]-2*a);e++){
        var L=terms[i,a,e]=new List<(int,int,int)>();
        for(int j=0;j<=top;j++)for(int k=0;k<=j;k++){
          int z=Mod((long)F[e][k]*F[cap[i]-2*a-e][j-k]);
          if(z!=0){
            int w=e-2*k;
            z=Mod((long)z*Pow(R[I[i]],w<0?P-1+w:w));
            L.Add((j,w,z));
          }
        }
      }
      int prefix=cells.Count(x=>x.Sum()<top)*49;
      int width=Enumerable.Range(0,(height+1)/2).Sum(j=>2*(height-2*j));
      int N=prefix+49*width,rank=0,inputs=0;
      var tail=new int[cells.Count*49-prefix][];
      for(int t=0;t<tail.Length;t++)tail[t]=new int[49*width];
      for(int h=0;h<49;h++){
        int[] ph={h/7,h%7,Seven(-sig[2]*(sig[0]*(h/7)+sig[1]*(h%7)))};
        var r=I.Select((ii,k)=>Pow(Mod((long)R[ii]*Pow(Omega,ph[k])),P-3)).ToArray();
        for(int t=prefix/49;t<cells.Count;t++){
          var v=cells[t];
          var co=Slots(r,sig,v[0],v[1],height);
          for(int key=0;key<49;key++){
            int mul=Pow(Omega,Seven((key/7)*ph[0]+(key%7)*ph[1]));
            for(int j=0;j<width;j++)tail[49*t-prefix+key][h*width+j]=Mod((long)mul*co[j]);
          }
        }
      }
      var piv=new Slice[N];
      long storage=0,work=0;
      var row=new double[N];
      int prev=top;
      foreach(var u in cells.AsEnumerable().Reverse()){
        int a=u[0],b=u[1],c=u[2],d=a+b+c;
        if(d<prev){
          Log($"sign {sg} passive {passive+1} d{prev} inputs {inputs} rank {rank}/{N}, storage {storage/250000}MB, work {work/1000000}M");
          prev=d;
        }
        for(int e=0;e<=Math.Min(6,cap[0]-2*a);e++)for(int f=0;f<=Math.Min(6,cap[1]-2*b);f++)for(int g=0;g<=Math.Min(6,cap[2]-2*c);g++){
          inputs++;
          Array.Clear(row);
          foreach(var X in terms[0,a,e]){
            if(d+X.d>top)break;
            foreach(var Y in terms[1,b,f]){
              if(d+X.d+Y.d>top)break;
              foreach(var Z in terms[2,c,g]){
                if(d+X.d+Y.d+Z.d>top)break;
                int key=7*Seven(X.w-sig[0]*sig[2]*Z.w)+Seven(Y.w-sig[1]*sig[2]*Z.w);
                int offset=index[a+X.d,b+Y.d,c+Z.d]+key;
                int value=Mod((long)X.v*Y.v*Z.v);
                if(offset<prefix)row[offset]+=value;
                else{
                  var T=tail[offset-prefix];
                  for(int z=0;z<T.Length;z++)row[prefix+z]+=(long)value*T[z];
                }
              }
            }
          }
          for(int i=Math.Min(prefix,index[a,b,c]);i<N;i++){
            if(row[i]==0)continue;
            int v=Mod((long)row[i]);if(v==0)continue;
            if(piv[i]!=null){work+=piv[i].val.Length;piv[i].Reduce(row,P-v);}
            else{
              var w=piv[i]=new Slice(row,i,v);
              storage+=w.val.Length+(w.idx?.Length??0);rank++;break;
            }
          }
          if(rank==N)goto Finish;
        }
      }
      Finish:
      Check(prefix==(top==12?17836:22295) && rank==N,"stacked rank");
      Check(N==new[]{22687,22883,23177,19012}[height-3],"output count");
      Log($"prefix rank {piv.Take(prefix).Count(v=>v!=null)} of {prefix}");
      Log($"sign {sg} passive {passive+1} final inputs {inputs} rank {rank}/{N}, storage {storage/250000}MB, work {work/1000000}M");
    }
  }
  public static void Verify18(int sg,int passive,bool higher=false){
    Check(Math.Abs(sg)==1 && passive>=(higher?0:1) && passive<=3,"indices");
    for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
    Check(Sparse.ValidPhase(),"seventh root");
    fast=Avx.IsSupported&&Fma.IsSupported;
    watch.Restart();
    var roots=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
    Sparse.FullSlice(roots,sg,passive,passive==0?new[]{12,11,11}:new[]{11,11,11},higher?6-passive:3);
  }
}
