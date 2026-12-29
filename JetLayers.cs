// Compiled with Ninth.cs
public static partial class Ninth {
    sealed partial class Sparse {
    const int Radix=24, Unit=343, Span=Radix*Radix*Radix*Unit;
    static readonly int[] stride={Radix*Radix*Unit,Radix*Unit,Unit,0};
    static readonly int[][] fab={
        new int[]{1,0,0,0},
        new int[]{1,14,49,392},
        new int[]{1,0,294,2156},
        new int[]{1,0,147,5978},
        new int[]{1,0,0,4312},
        new int[]{1,0,0,1960}
    };
    const int Begin=3*Span, Inner=4*Span-720*D;
    int[] slot=new int[Span/D],id=new int[Span/D];
    int[,,] key3=new int[48,48,48],mul3=new int[48,48,48];
    int sign,depth;
    int[] at=new int[8],start=new int[4],w=new int[4];
    int[] input=new int[4],selected=new int[4];
    struct Item:IComparable<Item>{
        public int k,val;
        public Item(int k,int val){this.k=k;this.val=val;}
        public int CompareTo(Item o){return k-o.k;}
    }
    Item[] src=new Item[8192],work=new Item[8192];
    int count;
    Item[][] piv;
    static readonly Item[] singleton=new Item[0];
    int[] inv=new int[P];
    // Each stored row has an implicit unit pivot. Swapping in a shorter
    // pivot sends the displaced row back through the same elimination.
    void Process(){
        Array.Sort(src,0,count);
        int n=0;
        for(int i=0;i<count;){
            int k=src[i].k,v=0;
            do{v+=src[i++].val;}while(i<count&&src[i].k==k);
            if(v%P!=0)src[n++]=new Item(k,v%P);
        }
        int head=0;
        while(head<n){
            int col=src[head].k,val=src[head].val;
            var z=piv[col];
            if(z==null||z.Length>n-head-1){
                if(n-head>1 && z!=singleton){
                    int j=head+1;
                    for(int i=head+1;i<n;i++)if(piv[src[i].k]!=singleton)src[j++]=src[i];
                    n=j;
                }
                int len=n-head;
                if(z==null)selected[col/Span]++;
                if(len==1)piv[col]=singleton;
                else{
                    var x=piv[col]=new Item[len-1];
                    for(int i=head+1;i<n;i++)
                        x[i-head-1]=new Item(src[i].k,Mod((long)src[i].val*inv[val]));
                }
                if(z==null)return;
                n=z.Length+1;head=0;
                if(src.Length<n)Array.Resize(ref src,2*n);
                src[0]=new Item(col,1);z.CopyTo(src,1);
                continue;
            }
            head++;
            if(z.Length==0)continue;
            int k0=0,m=0;
            if(work.Length<n-head+z.Length)Array.Resize(ref work,(n-head+z.Length)*2);
            int f=P-val;
            while(k0<z.Length||head<n){
                if(head<n&&(k0==z.Length||src[head].k<z[k0].k)){
                    if(piv[src[head].k]!=singleton)work[m++]=src[head];
                    head++;
                }
                else{
                    int k=z[k0].k;long a=(long)z[k0++].val*f;
                    if(head<n&&src[head].k==k)a+=src[head++].val;
                    if(a%P!=0&&piv[k]!=singleton)work[m++]=new Item(k,(int)(a%P));
                }
            }
            var tmp=src;src=work;work=tmp;head=0;n=m;
        }
    }
    // As in Layers.cs, except that alpha_i = roots[i] z_i, z_i^7=1.
    // The lookup includes the full radical powers on the roots.
    void Terms(int j,int left,int pos,int value){
        if(left==0||j==8){
            int x=24+w[0]+w[3],y=24+w[1]+w[3],z=24+w[2]+sign*w[3];
            if(count>=src.Length)Array.Resize(ref src,src.Length*2);
            if(pos>=Begin)pos=Begin+slot[(pos-Begin)/D]*D;
            src[count++]=new Item(pos+key3[x,y,z],Mod((long)value*mul3[x,y,z]));return;
        }
        Terms(j+1,left,pos,value);
        int e=at[j];
        if(e==0||e>=2*left)return;
        for(int k=e/2+1;k<=left;k++){
            int c=fab[e][k];if(c==0)continue;
            if((j&1)!=0)w[j/2]-=2*k;
            Terms(j+1,left-k,pos+k*(Span+stride[j/2]),Mod((long)value*c));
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
    public void Run(int s,int[] basis,int[] roots){
        sign=s;depth=3;int d=depth;
        // Outer positions first, followed by the reversed order of S_720.
        Array.Fill(slot,-1);
        for(int i=0;i<720;i++)slot[basis[i]]=slot.Length-1-i;
        int n=0;
        for(int i=0;i<slot.Length;i++){
            if(slot[i]<0)slot[i]=n++;
            id[slot[i]]=i;
        }
        Check(n==slot.Length-720&&slot.Distinct().Count()==slot.Length,"Order");
        for(int i=1;i<P;i++)inv[i]=Inv(i);
        for(int x=0;x<48;x++)for(int y=0;y<48;y++)for(int z=0;z<48;z++){
            key3[x,y,z]=((x+4)%7*7+(y+4)%7)*7+(z+4)%7;
            mul3[x,y,z]=Mod((long)Pow(roots[0],x-24+P-1)*Pow(roots[1],y-24+P-1)*Pow(roots[2],z-24+P-1));
        }
        piv=new Item[(d+1)*Span][];
        for(int level=d;level>=0;level--){
            for(int a=0;a<=15;a++)for(int b=0;b<=16;b++)for(int c=0;c<=16;c++){
                int k=50-d+level-a-b-c;if(k<0||k>16)continue;
                start[0]=a;start[1]=b;start[2]=c;start[3]=k;
                Fill(0,level,level*Span);
            }
            for(int i=(d+1)*Span-1;i>=level*Span;i--){
                var z=piv[i];
                if(z==null)continue;
                int m=0;
                for(int j=0;j<z.Length;j++)if(piv[z[j].k]!=singleton)z[m++]=z[j];
                if(m==0)piv[i]=singleton;
                else if(m<z.Length)Array.Resize(ref piv[i],m);
            }
            Check(input[level]==new[]{674513,522571,396004,292418}[level],"Input count");
            Log($"Sign {s} start {47+level} added {input[level]} pivots {string.Join(",",selected)}");
        }
        Check(selected[0]==261464&&selected[1]==251517&&selected[2]==273238&&selected[3]==286258,"Stack");
        int[] ranks={75026,30184,17801,163247};
        int[] stops={Begin,Inner,4*Span-632*D,4*Span-555*D,4*Span};
        for(int l=0;l<4;l++){
            int nr=0;
            for(int i=stops[l];i<stops[l+1];i++){
                var z=piv[i];if(z==null)continue;
                int last=i;
                foreach(var e in z){
                    Check(e.k>last&&e.val>0&&e.val<P&&piv[e.k]!=singleton,"Invalid echelon tail");
                    last=e.k;
                }
                nr++;
            }
            Check(nr==ranks[l],"Layer-50 block");
        }
        Check(Enumerable.Range(Begin,Inner-Begin).Count(i=>piv[i]==singleton)==48776,"Outer singletons");
        // No subsequent operation needs the prefix rows.
        Array.Clear(piv,0,Begin);
        Log("Layer-50 pivots 75026 + 30184 + 17801 + 163247");
    }
    static int[] Ex(int k){
        int a=k/576,b=k/24%24,c=k%24;
        return new[]{a,b,c,50-a-b-c};
    }
    }
}
