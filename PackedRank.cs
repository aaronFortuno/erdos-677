// Compile with Ninth.cs and TenthRank.cs.
// A residue at p=72661 fits in seventeen bits.
public static partial class Ninth {
    sealed class Packed {
        readonly ushort[] lo;
        readonly byte[] hi;
        public Packed(int[] a){
            Check(a.Length%8==0,"Packed width");
            lo=new ushort[a.Length];hi=new byte[a.Length/8];
            Write(0,a);
        }
        public int Width { get {return lo.Length;} }
        public int At(int i){return lo[i]+(((hi[i/8]>>(i%8))&1)<<16);}
        public void Read(int off,int[] dst){
            for(int i=0;i<dst.Length;i+=8){
                int f=hi[(off+i)/8];
                for(int j=0;j<8;j++,f>>=1)dst[i+j]=lo[off+i+j]+((f&1)<<16);
            }
        }
        public void Write(int off,int[] src){
            for(int i=0;i<src.Length;i+=8){
                int f=0;
                for(int j=0;j<8;j++){
                    int x=src[i+j];
                    lo[off+i+j]=unchecked((ushort)x);
                    f|=(x>>16)<<j;
                }
                hi[(off+i)/8]=(byte)f;
            }
        }
    }
    static unsafe void PackedTrailing(Packed[] Q,int first,int end,int width,double[] left,double[] right){
        const int rows=96,cols=128;
        int n=Q[0].Width;
        int nb=(n-end+cols-1)/cols;
        Parallel.For(0,nb*((Q.Length-first+rows-1)/rows),opt,h=>{
            int start=first+(h/nb)*rows,lo=(h%nb)*cols;
            int stop=Math.Min(start+rows,Q.Length),hi=Math.Min(lo+cols,n-end);
            int[] r0=new int[hi-lo],r1=new int[hi-lo],r2=new int[hi-lo],r3=new int[hi-lo];
            fixed(double* a=left,b=right){
                for(int i=start;i<stop;i+=4){
                    int off=end+lo;
                    Q[i].Read(off,r0);
                    if(i+1<stop)Q[i+1].Read(off,r1);
                    if(i+2<stop)Q[i+2].Read(off,r2);
                    if(i+3<stop)Q[i+3].Read(off,r3);
                    for(int j=lo;j<hi;j+=8)
                        Tile(a+(i-first)*width,b+j*width,width,j-lo,r0,r1,r2,r3);
                    Q[i].Write(off,r0);
                    if(i+1<stop)Q[i+1].Write(off,r1);
                    if(i+2<stop)Q[i+2].Write(off,r2);
                    if(i+3<stop)Q[i+3].Write(off,r3);
                }
            }
        });
    }
    // Earlier dependent columns need not be pivots. A panel of width w
    // with u pivots has an update of inner dimension u, not w.
    static int PackedRank(Packed[] Q,int n,int[] positions=null){
        int m=Q.Length,padded=Q[0].Width;
        Check(n<=padded&&n<=m&&padded%8==0&&Kblock%8==0,"Alignment");
        double[][] panel=Enumerable.Range(0,m).Select(i=>new double[Kblock]).ToArray();
        double[][] tails=Enumerable.Range(0,Kblock).Select(i=>new double[padded]).ToArray();
        double[] left=new double[(m+3)*Kblock],right=new double[padded*Kblock];
        int rank=0;
        var used=new int[Kblock];
        for(int start=0;start<n;start+=Kblock){
            int end=Math.Min(n,start+Kblock),width=end-start;
            for(int i=rank;i<m;i++){
                var row=Q[i];var dst=panel[i];
                for(int j=0;j<width;j++)dst[j]=row.At(start+j);
            }
            int u=0;
            for(int j=0;j<width;j++){
                int pos=rank+u,k=pos;
                while(k<m&&Mod((long)panel[k][j])==0)k++;
                if(k==m)continue;
                used[u]=j;
                var v=panel[k];panel[k]=panel[pos];panel[pos]=v;
                var r=Q[k];Q[k]=Q[pos];Q[pos]=r;
                int iv=Inv(Mod((long)v[j]));
                for(int l=j;l<width;l++)v[l]=Mod((long)Mod((long)v[l])*iv);
                if(end<n){
                    var t=tails[u];
                    for(int l=end;l<padded;l++)t[l]=r.At(l);
                    for(int h=0;h<u;h++)Add(t,tails[h],v[used[h]],end,padded);
                    for(int l=end;l<padded;l++)t[l]=Mod((long)Mod((long)t[l])*iv);
                }
                if(positions!=null){
                    positions[pos]=start+j;
                    var a=new int[padded-start];
                    for(int h=j;h<width;h++)a[h]=(int)v[h];
                    if(end<n)for(int h=end;h<padded;h++)a[h-start]=(int)tails[u][h];
                    r.Write(start,a);
                }
                for(int i=pos+1;i<m;i++){
                    var row=panel[i];
                    int c=Mod(-(long)row[j]);row[j]=c;
                    if(c!=0)Add(row,v,c,j+1,width);
                }
                u++;
            }
            rank+=u;
            if(end<n&&u!=0){
                for(int h=0;h<u;h++)for(int l=end;l<padded;l++)
                    right[((l-end)/8*u+h)*8+l%8]=tails[h][l];
                for(int i=rank;i<m;i+=4)for(int j=0;j<u;j++){
                    int p=(i-rank)*u+4*j;
                    for(int k=0;k<4;k++)left[p+k]=i+k<m?panel[i+k][used[j]]:0;
                }
                PackedTrailing(Q,rank,end,u,left,right);
            }
            if(start==0||end%(Kblock*8)==0||end==n||u!=width)
                Log($"Residual rank {rank} through {end} columns");
        }
        return rank;
    }
}
