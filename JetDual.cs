// Right kernel in the free coordinates of the internal quotient.
public static partial class Ninth {
    static void SaveNull(Packed[] Q,int n,int rank,int[] positions,int sign,string path){
        int w=n-rank;
        var v=Enumerable.Range(0,n).Select(i=>new double[w]).ToArray();
        var free=Enumerable.Range(0,n).Except(positions.Take(rank)).OrderBy(i=>i).ToArray();
        Check(w==58&&free.Length==w,"Nullity");
        for(int i=0;i<w;i++)v[free[i]][i]=1;
        for(int i=rank-1;i>=0;i--){
            int k=positions[i];
            Check(Q[i].At(k)==1,"Pivot");
            var dst=v[k];
            for(int j=k+1;j<n;j++){
                int a=Q[i].At(j);
                if(a!=0)Add(dst,v[j],a,0,w);
            }
            for(int l=0;l<w;l++)dst[l]=Mod(-(long)dst[l]);
        }
        using(var file=new System.IO.BinaryWriter(System.IO.File.Open(path,System.IO.FileMode.CreateNew))){
            file.Write(sign);file.Write(n);file.Write(w);
            foreach(int i in free)file.Write(i);
            foreach(var row in v)foreach(double x in row)file.Write((int)x);
        }
        Log($"Saved dual dimension {w}, nonzero rows {v.Count(a=>a.Any(x=>x!=0))}, first free {free[0]}");
    }
}
