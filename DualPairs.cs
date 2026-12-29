// Simultaneous test on all conjugates. Indices in this file start at zero.
public static partial class Ninth {
    sealed partial class Sparse {
    static int Deg(int i){return i==0?31:32;}
    sealed class Family {
        public int i,j,r,s,x,y,n,E,expected,number;
        public Family(int i,int j,int x,int y,int n,int expected,int number,bool repaired=false){
            this.i=i;this.j=j;this.x=x;this.y=y;this.n=n;
            this.expected=expected;this.number=number;
            int[] p=Enumerable.Range(0,4).Except(new[]{i,j}).ToArray();
            r=p[0];s=p[1];E=50-x-y;
            if(repaired){
                // Only used on the quotient by S, after the rational lifts in REPAIRS.md.
                Check(n==5&&(i==0?(x==10&&y==8||x==8&&y==10):(x==9&&y==8||x==7&&y==10)),"Repair family");
            }else Check(Deg(r)-2*x>=6+2*(n-1)&&Deg(s)-2*y>=6+2*(n-1),"Selector degree");
        }
        public int Key(int a,int b,int dx=0,int dy=0){
            int[] t=new int[4];
            t[i]=a;t[j]=b;t[r]=x+dx;t[s]=y+dy;
            Check(t.Sum()==50&&t.All(z=>z>=0&&z<=21),"Final position");
            return t[0]*576+t[1]*24+t[2];
        }
        public void Register(SortedSet<int> keys){
            for(int a=E-n-Deg(j)/2;a<=Deg(i)/2+n;a++)keys.Add(Key(a,E-a));
            for(int a=E-n-Deg(j)/2;a<=Deg(i)/2;a++){
                keys.Add(Key(a,E-n-a,n,0));keys.Add(Key(a,E-n-a,0,n));
            }
        }
    }
    static Family[] Families(bool extended=false){
        var v=new List<Family>();
        for(int j=1;j<=3;j++)v.Add(new Family(0,j,10,10,4,175,344));
        if(extended){
            for(int j=1;j<=3;j++){
                v.Add(new Family(0,j,9,10,4,147,199));
                v.Add(new Family(0,j,10,9,4,147,199));
            }
            for(int i=1;i<3;i++)for(int j=i+1;j<=3;j++){
                v.Add(new Family(i,j,9,10,4,168,276));
                v.Add(new Family(i,j,8,10,4,140,151));
                v.Add(new Family(i,j,9,9,4,140,151));
            }
        }
        for(int j=1;j<=3;j++)v.Add(new Family(0,j,9,9,5,189,199));
        v.Add(new Family(2,3,8,9,5,150,151));
        return v.ToArray();
    }
    // C[h,e,q] = coefficient of t^q in (Y/X)^e for a chosen branch.
    // Recover B with constant 1 by the original equation for F.
    static int[,,] Branches(int root,int n){
        var C=new int[7,7,n+1];
        int[] f={1,-14,49,-36};
        for(int h=0;h<7;h++){
            int alpha=Mod((long)root*Pow(Omega,h)),A=Pow(Inv(alpha),2);
            int[] b=new int[n+1];b[0]=1;
            var pow=new int[8,n+1];pow[0,0]=1;
            for(int m=0;m<=n;m++){
                for(int e=1;e<=7;e++)for(int k=0;k<=m;k++){
                    long v=0;
                    for(int t=0;t<=k;t++)v+=(long)b[t]*pow[e-1,k-t];
                    pow[e,k]=Mod(v);
                }
                if(m==0)continue;
                long error=m<=3?-f[m]:0;
                for(int t=0;t<=Math.Min(3,m);t++)error+=(long)f[t]*Pow(A,t)*pow[7-2*t,m-t];
                b[m]=Mod(-(long)Mod(error)*Inv(7));
                for(int e=1;e<=7;e++)pow[e,m]=Mod(pow[e,m]+(long)e*b[m]);
            }
            for(int e=0;e<7;e++)for(int q=0;q<=n;q++)
                C[h,e,q]=Mod((long)Pow(alpha,e)*pow[e,q]);
        }
        return C;
    }
    // Return the coefficient of degree n of the selector at every root.
    static int[,] Errors(int[,,] C,int n){
        var err=new int[7,7];
        for(int target=0;target<7;target++){
            var a=new int[7,n+1];
            for(int q=0;q<n;q++){
                int[] coeff=new int[7];
                for(int e=0;e<7;e++){
                    long sum=0;
                    for(int h=0;h<7;h++)sum+=(long)((q==0&&h==target?1:0)-a[h,q])*Inv(C[h,e,0]);
                    coeff[e]=Mod((long)Mod(sum)*Inv(7));
                }
                for(int h=0;h<7;h++){
                    for(int l=q;l<=n;l++)for(int e=0;e<7;e++)
                        a[h,l]=Mod(a[h,l]+(long)coeff[e]*C[h,e,l-q]);
                    Check(a[h,q]==(q==0&&h==target?1:0),"Selector");
                }
            }
            for(int h=0;h<7;h++)err[target,h]=a[h,n];
        }
        return err;
    }
    void Pairs(Family[] families,double[][][] U,int[] roots,double[][] gain){
        var phases=new int[D][];
        for(int h=0;h<D;h++){
            var d=Digits(h);
            phases[h]=new[]{d[0],d[1],d[2],(d[0]+d[1]+sign*d[2]+7)%7};
        }
        int last=Mod((long)roots[0]*roots[1]*(sign==1?roots[2]:Inv(roots[2])));
        var C=roots.Append(last).Select(z=>Branches(z,5)).ToArray();
        var samples=new List<double[][]>();
        foreach(var f in families){
            int i=f.i,j=f.j,n=f.n,E=f.E,lo=E-n;
            var rx=Errors(C[f.r],n);var ry=Errors(C[f.s],n);
            int min=lo-Deg(j)/2,width=Deg(i)/2+n-min+1;
            int prefix=7*n*width;
            var contributions=new double[49][][];
            Parallel.For(0,49,opt,group=>{
                int x=group/7,y=group%7;
                var match=Enumerable.Range(0,D).Where(h=>phases[h][f.r]==x&&phases[h][f.s]==y).ToArray();
                var sx=Enumerable.Range(0,D).Where(h=>phases[h][f.s]==y).ToArray();
                var sy=Enumerable.Range(0,D).Where(h=>phases[h][f.r]==x).ToArray();
                Check(match.Length==7&&sx.Length==49&&sy.Length==49,"Compatible roots");
                var rows=new double[prefix][];
                var extra=contributions[group]=new double[Defect][];
                int inputs=0;
                for(int l=E;l>=lo;l--)for(int a=min;a<=Deg(i)/2;a++){
                    int b=l-a;
                    for(int e=0;e<=Math.Min(6,Deg(i)-2*a);e++)for(int t=0;t<=Math.Min(6,Deg(j)-2*b);t++){
                        inputs++;
                        var v=new double[prefix+Defect];
                        void Project(int key,int h,int coef){
                            var u=U[key][h];
                            for(int k=0;k<Defect;k++)v[prefix+k]+=coef*u[k];
                        }
                        for(int du=0;du<=E-l;du++)for(int dv=0;dv<=E-l-du;dv++){
                            int m=l+du+dv;
                            for(int z=0;z<7;z++){
                                int h=match[z];var ph=phases[h];
                                int c=Mod((long)C[i][ph[i],e,du]*C[j][ph[j],t,dv]);
                                if(m<E)v[((m-lo)*width+a+du-min)*7+z]=c;
                                else Project(f.Key(a+du,b+dv),h,c);
                            }
                        }
                        // Either selector can contribute its last coefficient
                        // at ANY root if the other selector is at its target.
                        if(l==lo){
                            foreach(int h in sx){
                                var ph=phases[h];
                                Project(f.Key(a,b,n,0),h,Mod((long)C[i][ph[i],e,0]*C[j][ph[j],t,0]*rx[x,ph[f.r]]));
                            }
                            foreach(int h in sy){
                                var ph=phases[h];
                                Project(f.Key(a,b,0,n),h,Mod((long)C[i][ph[i],e,0]*C[j][ph[j],t,0]*ry[y,ph[f.s]]));
                            }
                        }
                        if(!Put(rows,v))Put(extra,v.Skip(prefix).ToArray());
                    }
                }
                Check(inputs==f.number&&RankOf(rows)==f.expected,"Pair prefix");
            });
            var local=new double[Defect][];
            foreach(var block in contributions)foreach(var row in block)if(row!=null){
                Put(local,(double[])row.Clone());Put(gain,row);
            }
            if(families.Length>1){
                int expected=n==5?(i==0?58:49):f.E==(i==0?30:31)?0:(i==0?40:54);
                Check(RankOf(local)==expected,"Individual gain");
                if(n==4&&i==0&&f.E==31)
                    Check(RankOf(gain)==new[]{0,40,54,58}[j],"Successive gain");
            }
            if(n==4&&f.y==10&&((i==0&&f.x==9)||(i>0&&f.x==8)))samples.Add(local);
            Log($"Pair {i+1},{j+1} passive {f.x},{f.y} start {50-n} local {RankOf(local)}, cumulative {RankOf(gain)}");
        }
        if(families.Length>1){
            Check(families.Length==22&&samples.Count==6,"Family list");
            var unswapped=new double[Defect][];
            for(int i=0;i<3;i++){
                foreach(var row in samples[i])if(row!=null)Put(unswapped,(double[])row.Clone());
                Check(RankOf(unswapped)==new[]{40,54,58}[i],"Four-drop certificate");
            }
            for(int i=0;i<5;i++){
                var joined=new List<int>();
                for(int j=i+1;j<6;j++){
                    var combined=new double[Defect][];
                    foreach(var row in samples[i].Concat(samples[j]))if(row!=null)Put(combined,(double[])row.Clone());
                    int expected=(i>=3||i+j==5&&j>=3)?58:54;
                    Check(RankOf(combined)==expected,"Two-family gain");
                    joined.Add(RankOf(combined));
                }
                Log($"Joins {i} with later families: {string.Join(",",joined)}");
            }
        }
    }
    }
}
