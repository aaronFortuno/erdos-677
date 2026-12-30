public static partial class Ninth {
  sealed partial class Sparse {
    // Reuse Slice and FaberTable from Faces18.cs.
    public static void Apex(int[] roots,int sg,bool shortTest){
      int passive=0;
      int[] start={11,11,11};
      int[] I=Enumerable.Range(0,4).Where(i=>i!=passive).ToArray();
      int[] s={1,1,sg,-1};
      var sig=I.Select(i=>s[i]).ToArray();
      var cap=I.Select((i,j)=>Deg(i)-2*start[j]).ToArray();
      int top=46-start.Sum();
      int[] R=roots.Append(Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])))).ToArray();
      var F=FaberTable(14);
      var cells=new List<int[]>();
      int[,,] index=new int[top+1,top+1,top+1];
      for(int d=0;d<=top;d++)for(int a=0;a<=d;a++)for(int b=0;b<=d-a;b++){
        index[a,b,d-a-b]=49*cells.Count;
        cells.Add(new[]{a,b,d-a-b});
      }
      var terms=new List<(int d,int w,int v)>[3,8,7];
      for(int i=0;i<3;i++)for(int a=0;a<=cap[i]/2;a++)for(int e=0;e<=Math.Min(6,cap[i]-2*a);e++){
        var L=terms[i,a,e]=new List<(int,int,int)>();
        for(int j=0;j<=14;j++)for(int k=0;k<=j;k++){
          int z=Mod((long)F[e][k]*F[cap[i]-2*a-e][j-k]);
          if(z!=0){
            int w=e-2*k;
            z=Mod((long)z*Pow(R[I[i]],w<0?P-1+w:w));
            L.Add((j,w,z));
          }
        }
      }
      int prefix=cells.Count(x=>x.Sum()<top)*49;
      int N=cells.Count*49;
      int rank=0,inputs=0;
      var piv=new Slice[N];
      long storage=0,work=0;
      var row=new double[N];
      int prev=top;
      if(!shortTest)foreach(var u in cells.AsEnumerable().Reverse()){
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
                row[offset]+=value;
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
      Check(N==27440 && prefix==22295,"apex dimensions");
      if(!shortTest){
        Log($"central before additions {rank} of {N}");
        Check(inputs==26990 && rank>=26987 && piv.Take(prefix).All(x=>x!=null),"central check");
      }
      int Key(int a,int b,int c){return 7*Seven(a-sig[0]*sig[2]*c)+Seven(b-sig[1]*sig[2]*c);}
      // Extra inputs with one active exponent equal to 10.
      // First eliminate their components at that exponent, keeping
      // the induced rows on the central block, where all three are >=11.
      void Enlarge(int i){
        int j=(i+1)%3,k=(i+2)%3;
        var pairs=new List<int[]>();
        int[,] pos=new int[15,15];
        for(int d=0;d<=14;d++)for(int x=0;x<=d;x++){
          pos[x,d-x]=pairs.Count;
          pairs.Add(new[]{x,d-x});
        }
        // Each univariate active coefficient still uses its own phase.
        // Store the pair at independent phases as Fourier coefficients.
        var mat=new List<int[]>();
        foreach(var u in pairs.AsEnumerable().Reverse()){
          for(int e=0;e<=Math.Min(6,10-2*u[0]);e++)
          for(int f=0;f<=Math.Min(6,10-2*u[1]);f++){
            var w=new int[49*pairs.Count];mat.Add(w);
            foreach(var X in terms[j,u[0],e])
            foreach(var Y in terms[k,u[1],f]){
              int x=u[0]+X.d,y=u[1]+Y.d;
              if(x+y>14)continue;
              int l=49*pos[x,y]+7*Seven(X.w)+Seven(Y.w);
              w[l]=Mod(w[l]+(long)X.v*Y.v);
            }
          }
        }
        Check(mat.Count==900&&pairs.Count==120,"pair dimensions");
        var rot=new int[7,49];
        for(int e=0;e<7;e++)for(int l=0;l<49;l++){
          var w=new int[3];w[i]=e;w[j]=l/7;w[k]=l%7;
          rot[e,l]=Key(w[0],w[1],w[2]);
        }
        for(int h=0;h<7;h++){
          // Fourier expansion of the normalized one-variable combination
          // interpolating a delta at frozen phase h.
          int rr=R[I[i]];
          int[,] lift=new int[15,7];
          for(int e=0;e<=6;e++){
            int mul=Mod((long)Inv(7)*Pow(Inv(Mod((long)rr*Pow(Omega,h))),e));
            for(int d=0;d<=14;d++)for(int t=0;t<=d;t++){
              int z=Mod((long)F[e][t]*F[12-e][d-t]);
              int ex=e-2*t, a=Seven(ex);
              z=Mod((long)z*Pow(rr,ex<0?P-1+ex:ex));
              lift[d,a]=Mod(lift[d,a]+(long)mul*z);
            }
          }
          for(int H=0;H<7;H++){
            long val=0;
            for(int e=0;e<=6;e++)val+=(long)lift[0,e]*Pow(Omega,H*e);
            Check(Mod(val)==(h==H?1:0),"phase interpolation");
          }
          int m=7*pairs.Count;
          var solve=new Slice[m];
          int free=0;
          var v=new double[m+mat.Count];
          long[] data=new long[49*pairs.Count];
          int[] col=new int[49],scalar=new int[49];
          for(int t=0;t<49;t++){
            col[t]=Seven(t/7-sig[k]*sig[j]*(t%7));
            scalar[t]=Pow(Omega,Seven(-sig[k]*sig[i]*h*(t%7)));
          }
          for(int r=0;r<mat.Count;r++){
            Array.Clear(v);
            for(int a=0;a<pairs.Count;a++)for(int t=0;t<49;t++)
              v[7*a+col[t]]+=(long)mat[r][49*a+t]*scalar[t];
            v[m+r]=1;
            bool independent=false;
            for(int a=0;a<m;a++){
              int z=Mod((long)v[a]);if(z==0)continue;
              if(solve[a]!=null)solve[a].Reduce(v,P-z);
              else{solve[a]=new Slice(v,a,z);independent=true;break;}
            }
            if(independent)continue;
            free++;
            if(shortTest||rank==N)continue;
            Array.Clear(data);
            for(int y=0;y<=r;y++){
              int z=Mod((long)v[m+y]);if(z==0)continue;
              var w=mat[y];
              for(int l=0;l<data.Length;l++)data[l]+=(long)z*w[l];
            }
            for(int l=0;l<data.Length;l++)data[l]=Mod(data[l]);
            var control=new long[m];
            for(int l=0;l<pairs.Count;l++)for(int t=0;t<49;t++)
              control[7*l+col[t]]+=data[49*l+t]*scalar[t];
            Check(control.All(u=>Mod(u)==0),"nonzero boundary");
            Array.Clear(row);
            for(int l=0;l<cells.Count;l++){
              var u=cells[l];
              int d=1+u[i],startPair=49*pos[u[j],u[k]];
              for(int e=0;e<7;e++){
                int z=lift[d,e];if(z==0)continue;
                for(int t=0;t<49;t++)
                  row[49*l+rot[e,t]]+=z*data[startPair+t];
              }
            }
            for(int a=0;a<N;a++){
              int z=Mod((long)row[a]);if(z==0)continue;
              if(piv[a]!=null){work+=piv[a].val.Length;piv[a].Reduce(row,P-z);}
              else{piv[a]=new Slice(row,a,z);rank++;break;}
            }
          }
          Log($"axis {i} phase {h} dependencies {free}, rank {rank}/{N}, work {work/1000000}M");
          Check(solve.All(x=>x!=null)&&free==60,"pair kernel dimension");
        }
      }
      for(int i=0;i<3&&rank<N;i++)Enlarge(i);

      if(shortTest)return;
      Log($"prefix rank {piv.Take(prefix).Count(v=>v!=null)} of {prefix}");
      Log($"sign {sg} passive {passive+1} final inputs {inputs} rank {rank}/{N}, storage {storage/250000}MB, work {work/1000000}M");
      Check(rank==N,"apex rank");
    }
    public static void Shells(int[] roots,int sg,int j,int N){
      int[] I=Enumerable.Range(0,4).Where(x=>x!=j).OrderBy(x=>x==0?4:x).ToArray();
      void TestPair(int i,int k,int a,int b,int fixedIndex){
        int q=46-a-b-fixedIndex,skip=Math.Max(0,q-N);
        if(N<19&&q<=N)return;
        Active(roots,sg,new[]{i,k},q,skip,7*((q+1)*(q+2)-skip*(skip+1))/2,null,new[]{Deg(i)-2*a,Deg(k)-2*b});
      }
      if(N==19)for(int a=1;a<4;a++){
        Active(roots,sg,new[]{a},21,2,20,null,new[]{14});
        Active(roots,sg,new[]{a},21,3,19,null,new[]{14});
        for(int b=a+1;b<4;b++){
          TestPair(a,b,9,9,7);
          TestPair(a,b,9,9,8);
          Active(roots,sg,new[]{a,b},20,2,1596,null,new[]{14,14});
          Active(roots,sg,new[]{a,b},20,3,1575,null,new[]{14,14});
        }
      }
      for(int l=9;l<=10;l++){
        TestPair(I[1],I[2],l,l,l);
        TestPair(I[0],I[2],l+1,l,l);
        TestPair(I[0],I[1],l+1,l+1,l);
      }
    }

  }
  public static void VerifyApex(int sg,bool shortTest){
    Check(Math.Abs(sg)==1,"sign");
    for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
    Check(Sparse.ValidPhase(),"seventh root");
    fast=Avx.IsSupported&&Fma.IsSupported;
    watch.Restart();
    var roots=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
    for(int n=17;n<=19;n++)Sparse.Shells(roots,sg,0,n);
    Sparse.Apex(roots,sg,shortTest);
  }
}
