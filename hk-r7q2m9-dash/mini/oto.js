/* ミニゲーム共通：曲・効果音・キー操作 */
const MUSIC=()=>{const SR=32000,CH={G:[43,59,62,66,67],A:[45,57,61,64,69],Fs:[42,57,61,64,66],Bm:[47,59,62,66,69],F:[41,57,60,65,69],Dm:[38,57,60,65,69],Bb:[46,58,62,65,70],C:[48,55,60,64,67],Am:[45,57,60,64,67],E7:[40,56,59,62,64],Em:[40,55,59,64,67],D:[38,57,62,66,69],Eb:[39,58,63,67,70],F2:[41,57,60,65,69],Gm:[43,58,62,67,70]};
/* r は16分音符いくつ分かの刻み（奇数小節と偶数小節で交互）、m は小節ごとの音。一巡は A→A'→B→A' */
const LIST=[
/* からくり蔵：レ短調。歯車が 噛み合って いくような 三味線の 分散和音を 何度も 聞かせる */
{bpm:104,dry:1,prog:['Dm','Bb','C','Am'],kick:[0,8,10],clap:[4,12],bass:[[0,0],[6,0],[8,12],[14,0]],stab:[2,6,10,14],st:'piano',sec:[
 {i:'sha',r:[[2,2,2,2,4,4],[3,3,2,8]],m:[[74,77,81,77,74,69],[70,74,77,74],[72,76,79,76,72,67],[69,72,76,72],[74,77,81,82,81,77],[77,74,70,74],[76,79,84,79,76,72],[76,72,71,69]]},
 {i:'koto',r:[[3,3,2,4,4],[2,2,4,8]],m:[[81,77,74,77,81],[82,81,77,74],[79,76,72,76,79],[81,79,76,72],[74,77,81,86,84],[82,77,74,77],[79,84,79,76,72],[76,79,81,76]]},
 {i:'reed',r:[[8,8],[6,2,8]],m:[[77,81],[82,81,77],[79,76],[72,74,76],[81,86],[86,84,82],[84,79],[81,79,76]]},1]},
/* 手本引き：イ短調。胴元と 向き合う 間。低い 三味線と、間を 取る 太鼓 */
{bpm:84,dry:1,up:1.3,prog:['Am','F3','G2','E7'],kick:[0,6,8],clap:[12],bass:[[0,0],[6,0],[8,0],[12,12]],stab:[4,11],st:'organ',pads:1,sec:[
 {i:'sha',r:[[6,2,4,4],[3,3,10]],m:[[69,72,76,74],[77,76,72],[74,71,67,71],[68,71,76],[76,81,79,76],[77,81,77],[79,74,71,74],[76,74,71]]},
 {i:'koto',r:[[2,2,4,2,2,4],[4,4,8]],m:[[76,74,72,69,72,76],[77,72,69],[74,71,74,79,74,71],[68,71,74],[81,79,76,72,76,81],[84,81,77],[83,79,74,71,74,79],[80,76,74]]},
 {i:'horn',r:[[12,4],[8,8]],m:[[76,72],[77,72],[79,74],[80,76],[81,76],[84,81],[83,79],[80,71]]},1]},
/* 麻雀：ト長調。牌を かき混ぜる 音の ように 転がる 琴 */
{bpm:108,dry:1,up:1.2,prog:['G2','Em','C','D'],kick:[0,4,8,12],clap:[4,12],bass:[[0,0],[3,0],[6,12],[8,0],[11,0],[14,12]],stab:[2,5,10,13],st:'piano',sec:[
 {i:'koto',r:[[2,2,2,2,4,4],[3,3,2,4,4]],m:[[74,79,83,79,74,71],[76,79,83,79,76],[72,76,79,84,79,76],[78,74,69,74,78],[83,79,74,79,83,86],[83,79,76,71,76],[79,76,72,76,79,84],[81,78,74,69,74]]},
 {i:'wood',r:[[3,3,4,2,4],[2,2,4,8]],m:[[83,86,83,79,74],[76,79,83,76],[84,79,76,72,76],[78,81,86,78],[79,83,86,83,79],[83,79,76,71],[76,79,84,79,76],[81,78,74,69]]},
 {i:'reed',r:[[8,8],[4,4,8]],m:[[79,83],[83,79,76],[84,79],[78,81,86],[86,83],[79,76,83],[84,79],[81,78,74]]},1]},
/* 伍流風（ゴ・リューフ）：ニ長調。朝の 場を 歩く 足どり。琴の 分散和音に 三味線が 応える（2026-12-23） */
{bpm:112,dry:1,up:1.35,prog:['D','Bm','G','A'],kick:[0,7,8],clap:[4,12],bass:[[0,0],[4,12],[8,0],[11,0],[14,12]],stab:[2,6,10,13],st:'piano',sec:[
 {i:'koto',r:[[3,3,2,4,4],[2,2,4,8]],m:[[78,81,78,74,69],[71,74,78,74],[79,83,79,74,71],[73,76,81,76],[78,81,86,81,78],[78,74,71,74],[79,74,71,74,79],[76,73,76,69]]},
 {i:'sha',r:[[2,2,4,2,2,4],[4,4,8]],m:[[74,78,81,78,74,69],[71,78,74],[71,74,79,74,71,67],[73,81,76],[81,78,74,78,81,86],[83,78,74],[79,83,79,74,71,74],[76,73,69]]},
 {i:'reed',r:[[8,8],[6,2,8]],m:[[78,81],[83,81,78],[79,74],[76,78,81],[86,81],[83,86,83],[79,83],[81,76,73]]},1]}];
CH.E=[40,56,59,64,68];CH.G2=[43,55,59,62,67];CH.Am3=[45,57,60,64,69];CH.F3=[41,57,60,65,69];for(const s of LIST)s.sec=s.sec.map(q=>typeof q=='number'?s.sec[q]:q);
const hz=m=>440*2**((m-69)/12),tab=h=>{const t=new Float32Array(2049);for(let i=0;i<2049;i++)for(let n=0;n<h.length;n++)t[i]+=h[n]*Math.sin(2*Math.PI*(n+1)*i/2048);return t};
const T={str:tab([1,.55,.38,.24,.15,.1,.06,.04]),lead:tab([1,.5,.36,.25,.18,.13,.09,.06]),horn:tab([1,.62,.3,.13,.05]),reed:tab([1,.06,.42,.05,.17,.03,.06]),saw:tab([1,.5,.33,.25,.2,.14,.1]),organ:tab([1,.7,.12,.4,0,.12]),bass:tab([1,.32,.12,.05])};
const LV={koto:.84,sha:1.05,wood:.36,str:.115,lead:.122,horn:.15,reed:.135},ST={piano:.07,organ:.028,saw:.02};
const held=(k,m,s)=>{const n=Math.round((s+.12)*SR),a=new Float32Array(n),w=T[k],f=hz(m),at=k=='str'?.07:.018;for(const[dt,v]of k=='str'||k=='lead'||k=='saw'?[[.9962,.55],[1,.7],[1.0041,.55]]:[[1,1]]){let p=(m*37+dt*999)%1;for(let i=0;i<n;i++){const t=i/SR;p+=f*dt*(1+.003*Math.sin(t*33)*Math.min(1,Math.max(0,t-.25)*2))/SR;p-=p|0;const q=p*2048,j=q|0;a[i]+=(w[j]+(w[j+1]-w[j])*(q-j))*v*Math.min(1,t/at)*Math.min(1,(n-i)/(SR*.11))*(.72+.28*Math.exp(-t*5))}}return a};
const struck=(k,m)=>{const[len,P]=k=='piano'?[1.1,[[1,1,4.5],[2.002,.45,6],[3.006,.22,8],[4.01,.1,11]]]:[.9,[[1,1,6],[3.93,.22,16]]],n=len*SR|0,a=new Float32Array(n),f=hz(m);for(const[r,v,d]of P)for(let i=0;i<n;i++){const t=i/SR;a[i]+=v*Math.sin(2*Math.PI*f*r*t)*Math.exp(-t*d)}for(let i=0;i<n;i++)a[i]*=Math.min(1,i/60)*Math.min(1,(n-i)/3000);return a};
const pluck=(k,m)=>{const n=SR*(k=='sha'?1.1:k=='shaL'?2.1:1.8)|0,a=new Float32Array(n),lg=k=='shaL',P=lg?Math.round(SR/hz(m)-.07):SR/hz(m)-.5,N=P|0,fr=P-N,len=N+1,d=new Float32Array(len+1),c=k[0]=='s'?.72:.55,keep=k=='sha'?.993:lg?10**(-3/(3.6*hz(m))):.9965;let s=m*7919,lp=0,w=0,pr=0;for(let i=0;i<len;i++){s=(s*16807)%2147483647;lp+=((s/1073741823-1)-lp)*c;d[i]=lp}
 for(let i=0;i<n;i++){const r=(w+1)%len,x=d[w]*fr+d[(w+len-N)%len]*(1-fr),y=(lg?x*.93+pr*.07:(x+pr)*.5)*keep;pr=x;a[i]=x*Math.min(1,i/40)*Math.min(1,(n-i)/4000);d[w]=y;w=r}if(!lg)return a;/* 長い音は弦の長さを整数で回し、読む速さで高さを合わせる */const z=new Float32Array(n),v=hz(m)*(P+.07)/SR;for(let i=0;i<n;i++){const q=i*v,j=q|0;z[i]=j+1<n?a[j]+(a[j+1]-a[j])*(q-j):0}return z};
const kick=()=>{const n=SR*.26|0,a=new Float32Array(n);let p=0;for(let i=0;i<n;i++){const t=i/SR;p+=2*Math.PI*(50+190*Math.exp(-t*42))/SR;a[i]=(Math.sin(p)+.22*Math.sin(2*p)*Math.exp(-t*25)+1.15*Math.sin(2*Math.PI*(300*t-260*t*t))*Math.exp(-t*30))*Math.exp(-t*13)*Math.min(1,i/25)*Math.min(1,(n-i)/800)}return a};
const noise=(len,dec,lo,hi)=>{const n=len*SR|0,a=new Float32Array(n);let s=4711,x=0,y=0;for(let i=0;i<n;i++){s=(s*16807)%2147483647;const v=s/1073741823-1;x+=(v-x)*hi;y+=(x-y)*lo;a[i]=(x-y)*Math.exp(-i/SR*dec)*Math.min(1,i/30)}return a};
/* ---- 「蔵の昼下がり」だけの管弦楽。旋律・進行・拍は LIST のまま、楽器だけを受け持つ。左右二本ぶんを続けて返す ---- */
const orchestra=(s,part)=>{const u=SR*60/s.bpm/4,L=Math.round(u*16*32),out=[new Float32Array(L),new Float32Array(L)],rhy=new Float32Array(L),on=p=>!part||part==p,at=(b,x)=>(b*16+x+(s.sw&&x%2?s.sw*2:0))*u,memo={};
 const bump=(f,c,w,g)=>g*Math.exp(-(((Math.log2(f/c))/w)**2));
 /* 音の高さごとに、胴の鳴りを通した倍音の並びを作る */
 const V={vln:{h:(n,f)=>1/n**1.05*(.45+bump(f,480,.5,.7)+bump(f,1100,.45,.55)+bump(f,2900,.6,.9))/(1+(f/5200)**4),pl:6,det:.0032,vib:.0042,vr:5.6,a:.05,rel:.12,dark:.3,noise:.012},
  vla:{h:(n,f)=>1/n**1.15*(.5+bump(f,350,.55,.8)+bump(f,900,.5,.4))/(1+(f/3000)**4),pl:4,det:.003,vib:.003,vr:5.1,a:.14,rel:.2,dark:.4,noise:.006},
  cla:{h:(n,f)=>(n%2?1/n**1.15:.05+.012*n)*(n>1?.62:1)/(1+(f/3600)**4),pl:1,det:0,vib:.0012,vr:4.8,a:.03,rel:.07,dark:.4,noise:.006},
  hrn:{h:(n,f)=>[0,1,.95,.62,.4,.24,.14,.085,.05,.03,.018][n]||0,pl:3,det:.0034,vib:.0014,vr:4.6,a:.055,rel:.16,dark:.7,noise:.004}};
 const tabs=(k,m)=>memo['t'+k+m]??=(()=>{const f=hz(m),A=new Float32Array(2049),B=new Float32Array(2049),N=Math.min(28,13000/f|0);let e=0;for(let n=1;n<=N;n++){const a=V[k].h(n,n*f);e+=a*a;const ph=n*n*.7;for(let i=0;i<2049;i++){const q=a*Math.sin(2*Math.PI*(n*i%2048)/2048+ph);A[i]+=q;B[i]+=q*Math.exp(-(n-1)*V[k].dark)}}e=1/Math.sqrt(e);for(let i=0;i<2049;i++){A[i]*=e;B[i]*=e}return[A,B]})();
 const bow=(k,m,l,soft)=>memo[k+m+'_'+l+soft]??=(()=>{const v=V[k],[A,B]=tabs(k,m),d=l*u/SR,n=Math.round((d+v.rel)*SR),o=[new Float32Array(n),new Float32Array(n)],f=hz(m);let sd=m*131+l*17+7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;rnd();
  for(let pl=0;pl<v.pl;pl++){const c=v.pl>1?pl/(v.pl-1)*2-1:0,dt=f*(1+v.det*(c*.8+(rnd()-.5)*.6)),vr=v.vr*(.92+.16*rnd()),vp=rnd()*6.28,lag=pl?rnd()*.014:0,pan=.5+(v.pl>1?.34*((pl*5+2)%v.pl/(v.pl-1)*2-1):0),gl=Math.cos(pan*1.5708)/Math.sqrt(v.pl),gr=Math.sin(pan*1.5708)/Math.sqrt(v.pl);let p=rnd()*2048,nz=0,w=0,vb=0;
   for(let i=0;i<n;i++){const t=i/SR-lag;if(!(i&15))vb=1+v.vib*Math.sin(vr*6.283*t+vp)*Math.min(1,Math.max(0,(t-.12)*3.5));p+=dt*vb*2048/SR;if(p>=2048)p-=2048;if(t<0)continue;const j=p|0,q=p-j,x=Math.min(1,t/(v.a*(soft?1.8:1))),z=t>d?Math.max(0,1-(t-d)/(v.rel-lag-.002)):1,env=x*x*(3-2*x)*z*z*(3-2*z),br=(soft?.5:.72+.35*Math.exp(-t*5))*env+.12*Math.sin(Math.min(1,t/d)*3.14);
    const a=A[j]+(A[j+1]-A[j])*q,b=B[j]+(B[j+1]-B[j])*q;w+=((rnd()-.5)-w)*.35;nz=w*v.noise*(1+5*Math.exp(-t*40));const y=(b+(a-b)*br+nz)*env;o[0][i]+=y*gl;o[1][i]+=y*gr}}let e=0;for(const c of o)for(const y of c)e+=y*y;const g=.6/Math.sqrt(e/(d*SR));for(const c of o)for(let i=0;i<n;i++)c[i]*=g;return o})();
 /* 弦をはじく音（ピチカート）と鉄琴 */
 const pizz=(m,d)=>memo['p'+m]??=(()=>{const n=SR*d|0,a=new Float32Array(n),f=hz(m);for(let h=1;h<12&&h*f<9000;h++){const g=Math.sin(h*.55)/h**1.1*(.6+bump(h*f,420,.8,.7)),k=(5.5+h*2.6)*(.55+f/420);for(let i=0;i<n;i++)a[i]+=g*Math.sin(6.2832*f*h*(1+h*h*.00012)*i/SR)*Math.exp(-i/SR*k)}for(let i=0;i<n;i++)a[i]*=Math.min(1,i/90)*Math.min(1,(n-i)/1200);return a})();
 /* 主役の三味線。前の版と同じ音で、音符の長さで止める */
 const sha=(m,d,lg)=>memo['s'+m+'_'+d+lg]??=(()=>{const a=pluck(lg?'shaL':'sha',m);if(s.low){let p=0,q=0;for(let i=0;i<a.length;i++){p+=(a[i]-p)*.42;q+=(p-q)*.6;a[i]=q}}const n=Math.min(a.length,Math.round(d*u)),z=a.slice(0,n),f=SR*.05|0;for(let i=0;i<f;i++)z[n-1-i]*=i/f;return z})();
 const bell=m=>memo['b'+m]??=(()=>{const n=SR*.8|0,a=new Float32Array(n),f=hz(m);for(const[q,g,k]of[[1,1,5.5],[2.76,.28,13],[5.4,.1,26]])if(f*q<14000)for(let i=0;i<n;i++)a[i]+=g*Math.sin(6.2832*f*q*i/SR)*Math.exp(-i/SR*k);for(let i=0;i<n;i++)a[i]*=Math.min(1,i/50)*Math.min(1,(n-i)/2500);return a})();
 const put=(a,t,v,pan=0)=>{const two=a.length==2&&a[0].length;for(let c=0;c<2;c++){const x=two?a[c]:a,g=v*(two?(c?1+pan*.5:1-pan*.5):Math.cos((c?1-pan:1+pan)*.7854)),o=out[c];let j=Math.round(t)%L;for(let i=0;i<x.length;i++){o[j]+=x[i]*g;if(++j==L)j=0}}},hit=(a,t,v)=>{let j=Math.round(t)%L;for(let i=0;i<a.length;i++){rhy[j]+=a[i]*v;if(++j==L)j=0}};
 const LEAD=[['sha',0,1.75,0],['sha',0,1.75,0],s.third=='sha'?['sha',0,1.75,0]:['hrn',-12,.235,.2],['sha',0,1.75,0]],/* 旋律と掛け合う中低音。和音の中の音だけで、上下に動く */COUNTER=[[64,67],[67,62],[60,64],[65,60]],K=kick(),CL=noise(.2,24,.12,.5),HT=noise(.05,90,.55,.95);
 for(let b=0;b<32;b++){const k=b>>3,q=s.sec[k],c=CH[s.prog[b%4]],R=q.r[b%2],M=q.m[b%8],[ins,oct,lv,pn]=LEAD[k];
  if(on('mel')){let x=0;R.forEach((d,i)=>{put(ins=='sha'?sha(M[i]+(s.low||0),d,k==2):bow(ins,M[i]+oct,d,0),at(b,x),lv*(x?d>=4?1:.92:1.06),pn);x+=d})}
  if(on('pad')){for(let i=1;i<5;i++)put(bow('vla',c[i],14,1),at(b,0),k==0?.04:k==2?.036:.042,[0,.5,.2,-.2,-.5][i]);if(k)put(bow('vln',c[k==2?4:3]+12,14,1),at(b,0),k==2?.04:.03,-.4);if(k==3)if(k%2||k==2&&s.third=='sha')COUNTER[b%4].forEach((m,i)=>put(bow(k==1?'vla':'hrn',m,7,0),at(b,i*8),k==1?.065:.055,.45))}
  if(on('stab'))for(const p of s.stab)for(let i=1;i<5;i++)put(pizz(c[i],.5),at(b,p)+i*90,.17,[0,-.45,-.15,.15,.45][i]);
  if(on('bell')&&b%2&&k!=2)[2,3,4].forEach((i,n)=>put(bell(c[i]+12),at(b,10+n*2),.06+.008*n,.5));
  if(on('bass')){put(bow('vla',c[0],14,1),at(b,0),.06,.2);for(const[p,o]of s.bass)put(pizz(c[0]+o,.6),at(b,p),.2,.1)}
  if(on('drum')){for(const p of s.kick)hit(K,at(b,p),.32);for(const p of s.clap)hit(CL,at(b,p),.52);for(let p=2;p<16;p+=4)hit(HT,at(b,p),.045)}}
 /* 舞台の広がり：50ミリ秒より前に終わる近い壁の跳ね返りだけ。後を追う響きは付けない */
 const D=out.map(a=>a.slice());[[.011,.17,0],[.019,.15,1],[.029,.11,1],[.041,.08,0]].forEach(([t,g,x])=>{const o=t*SR|0;for(let c=0;c<2;c++)for(let i=0,j=o;i<L;i++){out[c][j]+=D[c^x][i]*g;if(++j==L)j=0}});
 const duck=new Float32Array(L).fill(1);for(let b=0;b<32;b++)for(const p of s.kick){const t=Math.round(at(b,p));for(let i=0,n=SR*.2|0;i<n;i++)duck[(t+i)%L]=Math.min(duck[(t+i)%L],1-.18*Math.min(1,i/200)*(1-i/n))}
 const r=new Float32Array(L*2);let e=0;for(let c=0;c<2;c++)for(let i=0;i<L;i++){const v=out[c][i]*duck[i]+rhy[i];r[c*L+i]=v;e+=v*v}if(part)return r;const g=.1/Math.sqrt(e/L/2);for(let i=0;i<L*2;i++){const v=r[i]*g;r[i]=Math.abs(v)<.6?v:Math.sign(v)*(.6+.35*Math.tanh((Math.abs(v)-.6)/.35))}return r};
const compose=(id,part)=>{if(LIST[id].orch)return orchestra(LIST[id],part);const s=LIST[id],u=SR*60/s.bpm/4,bars=32,L=Math.round(u*16*bars),ton=new Float32Array(L),rhy=new Float32Array(L),memo={};
 const at=(bar,x)=>(bar*16+x+(s.sw&&x%2?s.sw*2:0))*u,on=p=>!part||part==p;
 const note=(k,m,l)=>T[k]?held(k,m,l*u/SR*.92):memo[k+m]??=(k=='piano'||k=='wood'?struck:pluck)(k,m),put=(o,a,t,v)=>{let j=Math.round(t)%L;for(let i=0;i<a.length;i++){o[j]+=a[i]*v;if(++j==L)j=0}};
 /* dry の曲は、こだまを付けず、弾いた音も音符の長さで止める */const cut=(a,l)=>{if(!s.dry)return a;const n=Math.min(a.length,Math.round(l*u)),z=a.slice(0,n),f=Math.min(n,SR*.05|0);for(let i=0;i<f;i++)z[n-1-i]*=i/f;return z};const K=kick(),CL=noise(.2,24,.12,.5),HT=noise(.05,90,.55,.95);
 for(let b=0;b<bars;b++){const q=s.sec[b>>3],c=CH[s.prog[b%4]],R=q.r[b%2],M=q.m[b%8];let x=0;if(on('mel'))R.forEach((d,i)=>{put(ton,cut(note(q.i,M[i],d),d),at(b,x),LV[q.i]*(s.up&&q.i=='koto'?s.up:1));x+=d});
  if(on('stab'))for(const p of s.stab)for(let i=1;i<5;i++)put(ton,cut(note(s.st,c[i],1.6),2),at(b,p),ST[s.st]);
  if(on('pad')&&(s.pads||(b>>3)==2))for(let i=1;i<5;i++)put(ton,note('str',c[i],15.5),at(b,0),.013);
  if(on('bass'))for(const[p,o]of s.bass)put(ton,held('bass',c[0]+(c[0]<41?12:0)+o,1.5*u/SR),at(b,p),.075);
  if(on('drum')){for(const p of s.kick)put(rhy,K,at(b,p),.36);for(const p of s.clap)put(rhy,CL,at(b,p),.62);for(let p=2;p<16;p+=4)put(rhy,HT,at(b,p),.07)}}
 const dry=ton.slice();if(!s.dry)for(const[k,v]of[[3,.2],[6,.1],[9,.05]]){const o=Math.round(k*u);for(let i=0;i<L;i++)ton[(i+o)%L]+=dry[i]*v}
 const duck=new Float32Array(L).fill(1);for(let b=0;b<bars;b++)for(const p of s.kick){const t=Math.round(at(b,p));for(let i=0,n=SR*.22|0;i<n;i++)duck[(t+i)%L]=Math.min(duck[(t+i)%L],1-.5*Math.min(1,i/200)*(1-i/n))}
 for(let i=0;i<L;i++)ton[i]=ton[i]*duck[i]+rhy[i];if(part)return ton;let e=0,m=0;for(const v of ton){e+=v*v;m=Math.max(m,Math.abs(v))}const g=.1/Math.sqrt(e/L);for(let i=0;i<L;i++){const v=ton[i]*g;ton[i]=Math.abs(v)<.6?v:Math.sign(v)*(.6+.35*Math.tanh((Math.abs(v)-.6)/.35))}return ton};
compose.LIST=LIST;compose.CH=CH;return compose};

