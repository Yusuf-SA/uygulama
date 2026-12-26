// Portreler ve kabin: tek bir gölgelendirici, düşük çözünürlük, noktalı baskı.
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 R,L,W;uniform float T,cab,scl,zoom,pup,blink,grin,fog,ice,yaw,room,seed,lampOn,who;
uniform vec4 A,B,C,D;uniform vec3 kTen,kPalto,kBas,kGoz;
float h1(vec2 p){p=fract(p*vec2(127.31,311.7));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
float bay(vec2 p){p=mod(floor(p),4.);float a=mod(p.x,2.),b=mod(p.y,2.),c=floor(p.x/2.),d=floor(p.y/2.);
 return (4.*(2.*abs(a-b)+b)+2.*abs(c-d)+d+.5)/16.;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float sn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sn(-a,-b,k);}
float bx(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec2 mn(vec2 a,vec2 b){return a.x<b.x?a:b;}
// 1 ten 2 göz 3 saç 4 palto 5 başlık 6 atkı 7 çerçeve 8 dudak 9 ağız içi
vec2 map(vec3 p){
 vec3 q=p;q.xz=rt(yaw)*q.xz;q.y-=.02*sin(q.x*3.+seed);q.x+=.035*sin(q.y*2.6+seed*3.);
 vec3 s=vec3(abs(q.x),q.y,q.z);
 float h=el(q-vec3(0,.2,-.1),vec3(.65*A.x,.86*A.y,.76));
 h=sn(h,el(q-vec3(0,-.42,.1),vec3(.42*A.z,.47*A.y,.54)),.3);
 h=sn(h,length(s-vec3(.36*A.x,-.06,.4))-.13*A.w,.2);
 h=sn(h,cp(s,vec3(.1,.37+C.z,.65),vec3(.42,.4+C.z*.3,.46),.05),.13);
 vec3 e=s-vec3(.265*B.z,.19,.53);
 h=sx(h,.19-length(e-vec3(0,-.01,.235)),.15);
 h=sx(h,.07+.05*C.w-length(s-vec3(.4,-.33,.6)),.24);
 float nz=.7+.15*B.x;
 h=sn(h,cp(q,vec3(0,.26,.62),vec3(0,-.08,nz),.055*B.y),.09);
 h=sn(h,length(q-vec3(0,-.1,nz))-.08*B.y,.06);
 h=sn(h,length(s-vec3(.085*B.y,-.125,nz-.06))-.05*B.y,.04);
 h=sx(h,.022-length(s-vec3(.045*B.y,-.175,nz+.01)),.03);
 h=sn(h,el(s-vec3(.65*A.x,.08,-.08),vec3(.07,.2,.13)),.05);
 h=sn(h,cp(p,vec3(0,-.6,-.12),vec3(0,-1.3,-.2),.3),.12);
 float my=-.415-C.y*.6*s.x*s.x*4.+grin*s.x*s.x*1.1;
 float mw=.17*C.x+.2*grin,mo=.012+.17*grin;
 float mc=el(q-vec3(0,my,.66),vec3(mw,mo,.3));
 float lp=sn(el(q-vec3(0,my+.03+mo*.8,.555),vec3(mw*.95,.035,.1)),el(q-vec3(0,my-.04-mo*.8,.545),vec3(mw*.8,.042,.11)),.03);
 vec2 r=vec2(h,1.);
 float lh=sn(h,lp,.045);if(lp<h+.006)r.y=8.;r.x=lh;
 if(-mc>r.x-.004)r.y=9.;r.x=max(r.x,-mc);
 float er=.132;float o=(.056+.012*sin(seed*5.+sign(q.x)*1.3))*B.w*(1.-blink)*(1.+1.3*grin)*(1.-pow(min(abs(e.x)/.142,1.),2.));
 float lid=max(length(e)-er-.018,o-abs(e.y+.012+.12*e.x));
 if(lid<r.x)r=vec2(sn(lid,r.x,.02),1.);
 r=mn(r,vec2(length(e)-er,2.));
 if(D.x>.5&&D.y!=3.){
  float ha=el(q-vec3(0,.27,-.17),vec3(.71*A.x,.88*A.y,.79));
  ha=max(ha,min(.62+.06*sin(q.x*9.+seed)-q.y,q.z-.08+.25*step(D.x,1.5)*step(q.y,-.05)));
  ha=max(ha,-.25-q.y);
  if(D.x>1.5&&D.x<2.5)ha=sn(ha,el(s-vec3(.6*A.x,-.42,-.14),vec3(.2,.82,.36)),.1);
  if(D.x>2.5)ha=min(ha,length(q-vec3(0,1.1,-.35))-.25);
  ha+=.009*sin(q.x*70.+q.y*9.+4.*sin(q.y*5.+seed))+.02*sin(q.x*17.+q.y*4.+seed);
  r=mn(r,vec2(ha*.8,3.));}
 if(D.z>.3){
  float mu=cp(s,vec3(.02,-.27,nz-.01),vec3(.2*C.x,-.37,.55),.045+.012*sin(s.x*90.));
  r=mn(r,vec2(mu*.8,3.));
  if(D.z>.55){float be=el(q-vec3(0,-.56,.12),vec3(.47*A.z,.42+.2*D.z,.57));
   be=max(be,q.y+.3-.55*max(s.x-.2,0.));be=max(be,.09-length((q.xy-vec2(0,-.42))*vec2(.5,1.)));
   be+=.01*sin(q.x*78.+5.*sin(q.y*9.))+.018*sin(q.x*19.+q.y*13.);r=mn(r,vec2(be*.75,3.));}}
 if(D.y>.5){float t=9.;
  if(D.y<1.5){t=max(el(q-vec3(0,.34,-.13),vec3(.74*A.x,.9*A.y,.86)),.56-q.y);t+=.006*sin(q.x*74.);
   float b=max(el(q-vec3(0,.56,-.13),vec3(.79*A.x,.17,.88)),-1.);t=min(t,b+.008*sin(q.x*74.));}
  else if(D.y<2.5){float n=.022*sin(q.x*31.+3.*sin(q.y*9.))*sin(q.y*27.+2.*sin(q.x*11.))+.012*sin(q.x*83.+q.y*50.);
   t=max(el(q-vec3(0,.42,-.13),vec3(.86*A.x,.86*A.y,.92)),.52-q.y)+n;
   t=min(t,el(s-vec3(.72*A.x,-.02,-.05),vec3(.16,.55,.3))+n);}
  else if(D.y<3.5){t=el(q-vec3(0,.08,-.16),vec3(.83*A.x,1.1*A.y,.88));
   t=sx(t,-el(q-vec3(0,-.03,.75),vec3(.54*A.x,.68*A.y,.75)),.06);t=sn(t,el(q-vec3(0,-.93,.25),vec3(.35,.2,.3)),.12);
   t+=.012*sin(length(q.xy-vec2(0,-.8))*34.);}
  else{t=max(el(q-vec3(.04,.62,-.06),vec3(.82*A.x,.36,.95)),.5-q.y);
   t=min(t,el(q-vec3(0,.55,.72),vec3(.48,.05,.32)));}
  r=mn(r,vec2(t*.85,5.));}
 if(D.w>.5){float z=q.z-.83;float g=length(vec2(length(e.xy-vec2(.01,-.01))-.165,z))-.017;
  g=min(g,cp(s,vec3(0,.21,.86),vec3(.11*B.z,.21,.84),.014));g=min(g,cp(s,vec3(.44*B.z,.2,.82),vec3(.68*A.x,.16,.0),.014));r=mn(r,vec2(g,7.));}
 float co=el(p-vec3(0,-1.86,-.16),vec3(1.32,.86,.62));
 co=sn(co,cp(vec3(abs(p.x),p.yz),vec3(.12,-1.5,.44),vec3(.46,-.98,.02),.1),.06);r=mn(r,vec2(co,4.));
 if(D.y!=3.){vec3 k=p-vec3(0,-.99,-.02);k.y-=.1*k.z;float a=length(vec2(length(k.xz*vec2(1.,1.05))-.42,k.y))-.15;r=mn(r,vec2(a+.007*sin(atan(k.x,k.z)*54.),6.));}
 return r;}
vec3 nr(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
vec3 ramp(float l,vec3 c,float d){l=clamp(l,0.,1.);l=floor(l*11.+d)/11.;
 c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,.8);vec3 n=vec3(.035,.02,.05),s=c*vec3(.36,.26,.42)+vec3(.03,.0,.05),t=mix(c,vec3(.95,.9,.84),.5);
 return l<.3?mix(n,s,l/.3):l<.68?mix(s,c,(l-.3)/.38):mix(c,t,(l-.68)/.32);}
vec3 yolcu(vec2 w,float d,vec2 lw,out float hit){
 vec3 ro=vec3(0,-.02,5.2),rd=normalize(vec3(w,.45)-ro);float t=3.6,m=0.;hit=0.;
 for(int i=0;i<64;i++){vec2 r=map(ro+rd*t);if(r.x<.004){hit=1.;m=r.y;break;}t+=r.x*.86;if(t>6.8)break;}
 if(hit<.5)return vec3(0.);
 vec3 p=ro+rd*t,n=nr(p);vec3 lp=vec3(lw,2.35),l=lp-p;float ds=length(l);l/=ds;
 float sh=1.,st=.06;for(int i=0;i<12;i++){float x=map(p+n*.012+l*st).x;sh=min(sh,9.*x/st);st+=clamp(x,.04,.2);if(sh<.02)break;}sh=clamp(sh,0.,1.);
 float df=max(dot(n,l),0.)*sh,cn=exp(-dot(w-lw,w-lw)*1.25);
 float v=.1+.09*n.y+lampOn*(df*(.13+.95*cn)*2.4/ds);
 v+=.16*pow(1.-max(dot(n,-rd),0.),3.)*step(m,8.5);
 vec3 c=kTen;
 if(m<1.5){vec3 q=p;q.xz=rt(yaw)*q.xz;float a=C.w;
  v+=(fb(q.xy*34.+seed)-.5)*.2+(fb(q.xy*6.+seed*2.)-.5)*.24;v-=.05*smoothstep(.62,.8,ns(q.xy*52.+seed));
  v-=(.05+.05*a)*smoothstep(.72,1.,sin(length((vec2(abs(q.x),q.y)-vec2(.0,.02))*vec2(1.2,.75))*34.+3.*fb(q.xy*5.)))*smoothstep(.24,.36,abs(q.x))*step(q.y,-.12);
  c=mix(c,vec3(.5,.42,.52),.35+.25*fb(q.xy*4.+seed));if(D.z>.1||A.z>1.05)v-=.13*step(.5,ns(q.xy*70.))*smoothstep(-.2,-.36,q.y);
  v-=.05*a*smoothstep(.4,1.,sin(q.y*46.+sin(q.x*7.)*1.4))*smoothstep(.42,.56,q.y);
  v-=.26*smoothstep(.2,.0,length((vec2(abs(q.x),q.y)-vec2(.26*B.z,.06))*vec2(.8,1.5)))*(.5+a*.5);
  float br=length(max(abs(vec2(abs(q.x)-.27,q.y-.4-C.z+.35*abs(abs(q.x)-.24)))-vec2(.12,.004),0.));v-=.4*smoothstep(.04,.012,br)*step(.3,q.z);
  c=mix(c,vec3(.78,.36,.34),.3*smoothstep(.22,.0,length(q.xy-vec2(0,-.1)))+.22*smoothstep(.25,.0,length(vec2(abs(q.x)-.38,q.y+.1))));
  if(D.z>.1&&D.z<.55)v-=.08*smoothstep(-.18,-.4,q.y);}
 else if(m<2.5){vec3 q=p;q.xz=rt(yaw)*q.xz;q.y-=.02*sin(q.x*3.+seed);q.x+=.035*sin(q.y*2.6+seed*3.);
  vec2 g=vec2(abs(q.x)-.265*B.z,q.y-.19)/.132;g.x*=sign(q.x);g-=clamp(lw,-1.,1.)*.1*(1.-grin);float k=length(g);
  c=mix(vec3(.72,.66,.62),vec3(.72,.26,.26),.55*smoothstep(.45,1.,k)*step(.42,fb(q.xy*40.)));v=v*.85+.14;v-=.28*smoothstep(.35,.8,k)*0.6;v-=.18*smoothstep(-.1,.5,g.y);
  if(k<.56*(1.-.35*grin)){c=kGoz;v=.38+.5*lampOn*cn*smoothstep(.1,.56,k)+.12*sin(atan(g.y,g.x)*13.);if(k>.47)v*=.45;}
  if(k<.5*pup*(1.-.6*grin)){c=vec3(.05,.03,.06);v=0.;}
  if(length(g-vec2(.17,.2)-lw*.08)<.1)return mix(vec3(.6,.56,.6),vec3(1.,.97,.9),lampOn);}
 else if(m<3.5){c=mix(vec3(.26,.17,.17),vec3(.66,.62,.64),smoothstep(.5,1.,C.w));if(seed>4.)c=mix(c,vec3(.5,.27,.16),.6*(1.-smoothstep(.4,.8,C.w)));v*=.85;v+=.1*sin(p.x*60.+p.y*14.)*df;}
 else if(m<4.5){c=kPalto;v*=.9;float b=length(p.xy-vec2(.0,floor(p.y/.24+.5)*.24));if(b<.045&&p.y<-1.2)v+=.25;if(abs(p.x)<.012&&p.y<-1.1)v*=.4;}
 else if(m<5.5){c=kBas;if(D.y>2.5&&D.y<3.5)v+=.16*step(.55,sin(p.x*17.)*sin(p.y*17.));}
 else if(m<6.5){c=mix(kPalto.brg,vec3(.7,.6,.56),.5);if(sin(p.y*24.+p.x*3.)>.35)c*=.55;}
 else if(m<7.5){c=vec3(.25,.2,.24);v+=.3*pow(max(dot(reflect(-l,n),-rd),0.),9.);}
 else if(m<8.5){c=mix(kTen,vec3(.62,.2,.24),.5);v*=.88;}
 else{c=vec3(.8,.86,.9);float x=abs(fract(p.x*17.)-.5)*2.;float y=(p.y+.415-p.x*p.x*1.1)/.17;v=grin>.3&&(abs(y)>.1+.35*x*x*x+.12*h1(vec2(floor(p.x*17.),sign(y))))?.62-.4*smoothstep(.6,1.,x):.02;}
 if(fog<-.5)c=c;
 if(who>.5)v*=.0;
 return ramp(v,c,d);}
vec3 firtina(vec2 u,float d){
 float y=u.y*.5+.5;float v=.18+.3*(1.-y)+.18*fb(u*vec2(1.6,2.6)+vec2(T*.12,0.));vec3 c=vec3(.46,.5,.66);
 float m1=-.12+.55*fb(vec2(u.x*1.7+3.,1.))+.2*abs(fract(u.x*.9+.2)-.5);if(u.y<m1-.02){v=.2+.35*step(.0,sin(u.x*21.+u.y*34.+3.*fb(u*6.)))*smoothstep(m1-.5,m1,u.y);c=vec3(.38,.38,.56);}
 float m2=-.55+.5*fb(vec2(u.x*2.3+9.,4.));if(u.y<m2){v=.05+.1*fb(u*9.);c=vec3(.3,.27,.42);}
 return ramp(v,c,d);}
float kar(vec2 u,float z,float sp){vec2 g=u*z+vec2(T*sp*.55+sin(T*.3+z)*.3,T*sp);vec2 i=floor(g),f=fract(g)-.5;float r=h1(i+z);vec2 o=(vec2(r,fract(r*17.))-.5)*.7;return step(length(f-o),.05+.07*fract(r*31.))*step(.45,r);}
void main(){
 vec2 f=gl_FragCoord.xy,u=(2.*f-R)/R.y;float d=bay(f);vec3 col;float hit;
 vec2 lamp=L;
 if(room>.5){
  float pl=abs(fract(u.x*3.2+.1)-.5);float v=.17+.16*fb(vec2(u.x*3.,u.y*22.+floor(u.x*3.2+.6)*9.))-.16*step(.47,pl);
  float bk=min(abs(u.y-.42),abs(u.y+.5));if(bk<.05)v=.36-.12*step(.03,bk);if(abs(abs(u.x)-.66)<.04)v=.33;
  v*=.55+lampOn*1.1*exp(-dot(u-lamp,u-lamp)*1.3);col=ramp(v,vec3(.56,.34,.36),d);
  vec2 w=u*1.5/zoom+vec2(0.,mix(-.1,.17,step(1.3,zoom)));vec2 lw=lamp*1.5/zoom+vec2(0.,mix(-.1,.17,step(1.3,zoom)));
  vec3 y=yolcu(w,d,lw,hit);if(hit>.5)col=y;
 }else{
  col=firtina(u,d);
  float cy=abs(u.y-(.9+u.x*.16)-(scl-1.)*-.02);
  float sw=sin(T*.9)*.012*scl;vec2 q=(u-vec2(sw,-(1.-cab)*2.5-(scl>1.2?.02:0.)))*scl;q=rt(sin(T*.9)*.012)*q;
  float ar=max(abs(q.x)-.05,-(q.y-W.y));if(scl>1.2){if(ar<0.&&q.y<2.12)col=ramp(.2+.2*step(0.,q.x),vec3(.4,.36,.45),d);if(abs(u.y-(.88+u.x*.13))<.011)col=vec3(.06,.035,.08);if(bx(q-vec2(0,2.05),vec2(.32,.13),.08)<0.)col=ramp(.3,vec3(.45,.4,.48),d);}
  float sb=bx(q+vec2(0.,.1),W+vec2(.17,.36),.22),wb=bx(q,W,.16);
  vec2 lq=(lamp-vec2(sw,0.))*scl;
  if(sb<0.){float v=.42-.2*q.y/W.y*-.3+.55*lampOn*exp(-dot(q-lq,q-lq)*1.8);v-=.25*smoothstep(-.07,0.,sb);v+=.05*(fb(q*7.)-.5)*2.;
   if(abs(wb-.075)<.012&&scl<1.2)v-=.12;vec3 c=vec3(.72,.17,.14);v=v*.82-.05;float ps=fb(q*vec2(5.,2.6)+3.);v-=.2*smoothstep(.55,.72,ps);if(ps>.63)c=vec3(.38,.2,.17);v-=.12*smoothstep(.6,.9,ns(vec2(q.x*30.,q.y*2.)));v+=.2*step(.93,ns(vec2(q.x*8.+q.y*40.,q.y*5.)));
   if(q.y<-W.y-.13){c=vec3(.87,.82,.78);v*=.86;}if(scl>1.2&&abs(q.x)<.012&&q.y<W.y)v*=.4;
   if(q.y>W.y+.1){c=vec3(.88,.9,.95);v+=.2;}
   if(wb>0.)col=ramp(v,c,d);
   vec2 rv=vec2(abs(q.x)-W.x-.08,mod(q.y,.24)-.12);if(length(rv)<.018&&wb>0.)col=ramp(v-.3,c,d);}
  if(wb<0.){
   float bv=.12+.2*lampOn*exp(-dot(q-lq,q-lq)*1.2)+.05*step(.46,abs(fract(q.x*2.)-.5));vec3 bc=vec3(.4,.38,.52);
   vec2 bw=vec2(abs(q.x)-W.x*.55,q.y-.2);if(bx(bw,vec2(W.x*.3,.4),.06)<0.){bv=.32+.1*fb(q*4.+T*.2);bc=vec3(.42,.47,.64);}
   if(scl>1.2){bv=.72;bc=vec3(.93,.74,.62);}
   col=ramp(bv,bc,d);
   vec2 o=vec2(0.,mix(-.12,.17,step(1.3,zoom)));vec2 w=q*1.52/zoom+o,lw=lq*1.52/zoom+o;
   vec3 y=yolcu(w,d,lw,hit);if(hit>.5)col=y;
   float gl=step(.985,sin((q.x+q.y*.7)*5.+.6));if(gl>.5&&scl<1.2)col=mix(col,vec3(.75,.8,.9),.1);
   float ed=fb(q*8.+seed)*.2+wb;if(ed>-.02+.0){float fv=.45+.4*fb(q*22.)+.3*lampOn*exp(-dot(q-lq,q-lq)*2.);if(scl<1.2&&d<smoothstep(-.02,.13,ed)*1.5)col=ramp(fv,vec3(.66,.74,.86),d);}
   vec2 mp=q-vec2(.03,(-.4-o.y)/1.52*zoom);
   if(fog>0.){float r=length(mp*vec2(.9,1.15))/zoom+.12*fb(q*7.);if(d*.9<fog*smoothstep(.46,.1,r))col=ramp(.62+.18*fb(q*9.),vec3(.72,.76,.84),d);}
   if(ice>0.){float a=atan(mp.y,mp.x),r=length(mp)/zoom;float k=7.;a+=.5*fb(mp*7.);float s=abs(fract(a/6.2832*k)-.5)*2.;float br=abs(fract(r*17.-s*2.6)-.5)*2.;
    float cr=max(smoothstep(.17,.05,s*r*3.),smoothstep(.55,.95,br)*step(.05,r));if(r<ice*.52*(.75+.25*sin(a*k+1.))&&cr>d*.75)col=ramp(.75+.25*cr,vec3(.7,.85,.97),d);}
   if(wb>-.02)col=ramp(.12,vec3(.3,.2,.3),d);
  }
  if((sb>0.||scl>1.2)&&wb>0.){col=mix(col,vec3(.88,.92,1.),.85*max(kar(u,9.,1.2),max(kar(u,14.,1.6),kar(u,5.,1.))));}
 }
 gl_FragColor=vec4(col,1.);}`;
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255);
const GOZ=['#8fb3a4','#a7b7c9','#b48a5a','#93a06d','#9a7f6b','#7fa3bd'];
function Cizer(cv){
 const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 let pr,loc;
 const kur=()=>{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);loc={}};
 try{kur()}catch(e){console.error(e);return null}
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{try{kur()}catch(e){}});
 return(u,k)=>{
  const K=KISILER[k],y=K.yuz;gl.viewport(0,0,cv.width,cv.height);
  const all={T:0,cab:1,scl:1,zoom:1,pup:.8,blink:0,grin:0,fog:0,ice:0,yaw:0,room:0,lampOn:1,who:0,L:[-.3,.3],W:[.62,.84],...u,R:[cv.width,cv.height],seed:k*1.37%6.3,
   A:y.slice(0,4),B:y.slice(4,8),C:y.slice(8,12),D:y.slice(12,16),kTen:hx(K.ten),kPalto:hx(K.palto),kBas:hx(K.bas),kGoz:hx(GOZ[k%6])};
  for(const n in all){const v=all[n],l=loc[n]??=gl.getUniformLocation(pr,n);if(v.length)gl['uniform'+v.length+'fv'](l,v);else gl.uniform1f(l,v)}
  gl.drawArrays(gl.TRIANGLES,0,3)}
}
