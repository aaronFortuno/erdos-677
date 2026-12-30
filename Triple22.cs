// Degree-47 triple with active bases (7,7,7). Adapted from Triple20.cs.
public static partial class Ninth {
  sealed partial class Sparse {
    sealed class LowFace22 {
      // The circuit uses under 2^23 slots. Each multiplier fits in 17 bits.
      [System.Runtime.InteropServices.StructLayout(System.Runtime.InteropServices.LayoutKind.Sequential, Pack=1)]
      readonly struct Edge {
        readonly uint bits;
        readonly byte high;
        public Edge(int node,int coefficient){
          Check((uint)node<8388608 && (uint)coefficient<P,"packed edge");
          bits=unchecked(((uint)node<<17)|(uint)coefficient); high=(byte)(node>>15);
        }
        public int src=>(int)(bits>>17)|((int)high<<15);
        public int mul=>(int)(bits&131071);
      }
      int skip;
      readonly List<Edge[]> gates=new();
      readonly List<int> free=new(), constraints=new();
      readonly List<(int src,int mul)> acc=new();
      long terms;
      int Var(){
        free.Add(gates.Count);
        gates.Add(null);
        return gates.Count-1;
      }
      void Plus(int node,int mul){
        Check(node>=0 && node<gates.Count && 0<=mul && mul<P,"bad edge");
        if(node!=0 && mul!=0)acc.Add((node,mul));
      }
      int Sum(int scale=1){
        if(acc.Count==0)return 0;
        var a=new Edge[acc.Count];
        for(int j=0;j<a.Length;j++)a[j]=new Edge(acc[j].src,Mod((long)acc[j].mul*scale));
        acc.Clear();
        Check(a.Length<100000,"long gate");
        if(a.Length==1 && a[0].mul==1)return a[0].src;
        terms+=a.Length;
        gates.Add(a);return gates.Count-1;
      }
      // Equations M x + b = 0. Store both the solution and the residual
      // constraints as linear combinations of earlier free parameters.
      int[] Solve(int n,int m,Action<int,double[]> build,Func<int,int> rhs){
        var piv=new Slice[n];
        int[] add=new int[n],x=new int[n];
        var v=new double[n];
        for(int r=0;r<m;r++){
          Array.Clear(v);
          build(r,v);
          Plus(rhs(r),1);
          bool done=false;
          for(int i=0;i<n;i++){
            int z=Mod((long)v[i]);if(z==0)continue;
            if(piv[i]!=null){piv[i].Reduce(v,P-z);Plus(add[i],P-z);}
            else{
              piv[i]=new Slice(v,i,z);
              add[i]=Sum(Inv(z));done=true;break;
            }
          }
          if(!done)constraints.Add(Sum());
        }
        for(int i=n-1;i>=0;i--){
          var w=piv[i];
          if(w==null){x[i]=Var();continue;}
          Plus(add[i],1);
          for(int l=0;l<w.val.Length;l++)Plus(x[w.idx==null?w.first+l:w.idx[l]],w.val[l]);
          x[i]=Sum(P-1);
        }
        return x;
      }
      int[] sig,root,active;
      int degree,origin;
      readonly List<(int d,int w,int v)>[,,] uni=new List<(int,int,int)>[3,17,7];
      int[,,,] X;
      int Key(int a,int b,int c)=>7*Seven(a-sig[0]*sig[2]*c)+Seven(b-sig[1]*sig[2]*c);
      int Cap(int i,int a)=>Deg(active[i])-2*a;
      int rows,cols;
      void Report(string label){
        Check(rows-cols==free.Count-constraints.Count,"circuit dimension");
        Log($"heap MB {GC.GetTotalMemory(false)/1000000} {label} outputs {rows}, inputs {cols}, variables {free.Count}, constraints {constraints.Count}, gates {gates.Count}, terms {terms}");
      }
      void Center(){
        int q=degree-39;
        int[,,] pos=new int[q+1,q+1,q+1];
        var cells=new List<(int a,int b,int c)>();
        for(int d=0;d<=q;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++){
          pos[a,b,d-a-b]=49*cells.Count;
          cells.Add((a,b,d-a-b));
        }
        var mon=new List<(int a,int b,int c,int e,int f,int g)>();
        foreach(var (a,b,c) in cells.AsEnumerable().Reverse())
          for(int e=0;e<=Cap(0,13+a);e++)for(int f=0;f<=Cap(1,13+b);f++)for(int g=0;g<=Cap(2,13+c);g++)
            mon.Add((a,b,c,e,f,g));
        rows=49*cells.Count;cols=mon.Count;
        var x=Solve(rows,cols,(r,v)=>{
          var (a,b,c,e,f,g)=mon[r];int n=q-a-b-c;
          foreach(var u in uni[0,13+a,e]){
            if(u.d>n)break;
            foreach(var y in uni[1,13+b,f]){
              if(u.d+y.d>n)break;
              foreach(var z in uni[2,13+c,g]){
                if(u.d+y.d+z.d>n)break;
                v[pos[a+u.d,b+y.d,c+z.d]+Key(u.w,y.w,z.w)]+=Mod((long)u.v*y.v*z.v);
              }
            }
          }
        },r=>0);
        int shift=13-origin;
        foreach(var (a,b,c) in cells)for(int t=0;t<49;t++)X[a+shift,b+shift,c+shift,t]=x[pos[a,b,c]+t];
        Report("center");
      }
      // Activate the slice at b[i]. The three coordinates in b are the
      // new lower bounds, so d>=1 at i is already solved.
      void Layer(int i,int[] b){
        int j=(i+1)%3,k=(i+2)%3,q=degree-b.Sum();
        int[,,] key=new int[7,7,7];
        int[] u=new int[3];
        for(int a=0;a<7;a++)for(int t=0;t<7;t++)for(int l=0;l<7;l++){
          u[i]=a;u[j]=t;u[k]=l;key[a,t,l]=Key(u[0],u[1],u[2]);
        }
        var pair=new List<(int x,int y)>();
        var pos=new int[q+1,q+1];
        // Earlier total degrees are absent in the W25 and W26 variants.
        int first=Math.Max(0,q-(26-skip));
        for(int d=first;d<=q;d++)for(int x=0;x<=d;x++){
          pos[x,d-x]=pair.Count;pair.Add((x,d-x));
        }
        // Independent pair characters with frequencies (t,l).
        var mat=new List<(int idx,int z)[]>();
        foreach(var (x,y) in pair.AsEnumerable().Reverse()){
          for(int e=0;e<=Math.Min(6,Cap(j,b[j]+x));e++)
          for(int f=0;f<=Math.Min(6,Cap(k,b[k]+y));f++){
            var w=new List<(int,int)>();
            foreach(var a in uni[j,b[j]+x,e]){
              if(x+y+a.d>q)break;
              foreach(var c in uni[k,b[k]+y,f]){
                if(x+y+a.d+c.d>q)break;
                w.Add((49*pos[x+a.d,y+c.d]+7*a.w+c.w,Mod((long)a.v*c.v)));
              }
            }
            mat.Add(w.ToArray());
          }
        }
        int n=pair.Count*7,m=mat.Count;
        rows+=7*n;cols+=7*m;
        int[,] B=new int[m,7];
        var inner=new int[49*pair.Count];
        for(int e=0;e<7;e++){
          for(int p=0;p<pair.Count;p++){
            var (x,y)=pair[p];
            u[j]=b[j]-origin+x; u[k]=b[k]-origin+y;
            for(int t=0;t<7;t++)for(int l=0;l<7;l++){
              foreach(var a in uni[i,b[i],e]){
                if(a.d==0)continue;
                if(a.d+x+y>q)break;
                u[i]=b[i]-origin+a.d;
                Plus(X[u[0],u[1],u[2],key[a.w,t,l]],a.v);
              }
              inner[49*p+7*t+l]=Sum();
            }
          }
          for(int r=0;r<m;r++){
            foreach(var a in mat[r])Plus(inner[a.idx],a.z);
            B[r,e]=Sum();
          }
        }
        var sol=new int[7][];
        int[,] ph=new int[7,7];
        for(int h=0;h<7;h++){
          int[] delta=new int[7];
          for(int e=0;e<7;e++){
            delta[e]=Mod((long)Inv(7)*Pow(Inv(Mod((long)root[i]*Pow(Omega,h))),e));
            ph[h,e]=Pow(Omega,Seven(-sig[k]*sig[i]*h*e));
          }
          sol[h]=Solve(n,m,(r,v)=>{
            foreach(var a in mat[r]){
              int l=a.idx%7,t=a.idx/7%7;
              int slot=a.idx/49*7+Seven(t-sig[k]*sig[j]*l);
              v[slot]+=(long)a.z*ph[h,l];
            }
          },r=>{
            for(int e=0;e<7;e++)Plus(B[r,e],delta[e]);
            return Sum();
          });
        }
        for(int p=0;p<pair.Count;p++){
          var (x,y)=pair[p];
          u[i]=b[i]-origin; u[j]=b[j]-origin+x; u[k]=b[k]-origin+y;
          for(int t=0;t<7;t++)for(int l=0;l<7;l++){
            for(int h=0;h<7;h++)Plus(sol[h][7*p+Seven(t-sig[k]*sig[j]*l)],ph[h,l]);
            X[u[0],u[1],u[2],key[0,t,l]]=Sum();
          }
        }
        Report(string.Join(",",b));
      }
      // Evaluate a panel of 32 basis vectors at once. All summands are
      // nonnegative integer products. Round to residues before the next gate.
      // Reuse a slot after the last consumer of a gate. Keep the parameters
      // and the output constraints live across the whole panel.
      int[] slot;
      int Pack(){
        int n=gates.Count;
        int[] last=new int[n],next=new int[n],head=new int[n];
        for(int i=1;i<n;i++)if(gates[i]!=null)
          foreach(var e in gates[i])last[e.src]=i;
        foreach(int g in constraints)last[g]=n;
        foreach(int g in free)last[g]=n;
        for(int i=1;i<n;i++){
          int j=Math.Max(i,last[i]);
          if(j<n){next[i]=head[j];head[j]=i;}
        }
        slot=new int[n];
        int used=1;
        var available=new Stack<int>();
        for(int i=1;i<n;i++){
          slot[i]=available.Count==0?used++:available.Pop();
          var w=gates[i];
          if(w!=null)for(int j=0;j<w.Length;j++)w[j]=new Edge(slot[w[j].src],w[j].mul);
          for(int j=head[i];j!=0;j=next[j])available.Push(slot[j]);
        }
        // Free-node seeds may be read before the gate at that index when
        // sharing slots, so seed them on entry to the free gate itself.
        Log($"live slots {used} of {n}");
        return used;
      }
      unsafe void Panel(int start,int[] v,int[][] outRows){
        const int W=32;
        int fidx=0;
        fixed(int* data=v){
          for(int r=1;r<gates.Count;r++){
            var gate=gates[r];
            int* dst=data+W*slot[r];
            if(gate==null){
              for(int l=0;l<W;l++)dst[l]=0;
              if(fidx>=start && fidx<start+W)dst[fidx-start]=1;
              fidx++;continue;
            }
            if(fast){
              var a=Vector256<double>.Zero;var b=a;var c=a;var d=a;
              var e=a;var f=a;var g=a;var h=a;
              foreach(var edge in gate){
                var z=Vector256.Create((double)edge.mul);
                int* p=data+W*edge.src;
                a=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+0)),a);
                b=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+4)),b);
                c=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+8)),c);
                d=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+12)),d);
                e=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+16)),e);
                f=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+20)),f);
                g=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+24)),g);
                h=Fma.MultiplyAdd(z,Avx.ConvertToVector256Double(Sse2.LoadVector128(p+28)),h);
              }
              Save4(dst+0,a);
              Save4(dst+4,b);
              Save4(dst+8,c);
              Save4(dst+12,d);
              Save4(dst+16,e);
              Save4(dst+20,f);
              Save4(dst+24,g);
              Save4(dst+28,h);
            }else{
              for(int l=0;l<W;l++){
                long sum=0;foreach(var edge in gate)sum+=(long)edge.mul*data[W*edge.src+l];
                dst[l]=Mod(sum);
              }
            }
          }
        }
        for(int i=0;i<outRows.Length;i++)for(int t=0;t<W && start+t<free.Count;t++)
          outRows[i][start+t]=v[W*slot[constraints[i]]+t];
        Check(fidx==free.Count,"free gates");
      }
      static unsafe void Save4(int* p,Vector256<double> z){
        for(int i=0;i<4;i++)p[i]=Mod((long)z.GetElement(i));
      }
      public void Test(int sg,int passive,int threads,bool quick,int drop){
        skip=drop;
        int top=47;
        int[] lowerLimit={7,7,7};
        int[][] F=Faber22(26-skip);
        int expectedRows=179046-new[]{0,49,196}[skip];
        int expectedCols=181656-new[]{0,343,1372}[skip];
        degree=top;origin=lowerLimit.Min();
        int maxShift=top-lowerLimit.Sum()-skip;
        int side=top-3*origin+1;
        X=new int[side,side,side,49];
        gates.Add(Array.Empty<Edge>());
        var r=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var I=active=Enumerable.Range(0,4).Where(i=>i!=passive).ToArray();
        int[] s={1,1,sg,-1};
        sig=I.Select(i=>s[i]).ToArray();
        int[] R=r.Append(Mod((long)r[0]*r[1]*(sg==1?r[2]:Inv(r[2])))).ToArray();
        root=I.Select(i=>R[i]).ToArray();
        for(int i=0;i<3;i++)for(int a=lowerLimit[i];a<=16;a++)for(int e=0;e<=Math.Min(6,Cap(i,a));e++){
          var w=uni[i,a,e]=new List<(int,int,int)>();
          for(int d=0;d<=maxShift;d++)for(int l=0;l<=d;l++){
            int t=e-2*l,z=Mod((long)F[e][l]*F[Cap(i,a)-e][d-l]);
            if(z!=0)w.Add((d,Seven(t),Mod((long)z*Pow(root[i],t<0?P-1+t:t))));
          }
        }
        Log($"sign {sg}, passive {passive+1}");
        Center();
        int[] lower={13,13,13};
        for(int a=12;a>=origin;a--)foreach(int i in new[]{0,2,1}){
          if(a<lowerLimit[i])continue;
          lower[i]=a;Layer(i,lower);
        }
        Check(rows==expectedRows && cols==expectedCols,"triple dimensions");
        GC.Collect();
        int slots=Pack();
        var test=new int[constraints.Count][];
        for(int i=0;i<test.Length;i++)test[i]=new int[free.Count];
        int total=(free.Count+31)/32;
        int workers=Math.Min(threads,total);
        int completed=0;
        Parallel.For(0,workers,new ParallelOptions{MaxDegreeOfParallelism=workers},j=>{
          int[] scratch=new int[checked(32*slots)];
          for(int n=j;n<(quick?workers:total);n+=workers){
            Panel(32*n,scratch,test);
            int cur=System.Threading.Interlocked.Increment(ref completed);
            if(cur%32==0 || cur==workers || cur==total)Log($"panel {cur}/{total} heap MB {GC.GetTotalMemory(false)/1000000}");
          }
        });
        if(quick)return;
        gates.Clear();gates.TrimExcess();slot=null;X=null;
        GC.Collect();
        int rank=BatchRank(test,free.Count,threads);
        Log($"sign {sg} passive {passive+1}, start {24+skip}, residual rank {rank}/{free.Count}, joint rank {rows-free.Count+rank}/{rows}");
        Check(rank==free.Count,"triple rank");
      }
      static int[][] Faber22(int q){
        var F=FaberTable(q).ToList();
        for(int k=16;k<=18;k++){
          var t=new int[q+1];
          for(int d=0;d<=q;d++){
            long z=0;
            for(int j=0;j<=d;j++)z+=(long)F[1][j]*F[k-1][d-j];
            t[d]=Mod(z);
          }
          for(int a=1;a<=k/2;a++){
            int scale=t[a];
            for(int d=a;d<=q;d++)t[d]=Mod(t[d]-(long)scale*F[k-2*a][d-a]);
          }
          Check(t[0]==1 && t.Skip(1).Take(k/2).All(x=>x==0),"Faber leading terms");
          F.Add(t);
        }
        return F.ToArray();
      }
      // Reduce a panel by the first count contiguous normalized pivots.
      // Keep coefficients in columns lo..hi-1 until the trailing update.
      static void Reduce(double[][] A,double[][] basis,int start,int stop,int count,int width){
        for(int lo=0;lo<count;lo+=48){
          int hi=Math.Min(count,lo+48);
          for(int r=start;r<stop;r++){
            var row=A[r];
            for(int k=lo;k<hi;k++){
              int z=Mod((long)row[k]);z=(z==0?0:P-z);
              row[k]=z;
              if(z!=0)Add(row,basis[k],z,k+1,hi);
            }
          }
          for(int d=hi;d<width;d+=384){
            int d1=Math.Min(d+384,width);
            for(int r=start;r<stop;r+=4){
              var a=A[r];var b=A[r+1];var c=A[r+2];var f=A[r+3];
              int j=d;
              if(fast)for(;j+8<=d1;j+=8){
                var a0=Vector256.LoadUnsafe(ref a[j]);var a1=Vector256.LoadUnsafe(ref a[j+4]);
                var b0=Vector256.LoadUnsafe(ref b[j]);var b1=Vector256.LoadUnsafe(ref b[j+4]);
                var c0=Vector256.LoadUnsafe(ref c[j]);var c1=Vector256.LoadUnsafe(ref c[j+4]);
                var f0=Vector256.LoadUnsafe(ref f[j]);var f1=Vector256.LoadUnsafe(ref f[j+4]);
                for(int k=lo;k<hi;k++){
                  var pivot=basis[k];
                  var v=Vector256.LoadUnsafe(ref pivot[j]);var w=Vector256.LoadUnsafe(ref pivot[j+4]);
                  var h=Vector256.Create(a[k]);a0=Fma.MultiplyAdd(v,h,a0);a1=Fma.MultiplyAdd(w,h,a1);
                  h=Vector256.Create(b[k]);b0=Fma.MultiplyAdd(v,h,b0);b1=Fma.MultiplyAdd(w,h,b1);
                  h=Vector256.Create(c[k]);c0=Fma.MultiplyAdd(v,h,c0);c1=Fma.MultiplyAdd(w,h,c1);
                  h=Vector256.Create(f[k]);f0=Fma.MultiplyAdd(v,h,f0);f1=Fma.MultiplyAdd(w,h,f1);
                }
                a0.StoreUnsafe(ref a[j]);a1.StoreUnsafe(ref a[j+4]);
                b0.StoreUnsafe(ref b[j]);b1.StoreUnsafe(ref b[j+4]);
                c0.StoreUnsafe(ref c[j]);c1.StoreUnsafe(ref c[j+4]);
                f0.StoreUnsafe(ref f[j]);f1.StoreUnsafe(ref f[j+4]);
              }
              for(int k=lo;j<d1 && k<hi;k++){
                var pivot=basis[k];
                for(int z=j;z<d1;z++){
                  double v=pivot[z];
                  a[z]+=v*a[k];b[z]+=v*b[k];c[z]+=v*c[k];f[z]+=v*f[k];
                }
              }
            }
          }
          for(int r=start;r<stop;r++)Array.Clear(A[r],lo,hi-lo);
        }
      }
      static int BatchRank(int[][] matrix,int width,int workers,bool sample=false){
        var pivots=new double[width][];
        int rank=0,front=0,batch=workers*32;
        var options=new ParallelOptions{MaxDegreeOfParallelism=workers};
        for(int offset=0;offset<matrix.Length && rank<width;offset+=batch){
          var panel=new double[batch][];
          int n=Math.Min(batch,matrix.Length-offset);
          for(int i=0;i<batch;i++){
            var v=panel[i]=new double[width];
            if(i<n){
              var z=matrix[offset+i];
              for(int j=0;j<width;j++)v[j]=z[j];
              matrix[offset+i]=null;
            }
          }
          while(front<width && pivots[front]!=null)front++;
          Parallel.For(0,workers,options,t=>Reduce(panel,pivots,t*32,t*32+32,front,width));
          for(int i=0;i<n;i++)if(Put(pivots,panel[i]))rank++;
          if(!sample && offset%(8*batch)==0)Log($"residual {offset+n} rows, rank {rank}, front {front}, heap MB {GC.GetTotalMemory(false)/1000000}");
        }
        return rank;
      }
      public static void CheckBatch(int workers){
        var rng=new Random(22047);
        foreach(int width in new[]{311,512}){
          int n=width+30;
          var test=new int[n][];
          var check=new double[width][];
          int rank=0;
          for(int r=0;r<n;r++){
            int[] w=test[r]=new int[width];
            for(int j=0;j<width;j++)w[j]=(width==311 && (j==120||j==125))?0:rng.Next(P);
            if(r>0 && r%29==0)test[r]=w=(int[])test[r-1].Clone();
            if(Put(check,Array.ConvertAll(w,z=>(double)z)))rank++;
          }
          Check(BatchRank(test,width,workers,true)==rank,"batch test");
        }
      }
    }
    public static void NewTriple22(int sg,int j,int threads,int start,bool quick){
      LowFace22.CheckBatch(threads);
      new LowFace22().Test(sg,j,threads,quick,start-24);
    }
  }
  public static void TestTriple22(int sg,int j,int threads,int start,bool quick){
    Check(Math.Abs(sg)==1 && j>=2 && j<=4 && Sparse.ValidPhase() &&
          start>=24 && start<=26 && threads>=1 && threads<=3,"configuration");
    for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
    fast=Avx.IsSupported && Fma.IsSupported;
    watch.Restart();
    Sparse.NewTriple22(sg,j-1,threads,start,quick);
  }
}
