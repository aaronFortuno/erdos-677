// Faber-basis pair selectors, with simultaneous rational prefix equations.
public sealed partial class Layers {
    // Drop coefficients extend the table in Layers.cs. Faber indices >=2n
    // have no positive correction through n drops.
    static readonly int[][] tail={
        new int[]{1,0,0,0,0,0},
        new int[]{1,14,49,392,0,-148862},
        new int[]{1,0,294,2156,13377,-259308},
        new int[]{1,0,147,5978,52479,0},
        new int[]{1,0,0,4312,113190,749112},
        new int[]{1,0,0,1960,87465,1642284},
        new int[]{1,0,0,0,40131,1123668},
        new int[]{1,0,0,0,0,0},
        new int[]{1,0,0,0,0,-1037232},
        new int[]{1,0,0,0,0,-1339758}
    };
    sealed class Coupled {
        readonly Layers a=new Layers();
        int n,top,lo,i,j,r,s,x,y;
        int[] degree={31,32,32,32};
        int[] exponent=new int[4],rad=new int[4];
        BigInteger[][,] active=new BigInteger[4][,];
        Dictionary<(int,int,int,bool),BigInteger[,]> cache=new Dictionary<(int,int,int,bool),BigInteger[,]>();
        readonly bool lateResiduals;
        const int Out=Unit*24*24*24;
        public int pre;
        int omitSide;
        System.Action<int,BigInteger> emit;
        int Position(){
            return ((exponent[0]*24+exponent[1])*24+exponent[2])*Unit;
        }
        // A cell (q,t) means the contribution at drop q with
        // exponent e-2t of the original seventh root.
        BigInteger[,] Table(int b,int e,bool passive){
            var key=(b,e,n,passive);
            if(cache.TryGetValue(key,out var ready))return ready;
            var z=new BigInteger[n+1,n+1];
            void Add(int q,int t,int h,BigInteger mult){
                int f=b-2*q-h;
                Check(f>=0&&h>=0&&h<=6);
                for(int u=0;u<=n-q;u++)for(int v=0;v<=n-q-u;v++){
                    int c=u==0?1:f>=2*u?0:tail[f][u];
                    z[q+u+v,t+v]+=mult*c*tail[h][v];
                }
            }
            Add(0,0,e,1);
            if(passive)for(int q=1;q<n;q++)for(int t=0;t<=q;t++)if(!z[q,t].IsZero){
                int h=(e-2*t+14)%7;
                if(h<=b-2*q)Add(q,t,h,-z[q,t]);
            }
            return cache[key]=z;
        }
        void Expand(int k,int l,BigInteger val){
            if(k==4){
                int p=24+rad[0]+rad[3],q=24+rad[1]+rad[3],z=24+rad[2]+a.sign*rad[3];
                int id;
                if(l==50&&emit==null)return;
                if(emit==null){
                    // Retain every residual equation but only four ordinary layers.
                    if(l==49&&n==5&&exponent[r]==x&&exponent[s]==y)return;
                    if(omitSide==1&&exponent[r]!=x||omitSide==2&&exponent[s]!=y)return;
                }
                if(l==50)id=Out+Position();
                else{
                    // The fourth exponent is determined by the layer.
                    id=((((l-(50-n))*24+exponent[i])*6+(exponent[r]-x))*6+(exponent[s]-y))*Unit;
                    if(lateResiduals)id=((((exponent[r]-x)*6+exponent[s]-y)*5+l-50+n)*24+exponent[i])*Unit;
                    Check(id>=0&&id<5*24*36*Unit);
                }
                if(emit!=null){emit(id+a.key3[p,q,z],val*a.mul3[p,q,z]);return;}
                if(a.count==a.src.Length)Array.Resize(ref a.src,2*a.count);
                a.src[a.count++]=new Item(id+a.key3[p,q,z],val*a.mul3[p,q,z]);
                return;
            }
            var b=active[k];
            for(int q=0;q<=50-l;q++)for(int t=0;t<=q;t++)if(!b[q,t].IsZero){
                exponent[k]+=q;rad[k]-=2*t;
                Expand(k+1,l+q,val*b[q,t]);
                exponent[k]-=q;rad[k]+=2*t;
            }
        }
        void Make(int k,int l){
            if(k==4){
                a.count=0;Expand(0,l,1);
                if(emit!=null)emit(-1,0);else a.Process();
                return;
            }
            // Permute inputs only for integer elimination. The two orders
            // reduce coefficient growth in different blocks.
            bool reverse=i!=0&&j==3&&x==10&&y==8&&n==4;
            int h=emit!=null?k:k==0?r:k==1?s:((k==2)^reverse)?i:j;
            int d=degree[h]-2*exponent[h];
            for(int e=0;e<=Math.Min(6,d);e++){
                rad[h]=e;active[h]=Table(d,e,h==r||h==s);Make(k+1,l);
            }
        }
        public Coupled(int sign,int first,int second,int px,int py,int drops,int omitSide,System.Action<int,BigInteger> sink=null){
            emit=sink;
            this.omitSide=omitSide;
            i=first;j=second;x=px;y=py;n=drops;top=50-x-y;lo=top-n;
            var pass=new List<int>();
            for(int k=0;k<4;k++)if(k!=i&&k!=j)pass.Add(k);
            r=pass[0];s=pass[1];exponent[r]=x;exponent[s]=y;
            Check(n>=4&&n<=5&&degree[r]-2*x>=0&&degree[s]-2*y>=0);
            lateResiduals=emit==null&&(omitSide!=0||n==4&&(i!=0||j==3&&x==8&&y==11));
            a.Init(sign);
            if(emit==null){
                a.piv=new Item[Unit*24*36*5][];
                a.limit=42;
            }
            for(int l=emit==null?lo+3:top;l>=lo;l--){
                for(int t=0;t<=degree[i]/2;t++){
                    exponent[i]=t;exponent[j]=l-t;
                    if(l-t<0||2*(l-t)>degree[j])continue;
                    Make(0,l+x+y);
                }
            }
            if(emit!=null)return;
            foreach (int lim in new[]{80,150,300,600,1200,2400,4800,9600,0}){
                if(a.pending.Count==0)break;
                var tmp=a.pending; a.pending=new List<Item[]>();a.limit=lim;
                tmp.Sort((v,w)=>v.Length.CompareTo(w.Length));
                foreach(var row in tmp){a.src=row;a.count=row.Length;a.Process();}
            }
            Check(a.pending.Count==0);
            pre=a.selected[0];
        }
    }
    public static void Visit(int sign,int i,int j,int x,int y,int n,System.Action<int,BigInteger> sink){
        new Coupled(sign,i,j,x,y,n,0,sink);
    }
    // The following small active ranks are checked by pair-lift.mjs --coupled.
    // The active sum E and the degree parity determine which check to use.
    public static int Credit(int sign,int i,int j,int x,int y,int n,int prefix,int gain){
        if(gain==0)return 0;
        bool odd=i==0;
        int sum=x+y;
        int u=14-n-(odd?0:1),v=14-n;
        int upper;
        if(x<=u&&y<=v){
            int ordinary=n==5?(odd?189:150):odd?(sum==20?175:147):(sum==19?168:140);
            upper=49*ordinary;
        }else if(n==5&&sum==(odd?18:17)){
            // No upper rank calculation for these twelve groups.
            return 0;
        }else{
            int full=0,shorter=0;
            if(n==5){
                full=odd?(sum==20?259:224):(sum==19?245:210);
                shorter=odd?(sum==20?203:175):(sum==19?196:168);
            }
            if(odd&&x==y){
                // Bound the two residual images separately on the same kernel.
                if(n==4)full=shorter=231;
                int a=new Coupled(sign,i,j,x,y,n,1).pre;
                int b=new Coupled(sign,i,j,x,y,n,2).pre;
                upper=49*full+(a-49*shorter)+(b-49*shorter);
                Console.WriteLine($"Separate ranks {a} and {b}");
            }else{
                int relaxed=new Coupled(sign,i,j,x,y,n,0).pre;
                upper=relaxed+49*(full-shorter);
                Console.WriteLine($"Four ordinary layers plus residuals {relaxed}");
            }
        }
        Check(upper>=prefix);
        return Math.Max(0,gain-(upper-prefix));
    }
}
