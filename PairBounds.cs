// Simultaneous two-variable prefix tests, including earlier starts.
// Uses the same original power series as DualPairs.cs, now to order 17.
public static partial class Ninth {
    sealed partial class Sparse {
    // Compare the full pair computation at h=0 with pair-lift.mjs.
    public void Control(int[] roots,int sg){
        sign=sg;
        var U=new double[Span/D][][];
        foreach(var f in Families()){
            var keys=new SortedSet<int>();
            f.Register(keys);
            foreach(int l in keys){
                U[l]=Enumerable.Range(0,D).Select(i=>Zero()).ToArray();
                var v=Ex(l);
                if(v[f.r]==f.x&&v[f.s]==f.y)U[l][0][v[f.i]]=1;
            }
            var g=new double[Defect][];
            Pairs(new[]{f},U,roots,g);
            Check(RankOf(g)==(f.i==0?7:1),"Identity test");
            if(f.i!=2)continue;
            int[] z=sg==1?new[]{1,4731,48466,31592,68206,71437}:new[]{1,46382,42808,44621,49896,25041};
            Check(g[14].Skip(14).Take(6).Select(x=>(int)x).SequenceEqual(z),"Final vector");
            foreach(int l in keys)U[l][0][Ex(l)[f.i]]=1;
            g=new double[Defect][];
            Pairs(new[]{f},U,roots,g);
            Check(RankOf(g)==2,"Passive correction control");
            foreach(int l in keys){
                var v=Ex(l);
                U[l][0]=Zero();
                int off=v[f.r]!=f.x?18:v[f.s]!=f.y?36:0;
                U[l][0][off+v[f.i]]=1;
            }
            g=new double[Defect][];
            Pairs(new[]{f},U,roots,g);
            Check(RankOf(g)==3&&g[14]!=null&&g[32]!=null&&g[50]!=null,"Separate corrections");
            foreach(int l in keys)foreach(var row in U[l])Array.Clear(row,0,Defect);
            for(int t=0;t<49;t++)U[f.Key(14,19)][7*t][t]=1;
            U[f.Key(14,14,5,0)][0][49]=1;
            U[f.Key(14,14,0,5)][0][50]=1;
            g=new double[Defect][];
            Pairs(new[]{f},U,roots,g);
            int[] first=sg==1?new[]{0,32733,53273,37246,6032,1448,57339}:new[]{0,2185,37986,8847,54824,580,2559};
            int[] second=sg==1?new[]{0,38015,14133,25562,62336,63803,56519}:new[]{0,19612,43838,31898,65798,57350,12521};
            Check(RankOf(g)==49,"Control pivots");
            for(int t=0;t<49;t++){
                Check(g[t]!=null&&g[t][49]==(t%7==0?first[t/7]:0),"First correction");
                Check(g[t][50]==(t<7?second[t]:0),"Second correction");
            }
        }
    }
    public void BoundPairs(int[] roots,int sg){
        Check(Pow(Omega,7)==1&&Omega!=1,"Root of unity");
        int last=Mod((long)roots[0]*roots[1]*(sg==1?roots[2]:Inv(roots[2])));
        int[] s={1,1,sg,-1};
        var C=roots.Append(last).Select(z=>Branches(z,17)).ToArray();
        for(int i=0;i<3;i++)for(int j=i+1;j<4;j++){
            int cap=Deg(i)/2+Deg(j)/2,lo=cap-10,end=cap+8;
            int width=cap-lo+1;
            int Key(int l){int r=l-lo;return 7*(r*width+r*(r-1)/2);}
            var rows=new double[Key(end)][];
            int inputs=0;
            var bounds=Enumerable.Repeat(50,19).ToArray();
            for(int l=cap;l>=lo;l--){
                for(int a=l-Deg(j)/2;a<=Deg(i)/2;a++){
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
                if(RankOf(rows)!=inputs)continue;
                int lastPivot=Array.FindLastIndex(rows,r=>r!=null);
                for(int n=4;n<=18&&l+n<=end;n++)if(lastPivot<Key(l+n))
                    bounds[n]=Math.Min(bounds[n],l+n-1);
            }
            for(int n=4;n<=18;n++){
                int required=i==0?29+(n+1)/2:(n==5?33:30+n/2);
                Check(bounds[n]<=required,"Two-index ceiling");
            }
            Log($"sg {sg} pair {i+1},{j+1} {inputs} inputs, caps {string.Join(",",bounds.Skip(4))}");
        }
    }
    }
    public static void CheckPairs(int s,int threads){
        fast=Avx.IsSupported&&Fma.IsSupported;
        watch.Restart();
        opt=new ParallelOptions{MaxDegreeOfParallelism=threads};
        Check(s==1||s==-1,"Sign");
        for(int i=2;i*i<=P;i++)Check(P%i!=0,"Composite");
        {
            int[] roots=s==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
            var a=new Sparse();
            a.BoundPairs(roots,s);
            a.Control(roots,s);
        }
    }
}
