public static partial class Ninth {
    sealed partial class Sparse {
        public void Other(int sg){
            sign=sg;
            int families=0;
            for(int t=2;t*t<=P;t++)Check(P%t!=0,"Composite");
            for(int t=1;t<P;t++)inv[t]=Inv(t);
            piv=new Item[5*24*36*D][];
            for(int i=0;i<3;i++)for(int j=i+1;j<4;j++){
                int sum=i==0?18:17;
                for(int x=sum-16;x<=(i==0?16:15);x++){
                    int y=sum-x;
                    if(x<=(i==0?10:9)&&y<=10)continue;
                    Array.Clear(piv,0,piv.Length);
                    selected[0]=0;
                    int inputs=0;
                    count=0;
                    Layers.Visit(sg,i,j,x,y,5,(key,value)=>{
                        if(key<0){
                            inputs++;Check(count<=1287,"Row size");
                            Process();count=0;return;
                        }
                        if(key>=Span||piv[key]==singleton)return;
                        int t=Mod((long)(value%P));
                        if(t==0)return;
                        src[count++]=new Item(key,t);
                    });
                    int columns=(i==0?199:151)*Math.Min(7,(i==0?33:32)-2*x)*Math.Min(7,33-2*y);
                    Check(inputs==columns&&selected[0]==inputs,"Split prefix");
                    families++;
                    Log($"Sign {sg} pair {i+1},{j+1} ({x},{y}) inputs {inputs} kernel {inputs-selected[0]}");
                }
            }
            Check(families==72,"Extreme split count");
        }
    }
    public static void CheckOther(int sign){watch.Restart();new Sparse().Other(sign);}
}
