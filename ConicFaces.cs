public static partial class Ninth {
    sealed partial class Sparse {
        // Use the chart (x,y,1) of the three active indices in increasing order.
        // On L=0 write x=A+By and let q be the resulting quadratic.
        static int[] Slots(int[] r,int[] sig,int a,int b,int height=3){
            var L=r.Select((v,i)=>Mod((long)sig[i]*(v-1))).ToArray();
            var Q=r.Select((v,i)=>Mod((long)sig[i]*(Mod((long)v*v)-1))).ToArray();
            Check(L.All(v=>v!=0),"nonzero coefficients");
            int A=Mod(-(long)L[2]*Inv(L[0])), B=Mod(-(long)L[1]*Inv(L[0]));
            int[] q={Mod((long)Q[0]*A*A+Q[2]),Mod(2L*Q[0]*A*B),Mod((long)Q[0]*B*B+Q[1])};
            Check(q[2]!=0 && q[0]!=0 && Mod((long)q[1]*q[1]-4L*q[0]*q[2])!=0,"conic");
            int[] Times(int[] x,int[] y){
                int[] z=new int[x.Length+y.Length-1];
                for(int i=0;i<x.Length;i++)for(int j=0;j<y.Length;j++)
                    z[i+j]=Mod(z[i+j]+(long)x[i]*y[j]);
                return z;
            }
            int[] Rem(int[] v,int[] w){
                int d=w.Length-1;
                for(int i=v.Length-1;i>=d;i--){
                    int f=Mod((long)v[i]*Inv(w[d]));
                    for(int j=0;j<=d;j++)v[i-d+j]=Mod(v[i-d+j]-(long)f*w[j]);
                }
                Array.Resize(ref v,d);
                return v;
            }
            // Coefficients of X^j in (A+By+X)^a y^b modulo q^(height-2j).
            var values=new List<int>();
            int choose=1;
            for(int j=0;2*j<height;j++){
                int[] z=new int[b+1];z[b]=choose;
                for(int i=j;i<a;i++)z=Times(z,new[]{A,B});
                int[] divisor={1};
                for(int i=2*j;i<height;i++)divisor=Times(divisor,q);
                values.AddRange(Rem(z,divisor));
                choose=choose*(a-j)/(j+1);
            }
            return values.ToArray();
        }
        static void Conic(int[] roots,int sg,int[] active,int[] cap,int top){
            int[] R=roots.Append(Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])))).ToArray();
            // Indices in the code start at zero. Use all active excesses 0 to top.
            const int skip=0;
            int count=active.Length;
            Check(count==3 && cap.Length==3,"active triple");
            var C=active.Select(i=>Branches(R[i],top)).ToArray();
            var phases=new List<int[]>();
            for(int t=0;t<343;t++){
                var d=Digits(t);
                int[] ph={d[0],d[1],d[2],(d[0]+d[1]+sg*d[2]+7)%7};
                if(Enumerable.Range(0,4).All(i=>active.Contains(i)||ph[i]==0))phases.Add(active.Select(i=>ph[i]).ToArray());
            }
            int m=phases.Count;
            Check(m==(count==3?49:count==2?7:1),"phases");
            var list=new List<int[]>();
            for(int l=skip;l<=top;l++)for(int a=0;a<=l;a++)for(int b=0;b<=l-a;b++){
                list.Add(new[]{a,b,l-a-b});
            }
            int cells=list.Count(x=>x.Sum()<top),n=m*(cells+8),inputs=0,rank=0;
            var rows=new double[n][];
            int[] signs={1,1,sg,-1};
            var T=new int[m][][];
            for(int j=0;j<m;j++){
                var r=active.Select((i,k)=>Pow(Mod((long)R[i]*Pow(Omega,phases[j][k])),P-3)).ToArray();
                var sig=active.Select(i=>signs[i]).ToArray();
                T[j]=list.Skip(cells).Select(a=>Slots(r,sig,a[0],a[1])).ToArray();
            }
            foreach(var u in list.AsEnumerable().Reverse()){
                var e=new int[count];
                void AddInput(int h){
                    if(h<count){
                        int limit=Math.Min(6,cap[h]-2*u[h]);
                        for(e[h]=0;e[h]<=limit;e[h]++)AddInput(h+1);
                        return;
                    }
                    inputs++;
                    var v=new double[n];
                    for(int t=0;t<list.Count;t++){
                        var a=list[t];
                        bool ok=true;
                        for(int k=0;k<count;k++)if(a[k]<u[k])ok=false;
                        if(!ok)continue;
                        for(int j=0;j<m;j++){
                            long z=1;
                            for(int k=0;k<count;k++)z*=C[k][phases[j][k],e[k],a[k]-u[k]];
                            if(t<cells)v[t*m+j]=Mod(z);
                            else for(int w=0;w<8;w++)v[cells*m+8*j+w]+=(long)Mod(z)*T[j][t-cells][w];
                        }
                    }
                    Normalize(v);
                    if(Put(rows,v))rank++;
                }
                AddInput(0);
            }
            Check(rank==n && inputs==4846 && n==4508,"eight-slot certificate");
            Log($"prefix={rows.Take(m*cells).Count(v=>v!=null)}/{m*cells}");
            Log($"sg={sg} active={string.Join(",",active)} q={top} skip={skip} inputs={inputs} rank={rank}/{n} missing={n-rank}");
        }
        public static void Check17(int sg,int[] roots,int i){
            var I=Enumerable.Range(0,4).Where(j=>j!=i).ToArray();
            Conic(roots,sg,I,new[]{7,6,6},7);
        }
    }
    public static void Probe17(int sg,int i){
        Check(Math.Abs(sg)==1 && i>=1 && i<=3,"indices");
        for(int d=2;d*d<=P;d++)Check(P%d!=0,"prime");
        Check(Sparse.ValidPhase(),"seventh root");
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        var roots=sg==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        Sparse.Check17(sg,roots,i);
    }
}