/* 伍流風だけ：コードの 合奏（bgm_code.mp3）を 使う。前後に のりしろが あり、輪は 0.2秒から 68.5714秒ぶん */
let BMODE=1;
/* 曲と 効果音。Oto.bgm(番号) で 鳴らし、Oto.bgm(-1) で 止める。曲の 音色は 荷積みと 同じ 作り */
const Oto=(()=>{const SR=32000;let au=null,cur=null,want=-1,on=true,worker=null;const built={},asked=new Set;
 const ready=(i,a)=>{asked.delete(i);const u=au.createBuffer(1,a.length,SR);u.getChannelData(0).set(a);built[i]=u;play()};
 const make=i=>{if(built[i]||asked.has(i))return;asked.add(i);if(i==30){fetch('bgm_code.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>au.decodeAudioData(b,y,n))).then(u=>{asked.delete(30);built[30]=u;play()}).catch(()=>{asked.delete(30);if(want==30){want=3;play()}});return}const late=()=>setTimeout(()=>ready(i,MUSIC()(i)),50);try{if(!worker){worker=new Worker(URL.createObjectURL(new Blob([`const M=(${MUSIC})();onmessage=e=>{const a=M(e.data);postMessage([e.data,a],[a.buffer])}`],{type:'text/javascript'})));worker.onmessage=e=>ready(...e.data)}worker.postMessage(i)}catch(e){late()}};
 const stop=()=>{if(!cur)return;const n=au.currentTime;cur.v.gain.cancelScheduledValues(n);cur.v.gain.setTargetAtTime(0,n,.15);cur.s.stop(n+.8);cur=null};
 function play(){if(!on||!au||want<0||cur?.i===want)return;if(!built[want])return make(want);stop();const s=au.createBufferSource(),v=au.createGain(),n=au.currentTime;s.buffer=built[want];s.loop=true;if(want==30){s.loopStart=.2;s.loopEnd=.2+60/112*128}v.gain.setValueAtTime(.0001,n);v.gain.linearRampToValueAtTime(want==30?1.2:.8,n+.3);s.connect(v).connect(au.destination);want==30?s.start(0,.2):s.start();cur={s,v,i:want}}
 const wake=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback';au=au||new(window.AudioContext||webkitAudioContext)();if(au.state!='running')au.resume();play()}catch(e){}};
 for(const k of['pointerdown','keydown'])addEventListener(k,wake,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(au)document.hidden?au.suspend():au.resume()});
 const tone=(f,f2,d,ty='sine',v=.1,w=0)=>{if(!au)return;const t=au.currentTime+w,o=au.createOscillator(),a=au.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.005);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(au.destination);o.start(t);o.stop(t+d+.02)};
 let nb=null;const hiss=(f,d,v,w=0,q=1)=>{if(!au)return;if(!nb){nb=au.createBuffer(1,SR/2,SR);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const t=au.currentTime+w,s=au.createBufferSource(),b=au.createBiquadFilter(),g=au.createGain();s.buffer=nb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(au.destination);s.start(t);s.stop(t+d)};
 return{wake,tone,hiss,bgm(i){want=i==3&&BMODE?30:i;i<0?stop():play()},toggle(){on=!on;on?play():stop();return on},get on(){return on}}})();
/* 矢印・決定キーと パッドで、いま 出ている ボタンを 動く（ページ側が 盤を 直接 動かす 時は Keys.grab に 関数を 入れる） */
const Keys={grab:null};{const list=()=>{const top=[...document.querySelectorAll('[data-modal]')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position=='fixed'&&e.getClientRects().length).pop()||document;return[...top.querySelectorAll('button:not(:disabled),a[href]')].filter(e=>e.getClientRects().length)};
 const move=d=>{const L=list();if(!L.length)return;const c=document.activeElement;if(!L.includes(c))return L[0].focus();const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let b=null,bs=1e9;for(const e of L){if(e==c)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy,[a,s]={left:[-x,y],right:[x,y],up:[-y,x],down:[y,x]}[d];if(a<4)continue;const v=a+Math.abs(s)*2.2;if(v<bs){bs=v;b=e}}b?.focus()};
 const act=k=>{if(Keys.grab&&!document.querySelector('[data-modal]:not([hidden])')&&Keys.grab(k))return true;if(k=='ok'){if(document.activeElement?.tagName=='BUTTON')document.activeElement.click();else list()[0]?.focus()}else if(k=='back')(document.querySelector('[data-modal]:not([hidden])')||document).querySelector('[data-back]')?.click();else move(k);return true};
 const KM={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Enter:'ok',' ':'ok',z:'ok',x:'back',Escape:'back'};
 addEventListener('keydown',e=>{const k=KM[e.key];if(!k)return;e.preventDefault();act(k)});
 let was={};const poll=()=>{try{const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(p){const b=i=>!!p.buttons[i]?.pressed,n={left:b(14)||p.axes[0]<-.5,right:b(15)||p.axes[0]>.5,up:b(12)||p.axes[1]<-.5,down:b(13)||p.axes[1]>.5,ok:b(0),back:b(1)};for(const k in n)if(n[k]&&!was[k]){Oto.wake();act(k)}was=n}}catch(e){}requestAnimationFrame(poll)};poll()}
/* 本編の 中で 開かれた 時の やりとり */
const QS=new URLSearchParams(location.search),EMBED=QS.has('embed')&&parent!==window;
