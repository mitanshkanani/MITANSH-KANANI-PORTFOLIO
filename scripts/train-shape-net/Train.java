/*
 * Trains the CNN from github.com/mitanshkanani/JavaCNNShaper, unmodified, on
 * generated triangles and squares that look hand-drawn, then writes the files
 * the portfolio reads: weights.json, and reference.json for the parity test.
 */
import com.shapedetection.shape_detection_cnn.cnn.models.CNNModel;
import java.lang.reflect.*; import java.util.*; import java.io.*;
public class Train {
  static Random R=new Random(7);
  static double u(double a,double b){return a+R.nextDouble()*(b-a);}
  // distance from point to segment
  static double seg(double px,double py,double ax,double ay,double bx,double by){
    double dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l==0?0:Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l));
    return Math.hypot(px-ax-t*dx,py-ay-t*dy);}
  static double[][] draw(boolean tri){
    int n=tri?3:4; double cx=u(11,17),cy=u(11,17),rad=u(6,11);
    double[][] v=new double[n][2];
    if(tri){ double rot=R.nextDouble()<.75?u(-.3,.3):u(-Math.PI,Math.PI); double sx=u(.75,1.25);
      for(int i=0;i<3;i++){double a=-Math.PI/2+i*2*Math.PI/3+u(-.22,.22);double r=rad*u(.85,1.15);
        double x=Math.cos(a)*r*sx,y=Math.sin(a)*r; v[i][0]=cx+x*Math.cos(rot)-y*Math.sin(rot); v[i][1]=cy+x*Math.sin(rot)+y*Math.cos(rot);} }
    else { double rot=u(-.25,.25),sx=u(.75,1.3); double[][] c={{-1,-1},{1,-1},{1,1},{-1,1}};
      for(int i=0;i<4;i++){double x=(c[i][0]+u(-.2,.2))*rad*.75*sx,y=(c[i][1]+u(-.2,.2))*rad*.75;
        v[i][0]=cx+x*Math.cos(rot)-y*Math.sin(rot); v[i][1]=cy+x*Math.sin(rot)+y*Math.cos(rot);} }
    // hand-drawn path: subdivide with wobble, bowed edges, imperfect closing
    List<double[]> p=new ArrayList<>(); int S=8; double wob=u(0,.5);
    for(int i=0;i<n;i++){double[] a=v[i],b=v[(i+1)%n]; double bow=u(-1.1,1.1);double len=Math.hypot(b[0]-a[0],b[1]-a[1])+1e-6;double nx=-(b[1]-a[1])/len,ny=(b[0]-a[0])/len;
      for(int s=0;s<S;s++){double t=s/(double)S,k=Math.sin(Math.PI*t)*bow; p.add(new double[]{a[0]+(b[0]-a[0])*t+nx*k+R.nextGaussian()*wob*.5,a[1]+(b[1]-a[1])*t+ny*k+R.nextGaussian()*wob*.5});}}
    p.add(new double[]{v[0][0]+u(-1.4,1.4),v[0][1]+u(-1.4,1.4)});
    double br=u(.7,1.5); boolean fill=R.nextDouble()<.2;
    double[][] g=new double[28][28];
    for(int y=0;y<28;y++)for(int x=0;x<28;x++){double d=1e9;for(int i=0;i+1<p.size();i++)d=Math.min(d,seg(x+.5,y+.5,p.get(i)[0],p.get(i)[1],p.get(i+1)[0],p.get(i+1)[1]));
      double val=Math.max(0,Math.min(1,br+.5-d));
      if(fill){boolean in=false;for(int i=0,j=n-1;i<n;j=i++)if((v[i][1]>y+.5)!=(v[j][1]>y+.5)&&x+.5<(v[j][0]-v[i][0])*(y+.5-v[i][1])/(v[j][1]-v[i][1])+v[i][0])in=!in;if(in)val=1;}
      g[y][x]=val;}
    return g;}
  // same normalisation as the browser: longest side of the ink -> 20px, centred in 28x28
  static double[][][] norm(double[][] g){
    int x0=28,y0=28,x1=-1,y1=-1;for(int y=0;y<28;y++)for(int x=0;x<28;x++)if(g[y][x]>.1){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
    double[][][] o=new double[1][28][28]; if(x1<0)return o;
    double w=x1-x0+1,h=y1-y0+1,s=Math.max(w,h)/20.0,cx=(x0+x1+1)/2.0,cy=(y0+y1+1)/2.0;
    for(int y=0;y<28;y++)for(int x=0;x<28;x++){double sx=cx+(x+.5-14)*s-.5,sy=cy+(y+.5-14)*s-.5;int ix=(int)Math.floor(sx),iy=(int)Math.floor(sy);double fx=sx-ix,fy=sy-iy;
      o[0][y][x]=(at(g,ix,iy)*(1-fx)+at(g,ix+1,iy)*fx)*(1-fy)+(at(g,ix,iy+1)*(1-fx)+at(g,ix+1,iy+1)*fx)*fy;}
    return o;}
  static double at(double[][] g,int x,int y){return x<0||y<0||x>27||y>27?0:g[y][x];}
  static Object f(Object o,String n)throws Exception{Field q=o.getClass().getDeclaredField(n);q.setAccessible(true);return q.get(o);}
  static double acc(CNNModel m,double[][][][] X,boolean[] T){int c=0;for(int i=0;i<X.length;i++)if((m.predictClass(X[i])==0)==T[i])c++;return c/(double)X.length;}
  public static void main(String[] a)throws Exception{
    int N=6000,M=2000;double[][][][] X=new double[N][][][],V=new double[M][][][];boolean[] T=new boolean[N],W=new boolean[M];
    for(int i=0;i<N;i++){T[i]=i%2==0;X[i]=norm(draw(T[i]));} for(int i=0;i<M;i++){W[i]=i%2==0;V[i]=norm(draw(W[i]));}
    CNNModel m=new CNNModel();m.startTraining();Integer[] ix=new Integer[N];for(int i=0;i<N;i++)ix[i]=i;
    double[] lr={.01,.01,.005,.005,.002,.002,.001,.001};
    for(int e=0;e<lr.length;e++){m.setLearningRate(lr[e]);Collections.shuffle(Arrays.asList(ix),R);double L=0;for(int i:ix)L+=m.train(X[i],T[i]?new double[]{1,0}:new double[]{0,1});
      System.out.printf("epoch %d loss %.4f heldout %.4f%n",e+1,L/N,acc(m,V,W));}
    Object conv=f(m,"convLayer"),fc=f(m,"fcLayer");
    double[][][][] k=(double[][][][])f(conv,"kernels");double[] kb=(double[])f(conv,"biases");double[][] w=(double[][])f(fc,"weights");double[] b=(double[])f(fc,"biases");
    StringBuilder s=new StringBuilder("{\"kernels\":[");for(int i=0;i<8;i++){s.append(i>0?",[":"[");for(int y=0;y<3;y++)for(int x=0;x<3;x++)s.append(y+x>0?",":"").append(String.format("%.4f",k[i][0][y][x]));s.append("]");}
    s.append("],\"kernelBias\":[");for(int i=0;i<8;i++)s.append(i>0?",":"").append(String.format("%.4f",kb[i]));s.append("],\"weights\":[");
    for(int c=0;c<2;c++){s.append(c>0?",[":"[");for(int i=0;i<w.length;i++)s.append(i>0?",":"").append(String.format("%.3f",w[i][c]));s.append("]");}
    s.append("],\"bias\":[");for(int i=0;i<b.length;i++)s.append(i>0?",":"").append(String.format("%.4f",b[i]));s.append("]}");
    try(FileWriter z=new FileWriter("weights.json")){z.write(s.toString());}
    // reference sample for checking the browser port
    double[][] g=draw(true);double[] pr=m.predict(norm(g));System.out.println("ref "+Arrays.toString(pr));
    StringBuilder q=new StringBuilder("{\"p\":["+pr[0]+","+pr[1]+"],\"g\":[");for(int y=0;y<28;y++)for(int x=0;x<28;x++)q.append(y+x>0?",":"").append(g[y][x]);q.append("]}");try(FileWriter z=new FileWriter("reference.json")){z.write(q.toString());}
  }}
