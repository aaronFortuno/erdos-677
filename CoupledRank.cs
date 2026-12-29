public static partial class Ninth {
    sealed partial class Sparse {
        public void AddFamily(int[] roots,int i,int j,int x,int y,int n,int prefix,int gain){
            Array.Clear(piv,0,Span);selected[0]=0;
            int before=selected[3];
            int[] scale=new int[D];
            for(int t=0;t<D;t++){
                var d=Digits(t);scale[t]=Mod((long)Pow(roots[0],d[0])*Pow(roots[1],d[1])*Pow(roots[2],d[2]));
            }
            count=0;
            Layers.Visit(sign,i,j,x,y,n,(key,value)=>{
                if(key<0){
                    Check(count<=1287,"Row length");
                    Process();count=0;
                    return;
                }
                int t=key%D;
                int k=key<Span?key:Begin+slot[(key-Span)/D]*D+t;
                if(piv[k]==singleton)return;
                int val=Mod((long)(value%P)*scale[t]);if(val==0)return;
                if(count>=src.Length)Array.Resize(ref src,src.Length*2);
                src[count++]=new Item(k,val);
            });
            Check(selected[0]==prefix&&selected[3]==before+gain,"Modular rank mismatch");
            Log($"Pair {i+1},{j+1} ({x},{y}) steps {n} prefix {selected[0]}, added {selected[3]-before} total {selected[3]}");
        }
    }
    public static void CheckCoupled(int[] basis,int sign,string[] table,bool modular,bool exact){
        watch.Restart();
        var roots=sign==1?new[]{Root(5,4),Root(5,2),Root(6,5)}:new[]{Root(6,1),Root(12,1),Root(6,5)};
        var a=new Sparse();
        if(modular)a.Run(sign,basis,roots);
        int row=0,total=286258,cert=286258,sum=0;
        Check(table.Length==97,"Table length");
        for(int inc=0;inc<=1;inc++)for(int n=4;n<=5;n++)
        for(int i=0;i<3;i++)for(int j=i+1;j<4;j++){
            int u=14-n-(i==0?0:1),v=14-n;
            for(int x=u+inc;x>=0;x--)for(int y=v+inc;y>=0;y--){
                if(inc==1&&x<=u&&y<=v)continue;
                if(50-x-y>(i==0?31:32)+n-4)continue;
                int[] t=table[++row].Split('\t').Select(int.Parse).ToArray();
                Check(t.Length==8&&t[0]==i+1&&t[1]==j+1&&t[2]==x&&t[3]==y&&t[4]==n,"Table order");
                int prefix=t[5],gain=t[6];
                total+=gain;sum+=prefix;
                Check(t[7]==total&&gain>=0&&prefix>=0,"Table sum");
                if(modular)a.AddFamily(roots,i,j,x,y,n,prefix,gain);
                if(exact){
                    int add=Layers.Credit(sign,i,j,x,y,n,prefix,gain);
                    cert+=add;
                    Log($"Sign {sign} row {row} pair {i+1},{j+1} ({x},{y}) steps {n}, credit {add}, lower bound {cert}");
                }
            }
        }
        Check(row==96&&sum==920787&&total==326032,"Stack totals");
        if(exact)Check(cert==325318,"Rational bound");
    }
}
