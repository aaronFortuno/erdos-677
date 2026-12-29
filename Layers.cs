using System;
using System.Collections.Generic;
using System.Numerics;

public sealed partial class Layers {
    const int Radix=24, Unit=343, Span=Radix*Radix*Radix*Unit;
    static readonly int[] stride={Radix*Radix*Unit,Radix*Unit,Unit,0};
    // [w^j] C_k(X(Z))/Z^k for w=Z^(-2)/7. See LAYERS.md.
    static readonly int[][] fab={
        new int[]{1,0,0,0},
        new int[]{1,14,49,392},
        new int[]{1,0,294,2156},
        new int[]{1,0,147,5978},
        new int[]{1,0,0,4312},
        new int[]{1,0,0,1960}
    };
    int[,,] key3=new int[48,48,48];
    BigInteger[,,] mul3=new BigInteger[48,48,48];
    int sign,depth;
    List<Item[]> pending=new List<Item[]>();
    int limit;
    int[] at=new int[8],start=new int[4],w=new int[4];
    int[] input=new int[4],selected=new int[4];
    HashSet<int> omit;
    static void Check(bool ok){
        if(!ok)throw new InvalidOperationException("Layer verification failed");
    }
    struct Item:IComparable<Item>{
        public int k;public BigInteger val;
        public Item(int k,BigInteger val){this.k=k;this.val=val;}
        public int CompareTo(Item o){return k-o.k;}
    }
    Item[] src=new Item[8192],work=new Item[8192];
    int count;
    long operations;
    Item[][] piv;
    static readonly Item[] singleton=new Item[0];
    static BigInteger Gcd(BigInteger a,BigInteger b){return BigInteger.GreatestCommonDivisor(a,b);}
    void Primitive(Item[] arr,int n){
        if(n<2)return;
        var g=BigInteger.Abs(arr[0].val);
        for(int i=1;i<n&&!g.IsOne;i++)g=Gcd(g,arr[i].val);
        if(!g.IsOne)for(int i=0;i<n;i++)arr[i].val/=g;
    }
    // Echelon form with the earlier grades first. A singleton pivot
    // represents the entire coordinate line. A shorter pivot displaces
    // the old row, which still has to be processed.
    void Process(){
        Array.Sort(src,0,count);
        int n=0;
        for(int i=0;i<count;){
            int k=src[i].k;BigInteger v=0;
            do{v+=src[i++].val;}while(i<count&&src[i].k==k);
            if(!v.IsZero&&piv[k]!=singleton)src[n++]=new Item(k,v);
        }
        Primitive(src,n);
        int head=0;long init=operations;
        while(head<n){
            int col=src[head].k;var val=src[head].val;
            var z=piv[col];
            if(z==null||z.Length>n-head){
                int len=n-head;
                if(z==null)selected[col/Span]++;
                if(len==1)piv[col]=singleton;
                else{
                    var x=piv[col]=new Item[len];
                    Array.Copy(src,head,x,0,len);
                }
                if(z==null)return;
                n=z.Length;head=0;
                if(src.Length<n)Array.Resize(ref src,2*n);
                z.CopyTo(src,0);
                continue;
            }
            head++;
            if(z.Length==0)continue;
            // Save the whole residual including the lead for the second pass.
            if(limit>0&&operations-init>limit){
                var a=new Item[n-head+1];
                Array.Copy(src,head-1,a,0,a.Length);pending.Add(a);
                return;
            }
            int k0=1,m=0;
            if(work.Length<n-head+z.Length)Array.Resize(ref work,(n-head+z.Length)*2);
            var g=Gcd(val,z[0].val);
            var f=-val/g;var h=z[0].val/g;
            operations+=n-head+z.Length;
            while(k0<z.Length||head<n){
                if(head<n&&(k0==z.Length||src[head].k<z[k0].k)){
                    if(piv[src[head].k]!=singleton)work[m++]=new Item(src[head].k,src[head].val*h);
                    head++;
                }
                else{
                    int k=z[k0].k;var a=z[k0++].val*f;
                    if(head<n&&src[head].k==k)a+=src[head++].val*h;
                    if(!a.IsZero&&piv[k]!=singleton)work[m++]=new Item(k,a);
                }
            }
            var tmp=src;src=work;work=tmp;head=0;n=m;
            Primitive(src,n);
        }
    }
    // Successive slots correspond to X1,Y1,...,X4,Y4. Only a drop
    // on a Y slot changes the radical class.
    void Terms(int j,int left,int pos,BigInteger value){
        if(left==0||j==8){
            if(omit!=null&&pos>=depth*Span&&omit.Contains(pos/Unit%(Span/Unit)))return;
            int x=24+w[0]+w[3],y=24+w[1]+w[3],z=24+w[2]+sign*w[3];
            if(count>=src.Length)Array.Resize(ref src,src.Length*2);
            src[count++]=new Item(pos+key3[x,y,z],value*mul3[x,y,z]);return;
        }
        Terms(j+1,left,pos,value);
        int e=at[j];
        if(e==0||e>=2*left)return;
        for(int k=e/2+1;k<=left;k++){
            int c=fab[e][k];if(c==0)continue;
            if((j&1)!=0)w[j/2]-=2*k;
            Terms(j+1,left-k,pos+k*(Span+stride[j/2]),value*c);
            if((j&1)!=0)w[j/2]+=2*k;
        }
    }
    void Fill(int i,int level,int pos){
        if(i==4){
            input[level]++;
            count=0;Terms(0,depth-level,pos,1);
            Process();return;
        }
        int b=32-(i==0?1:0)-2*start[i];
        for(int e=0;e<=Math.Min(6,b);e++){
            w[i]=e;at[2*i]=b-e;at[2*i+1]=e;
            Fill(i+1,level,pos+stride[i]*start[i]);
        }
    }
    void Init(int s){
        sign=s;
        int[] num=s==1?new[]{5,5,6}:new[]{6,12,6};
        int[] den=s==1?new[]{4,2,5}:new[]{1,1,5};
        // x=24+v. This is (num*den)^4 times r^floor(v/7).
        BigInteger Scale(int i,int x){
            int a=(x+4)/7;
            return BigInteger.Pow(num[i],a)*BigInteger.Pow(den[i],8-a);
        }
        for(int x=0;x<48;x++)for(int y=0;y<48;y++)for(int z=0;z<48;z++){
            key3[x,y,z]=((x+4)%7*7+(y+4)%7)*7+(z+4)%7;
            mul3[x,y,z]=Scale(0,x)*Scale(1,y)*Scale(2,z);
        }
    }
    int Run(int s,int end,HashSet<int> omitKeys=null){
        Check((s==1||s==-1)&&(end==49||end==50));
        sign=s;depth=end-47;omit=omitKeys;
        int d=depth,rank=0;
        Init(s);
        piv=new Item[(d+1)*Span][];
        for(int level=d;level>=0;level--){
            limit=level==0&&end==50?45:0;
            for(int a=0;a<=15;a++)for(int b=0;b<=16;b++)for(int c=0;c<=16;c++){
                int k=end-d+level-a-b-c;if(k<0||k>16)continue;
                start[0]=a;start[1]=b;start[2]=c;start[3]=k;
                Fill(0,level,level*Span);
            }
            // Backwards sweep removes coordinates known to be singletons.
            for(int i=(d+1)*Span-1;i>=level*Span;i--){
                var z=piv[i];
                if(z==null)continue;
                if(z==singleton)continue;
                int m=1;
                for(int j=1;j<z.Length;j++)if(piv[z[j].k]!=singleton)z[m++]=z[j];
                if(m==1)piv[i]=singleton;
                else if(m<z.Length)Array.Resize(ref piv[i],m);
            }
            Check(input[level]==new[]{674513,522571,396004,292418}[level]);
            rank=0;
            foreach(int u in selected)rank+=u;
            if(pending.Count!=0){
                Check(level==0&&end==50);
                rank=Compact();
            }
            if(omit==null){
                int expected=end==50?new[]{1072477,639177,335902,136178}[level]
                                    :new[]{786219,418614,172340}[level];
                Console.WriteLine($"sign={s} stack={level+47}..{end} rank={rank}");
                Check(rank==expected);
            }
        }
        return rank;
    }
    int Compact(){
        // Gather just those pivots touched by deferred vectors, including recursively.
        var active=pending;pending=new List<Item[]>();
        var freq=new Dictionary<int,int>();
        for(int i=0;i<active.Count;i++){
            var row=active[i];
            int m=0;
            foreach(var e in row){
                var z=piv[e.k];if(z==singleton)continue;
                row[m++]=e;
                if(z!=null){
                    selected[e.k/Span]--;
                    piv[e.k]=null;active.Add(z);
                }
                freq.TryGetValue(e.k,out int v);freq[e.k]=v+1;
            }
            if(m<row.Length){Array.Resize(ref row,m);active[i]=row;}
        }
        // All other pivots contribute their rank separately.
        piv=null;
        int offset=0;
        var adj=new HashSet<int>[freq.Count];
        foreach(int k in new List<int>(freq.Keys)){
            adj[offset]=new HashSet<int>(freq[k]);
            freq[k]=offset++;
        }
        for(int i=0;i<active.Count;i++){
            var row=active[i];
            for(int j=0;j<row.Length;j++){
                row[j].k=freq[row[j].k];
                adj[row[j].k].Add(i);
            }
            Array.Sort(row);
        }
        int rank=0;foreach(int u in selected)rank+=u;
        // Eliminate on a coordinate with few incidences, using the
        // shortest row through it. Stale bucket entries are harmless.
        var buckets=new Stack<int>[4096];
        int low=buckets.Length;
        void Track(int k){
            int d=Math.Min(buckets.Length-1,adj[k].Count);
            if(d==0)return;
            if(buckets[d]==null)buckets[d]=new Stack<int>();
            buckets[d].Push(k);
            if(d<low)low=d;
        }
        for(int k=0;k<adj.Length;k++)Track(k);
        while(true){
            while(low<buckets.Length&&(buckets[low]==null||buckets[low].Count==0))low++;
            if(low==buckets.Length)break;
            int k=buckets[low].Pop();
            if(Math.Min(buckets.Length-1,adj[k].Count)!=low)continue;
            int r=-1;
            foreach(int i in adj[k])if(r==-1||active[i].Length<active[r].Length)r=i;
            var z=active[r];BigInteger lead=0;
            foreach(var e in z){
                if(e.k==k)lead=e.val;
                adj[e.k].Remove(r);
            }
            active[r]=null;
            Check(!lead.IsZero);
            rank++;
            foreach(int i in adj[k]){
                var a=active[i];
                BigInteger v=a[Array.BinarySearch(a,new Item(k,0))].val;
                var g=Gcd(v,lead);var h=lead/g;var f=-v/g;
                int m=0,x=0,y=0;
                if(work.Length<a.Length+z.Length)Array.Resize(ref work,2*(a.Length+z.Length));
                while(x<a.Length||y<z.Length){
                    if(x<a.Length&&(y==z.Length||a[x].k<z[y].k)){
                        work[m++]=new Item(a[x].k,a[x].val*h);x++;
                    }else{
                        int b=z[y].k;BigInteger w=z[y++].val*f;
                        if(x<a.Length&&a[x].k==b){
                            w+=a[x++].val*h;
                            if(w.IsZero&&b!=k)adj[b].Remove(i);
                        }else adj[b].Add(i);
                        if(!w.IsZero)work[m++]=new Item(b,w);
                    }
                }
                Check(Array.BinarySearch(work,0,m,new Item(k,0))<0);
                Primitive(work,m);
                if(a.Length!=m)active[i]=a=new Item[m];
                Array.Copy(work,a,m);
            }
            adj[k].Clear();
            foreach(var e in z)if(e.k!=k)Track(e.k);
        }
        foreach(var a in active)Check(a==null||a.Length==0);
        return rank;
    }
    public static void Verify(int sign,int[] basis){
        Check(basis.Length==720&&new HashSet<int>(basis).Count==720);
        int prefix=new Layers().Run(sign,49);
        int full=new Layers().Run(sign,50);
        Check(full-prefix==286258);
        Console.WriteLine($"W47={full-prefix}");
        var box=new HashSet<int>();
        for(int a=0;a<=16;a++)for(int b=0;b<=17;b++)for(int c=0;c<=17;c++){
            int d=50-a-b-c;
            if(d>=0&&d<=17)box.Add((a*24+b)*24+c);
        }
        int boxOut=new Layers().Run(sign,50,box);
        Console.WriteLine($"sign={sign} box={box.Count} outside={boxOut} inside={full-boxOut}");
        Check(box.Count==1139&&boxOut==837830&&full-boxOut==234647);
        var inside=new Dictionary<int,int>();
        foreach(int n in new[]{555,632,720}){
            var omitKeys=new HashSet<int>(new ArraySegment<int>(basis,0,n));
            int outside=new Layers().Run(sign,50,omitKeys);
            Console.WriteLine($"sign={sign} basis={n} outside={outside} inside={full-outside}");
            inside[n]=full-outside;
        }
        Check(inside[555]==163247&&inside[632]==181048&&inside[720]==211232);
        Check(inside[720]-inside[632]==88*Unit);
        int residual=720*Unit-inside[720];
        Check(residual==35728&&full-prefix-inside[720]==75026);
        Console.WriteLine($"sign={sign} quotient={88*Unit} residual={residual}");
    }
}
