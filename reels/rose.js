// animated rose avatar (shared with the Gloomlit app)
// ---- rose avatar (drawn per frame on a small canvas) ----
const S=320,rc=document.createElement("canvas");rc.width=rc.height=S;const r=rc.getContext("2d");
const hc=document.createElement("canvas");hc.width=hc.height=S;const h=hc.getContext("2d");
const lerp=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
function petal(g,cx,cy,ang,len,wid,hy){g.beginPath();for(let i=0;i<=24;i++){const t=i/24*Math.PI,rr=len*Math.pow(Math.sin(t),.8),a=ang+(t-Math.PI/2)*wid;const x=cx+rr*Math.cos(a),y=hy+(cy+rr*Math.sin(a)-hy)*.88;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const SP=Array.from({length:22},()=>[.1+rnd()*.8,rnd(),.08+rnd()*.08]);
function drawRose(t){
  const pulse=.5+.5*Math.sin(t*2*Math.PI/4);
  const bg=r.createRadialGradient(S*.5,S*.42,0,S*.5,S*.42,S*.62);
  bg.addColorStop(0,`rgb(${Math.round(25+150*(.55+.6*pulse)*.9)},24,22)`);bg.addColorStop(1,"#19060a");
  r.fillStyle=bg;r.fillRect(0,0,S,S);
  const sway=Math.sin(t*2*Math.PI/3)*.12,hx=S*.5+Math.sin(sway)*S*.25,hy=S*.4;
  const stem=[];for(let k=0;k<=20;k++)stem.push([S*.5+Math.sin(sway*(1-k/20))*S*.25*(1-k/20),hy+S*.12+(S*1.05-hy-S*.12)*k/20]);
  r.strokeStyle="rgb(34,85,38)";r.lineWidth=S*.03;r.beginPath();stem.forEach(([x,y],i)=>i?r.lineTo(x,y):r.moveTo(x,y));r.stroke();
  [[-1,9,1],[1,14,.85]].forEach(([side,k,sz])=>{const [bx,by]=stem[k];const a=(side>0?-35:215)*Math.PI/180+.1*Math.sin(t*2*Math.PI/3+side);
    petal(r,bx,by,a,S*.2*sz,.32,by);r.fillStyle="rgb(40,105,45)";r.fill()});
  const base=S*.3;h.clearRect(0,0,S,S);
  for(let L=0;L<7;L++){const f=1-L/7,br=1+.12*Math.sin(t*2*Math.PI/2.5-L*.7),R=base*(.25+.85*f)*br,n=L<3?5:4;
    const rot=L*.9+t*(.35+.08*L)*(L%2?1:-1),c=lerp([205,22,36],[90,0,12],L/7);
    for(let p=0;p<n;p++){const a=rot+p*2*Math.PI/n,off=R*.12;petal(h,hx+off*Math.cos(a),hy+off*Math.sin(a)*.85,a,R,L<3?.55:.7,hy);
      h.fillStyle=`rgb(${c})`;h.fill();h.strokeStyle=`rgb(${lerp(c,[255,90,100],.35)})`;h.lineWidth=2;h.stroke()}}
  h.globalCompositeOperation="source-atop";
  const sh=h.createRadialGradient(hx,hy,0,hx,hy,base*1.1);sh.addColorStop(0,"rgba(0,0,0,.55)");sh.addColorStop(.7,"rgba(0,0,0,0)");
  h.fillStyle=sh;h.fillRect(0,0,S,S);
  const hl=h.createRadialGradient(hx-S*.06,hy-S*.12,0,hx-S*.06,hy-S*.12,S*.22);hl.addColorStop(0,"rgba(255,120,120,.25)");hl.addColorStop(1,"rgba(255,120,120,0)");
  h.fillStyle=hl;h.fillRect(0,0,S,S);h.globalCompositeOperation="source-over";
  r.drawImage(hc,0,0);
  r.strokeStyle="rgb(70,0,10)";r.lineWidth=2;
  for(let k=0;k<3;k++){r.beginPath();for(let i=0;i<60;i++){const th=i/59*3.6*Math.PI+t*.5+k*2.1,rr=S*.0064*th;const x=hx+rr*Math.cos(th),y=hy+rr*Math.sin(th)*.9;i?r.lineTo(x,y):r.moveTo(x,y)}r.stroke()}
  SP.forEach(([x0,ph,sp],i)=>{const u=(ph+t*sp)%1,y=S*(1-u),x=x0*S+Math.sin(t*2+i)*S*.02,al=Math.sin(Math.PI*u)*.8;
    r.fillStyle=`rgba(255,200,170,${al})`;r.beginPath();r.arc(x,y,S*.013,0,7);r.fill()});
}
function putAvatar(g,cx,cy,av,t){
  const k=av/100,R=av/2+8*k;
  let grad;
  if(g.createConicGradient){grad=g.createConicGradient(t*3,cx,cy);grad.addColorStop(0,"#ffbe78");grad.addColorStop(.5,"#ff2850");grad.addColorStop(1,"#ffbe78")}
  else grad="#ff5a5a";
  g.save();g.strokeStyle=grad;g.lineWidth=5*k;g.shadowColor="rgba(255,70,70,.9)";g.shadowBlur=16*k;
  for(let i=0;i<2;i++){g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()}g.restore();
  drawRose(t);
  g.save();g.beginPath();g.arc(cx,cy,av/2,0,7);g.clip();g.drawImage(rc,cx-av/2,cy-av/2,av,av);g.restore();
}

