import{o as zt,q as ht,r as $e,u as Be,w as Ge,d as St,b as ft,x as At,l as Ct,t as je,y as Ft,g as Tt,z as Lt}from"./index-alx45MXq.js";import{B as It,b as Oe,S as Je,A as Pt,V as X,P as Et,c as Nt,W as Ut,d as qt,G as Wt,O as Gt,I as dt,e as jt,D as Xt,a as xe,M as Rt,C as De,f as Bt,E as we,Q as Dt,g as ut}from"./three.module-BxSb6fLV.js";const Yt=`
  float u = clamp((elapsed-reaction.y)*.0038*releaseFX.z,0.,1.);
  float ease = smoothstep(.0,1.,u);
  float peak = sin(3.14159*u);
  float style = releaseFX.x;
  float power = releaseFX.y;
  vec3 axis=sign(reaction.z)*(abs(reaction.z)<1.5 ? vec3(1,0,0) :
                    abs(reaction.z)<2.5 ? vec3(0,1,0) : vec3(0,0,1));
  vec3 turn=axis.zxy;
  float angle=.0;
  vec3 drift=vec3(0.);
  float size=1.-ease;
  if(style<.5){
    // Gập lần lượt như bản lề.
    angle=1.48*ease;
    drift=.29*ease*axis-.12*peak*axis.yzx;
    size=1.-smoothstep(.08,1.,u);
  }else if(style<1.5){
    // Thu hai đầu về giữa, kéo dài như thạch trước khi tan.
    point+=axis*dot(point,axis)*peak*.41;
    drift=axis*ease*.87;
  }else if(style<2.5){
    // Tan như bong bóng và nổi lên theo phương thẳng đứng màn hình.
    drift=vec3(frame[0].y,frame[1].y,frame[2].y)*ease*(.6+.22*sin(dot(instanceMatrix[3].xyz,vec3(1.73,3.17,2.1))));
    size*=1.+peak*.19;
  }else if(style<3.5){
    // Lượn xoắn quanh trục hàng.
    angle=2.65*ease;
    turn=axis;
    drift=.26*peak*(cos(angle)*axis.zxy+sin(angle)*axis.yzx);
  }else if(style<4.5){
    // Ép dẹt theo trục hàng rồi bung thành điểm sáng.
    point-=axis*dot(point,axis)*smoothstep(.0,.53,u)*.92;
    size=1.-smoothstep(.23,1.,u);
    drift=.14*peak*axis;
  }else{
    // Đảo khối lần lượt từ tâm ra hai đầu.
    turn=axis.yzx;
    angle=2.1*ease;
    drift=axis*.33*ease+turn*peak*.19;
    size*=1.+.13*peak;
  }
  if(angle!=.0){
    float c=cos(angle), sn=sin(angle);
    point=point*c+cross(turn,point)*sn+turn*dot(turn,point)*(1.-c);
    N=frame*(normal*c+cross(turn,normal)*sn+turn*dot(turn,normal)*(1.-c));
  }
  point=point*size+drift*(.68+.32*power);
  pulse=vec2((.31+.4*power)*peak,1.-ease);
`,_t=`
 attribute vec4 velocity;
 attribute vec4 ink;
 varying vec4 glow;
 varying float kind;
 uniform float elapsed, unit;
 uniform vec3 releaseFX;
 varying float spin;
 void main(){
   float t=clamp((elapsed-velocity.w)*.0026*releaseFX.z,0.,1.);
   spin=t*5.+velocity.w*.031;
   float wave=smoothstep(.0,.34,t)*(1.-smoothstep(.29,1.,t));
   kind=ink.w;
   vec4 center=modelViewMatrix*vec4(position,1.);
   vec3 step3=(modelViewMatrix*vec4(velocity.xyz,0.)).xyz;
   if(releaseFX.x==1.)center.xyz+=step3*(1.-t)*(1.-t);
   else center.xyz+=step3*t*(1.42-.54*t);
   if(kind>2.5)center.y+=t*(1.4-1.96*t);
   else if(kind>.5)center.y+=releaseFX.x==2. ? t*.78 : t*(.42-.81*t);
   gl_Position=projectionMatrix*center;
   float pearl=.14+.14*fract(velocity.w*.167);
   float scale=kind<.5?1.87:kind<1.5?pearl:kind<2.5?.51:.33;
   gl_PointSize=clamp(unit*scale*sqrt(wave),1.,150.);
   glow=vec4(mix(ink.rgb,vec3(1.),.11+.52*(1.-t)),wave);
 }
`,Zt=`
 varying vec4 glow;
 varying float kind, spin;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;
   float d=dot(p,p);
   if(d>1.||glow.a<.008)discard;
   float k=.0;
   if(kind<.5){
     k=.42*pow(1.-d,3.);
   }else if(kind>2.5){
     float c=cos(spin), s=sin(spin);
     vec2 a=abs(mat2(c,s,-s,c)*p);
     k=1.-smoothstep(.0,.18,max(a.x-.12-.17*abs(c),a.y-.68));
   }else if(kind<1.5){
     k=(.6+.72*exp(-25.*dot(p+vec2(.22,.32),p+vec2(.22,.32))))*(1.-smoothstep(.56,1.,d));
   }else{
     vec2 a=abs(p);
     k=max(1.8*exp(-13.*d),exp(-18.*min(a.x,a.y))*(1.-d));
   }
   gl_FragColor=vec4(glow.rgb,k*glow.a);
 }
`;function Qt(t){const a=navigator.hardwareConcurrency<=4?36:84,l={value:new X(0,0,1)};let g=-1;const r=new It,p=new Oe(new Float32Array(a*3),3),i=new Oe(new Float32Array(a*4),4),x=new Oe(new Float32Array(a*4),4);r.setAttribute("position",p),r.setAttribute("velocity",i),r.setAttribute("ink",x);const w={value:1},d=new Je({vertexShader:_t,fragmentShader:Zt,uniforms:{elapsed:t,unit:w,releaseFX:l},transparent:!0,blending:Pt,depthWrite:!1}),v=new Et(r,d);v.frustumCulled=!1,v.renderOrder=3.5;let y=0;function C(){v.visible=!1,y=0}C();function E(F,I,T,U,n){const c=F.n,k=(F.seed+3*F.lines+F.combo*4+(F.feverMoves??0))%6,z=g=k===g?(k+1)%6:k,A=[5,8,10,15].includes(F.combo)||I.faceClear||I.lineCount>=4,N=(A?1:Math.min(.84,.32+.035*F.combo+.12*(I.lineCount-1)+.12*I.cascades))*(T?.72:1);l.value.set(z,N,T?1.65:A?.88:1.06);const Q=Math.min(a,Math.ceil((.8+2.3*N)*n),Math.round(6+N*N*64)),be=(F.lines+F.seed)%2?1:-1,ce=new Map,Ie=j=>[Math.floor(j/c),c*c+Math.floor(j/(c*c))*c+j%c,2*c*c+j%(c*c)];if(I.axes.length>1)for(const j of new Set(I.removed))for(const O of Ie(j))ce.set(O,(ce.get(O)??0)+1);function oe(j,O){let V="XYZ".indexOf(I.axes[0]);if(ce.size){const he=Ie(j).map(me=>ce.get(me)??0);V=he.indexOf(Math.max(...he))}const $=O.getComponent(V)/(c-1),W=$<0?1:-1,G=Math.min(1,O.distanceTo(U)/c),se=(.86*(z===1?1-2*Math.abs($):z===4?2*Math.abs($):z===2||z===5?G:.5+be*$)+.14*G)*(T?76:A?214:167),pe=z===1?W:z===5?-W:be;return{delay:se,direction:(V+1)*pe}}function ue(j,O,V,$){const W=Math.floor($*Q/n);for(;y<W&&y<a;){const G=y*2.39996+z*1.37+F.combo,de=(.68+1.83*N)*(.72+.28*Math.sin(G*1.53)),se=y%5===0?0:y%3===0?2:z===5||z===0||A&&y%2===1?3:z===3?2:1;p.setXYZ(y,j.x,j.y,j.z),i.setXYZW(y,se?de*Math.sin(G):0,se?de*Math.sin(G*2.72):0,se?de*Math.cos(G):0,V+12+y%4*8),x.setXYZW(y,O.r,O.g,O.b,se),y++}}return{motion:oe,scatter:ue,duration:T?375:A?700:580,power:N}}function te(){y&&(p.needsUpdate=i.needsUpdate=x.needsUpdate=!0,r.setDrawRange(0,y),v.visible=!0)}function b(){r.dispose(),d.dispose()}return{mesh:v,begin:E,flush:te,reset:C,dispose:b,unit:w,releaseFX:l}}const Ce=new X;function ee(t,a,l,g,r,p){const i=2*Math.PI*r/4,x=Math.max(p-2*r,0),w=Math.PI/4;Ce.copy(a),Ce[g]=0,Ce.normalize();const d=.5*i/(i+x),v=1-Ce.angleTo(t)/w;return Math.sign(Ce[l])===1?v*d:x/(i+x)+d+d*(1-v)}class Ke extends Nt{constructor(a=1,l=1,g=1,r=2,p=.1){const i=r*2+1;if(p=Math.min(a/2,l/2,g/2,p),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:a,height:l,depth:g,segments:r,radius:p},i===1)return;const x=this.toNonIndexed();this.index=null,this.attributes.position=x.attributes.position,this.attributes.normal=x.attributes.normal,this.attributes.uv=x.attributes.uv;const w=new X,d=new X,v=new X(a,l,g).divideScalar(2).subScalar(p),y=this.attributes.position.array,C=this.attributes.normal.array,E=this.attributes.uv.array,te=y.length/6,b=new X,F=.5/i;for(let I=0,T=0;I<y.length;I+=3,T+=2)switch(w.fromArray(y,I),d.copy(w),d.x-=Math.sign(d.x)*F,d.y-=Math.sign(d.y)*F,d.z-=Math.sign(d.z)*F,d.normalize(),y[I+0]=v.x*Math.sign(w.x)+d.x*p,y[I+1]=v.y*Math.sign(w.y)+d.y*p,y[I+2]=v.z*Math.sign(w.z)+d.z*p,C[I+0]=d.x,C[I+1]=d.y,C[I+2]=d.z,Math.floor(I/te)){case 0:b.set(1,0,0),E[T+0]=ee(b,d,"z","y",p,g),E[T+1]=1-ee(b,d,"y","z",p,l);break;case 1:b.set(-1,0,0),E[T+0]=1-ee(b,d,"z","y",p,g),E[T+1]=1-ee(b,d,"y","z",p,l);break;case 2:b.set(0,1,0),E[T+0]=1-ee(b,d,"x","z",p,a),E[T+1]=ee(b,d,"z","x",p,g);break;case 3:b.set(0,-1,0),E[T+0]=1-ee(b,d,"x","z",p,a),E[T+1]=1-ee(b,d,"z","x",p,g);break;case 4:b.set(0,0,1),E[T+0]=1-ee(b,d,"x","y",p,a),E[T+1]=1-ee(b,d,"y","x",p,l);break;case 5:b.set(0,0,-1),E[T+0]=ee(b,d,"x","y",p,a),E[T+1]=1-ee(b,d,"y","x",p,l);break}}static fromJSON(a){return new Ke(a.width,a.height,a.depth,a.segments,a.radius)}}function Xe(t){const a=new X(0,0,1).applyQuaternion(t.clone().invert());return[{f:a.z<=0?0:2,d:Math.abs(a.z)},{f:a.x<=0?1:3,d:Math.abs(a.x)},{f:a.y<=0?4:5,d:Math.abs(a.y)}].sort((g,r)=>r.d-g.d).map(g=>g.f)}function Fe(t,a){const l=(a-1)/2;return new X(t%a-l,l-Math.floor(t/a)%a,l-Math.floor(t/(a*a)))}function mt(t,a){const l=$e(t.tray[a]),g=1+Math.max(...l.map(([i])=>i)),r=1+Math.max(...l.map(([,i])=>i)),p=Math.max(...l.map(([,,i])=>i));return{pts:l,w:g,h:r,depth:p}}function vt(t,a,l,g=ht(t,a)){const r=(p,i,x)=>Fe(Be(t.n,a.face,a.x+p,a.y+i,g+x),t.n);return r(0,0,0).lerp(r(l.w-1,l.h-1,l.depth),.5)}function Vt(t,a){return vt(t,a,mt(t,a.slot))}function Ht(t,a){const{n:l}=t,g=new Uint8Array(l),r=new Uint8Array(l);for(let x=0;x<l;x++)for(let w=0;w<l;w++)t.voxels[Be(l,5,w,x,0)]&&(g[x]++,r[w]++);const p=a.filter(([,,x])=>!x),i=new Uint16Array(l);for(const[,,x]of a)i[l-1-x]++;return(x,w)=>{if(w)return i[w];let d=0;for(const[v,y]of p)++g[x.y+y]===l&&d++,++r[x.x+v]===l&&d++;for(const[v,y]of p)g[x.y+y]--,r[x.x+v]--;return d}}function Ot(t,a,l){const g=[];if(!t.tray[a])return g;const r=mt(t,a),p=Ht(t,r.pts);for(const i of zt(t,5,a)){const x=ht(t,i);g.push({move:i,level:x,pos:vt(t,i,r,x).applyQuaternion(l),lines:p(i,x)})}return g}function $t(t,a,l,g,r,p=24){let i=null,x=1/0;const w=Math.min(1.32,Math.max(.98,16/p));for(const d of t){const{move:v,pos:y,lines:C}=d,E=y.x-a,te=y.y-l;let b=E*E+te*te;b>w*w||(r&&C&&b<.64&&(b*=.1+.9*(b/.64)**2),g&&v.face===g.face&&v.slot===g.slot&&(b*=.88,v.x===g.x&&v.y===g.y&&v.level===g.level&&(b*=.67)),r&&C&&(b-=1e-5*(C-.02*d.level)),b<x-1e-7&&(i=v,x=b))}return i}const Te=Math.PI/2,Le=[new we,new we(0,Te,0),new we(0,Math.PI,0),new we(0,-Te,0),new we(-Te,0,0),new we(Te,0,0)].map(t=>new Dt().setFromEuler(t)),Re=[0,16720463,16742406,16763668,56962,1293567,9643775,16725435].map(t=>new De(t).convertLinearToSRGB()),pt=`
  #ifdef USE_GLAZE
    attribute vec3 glaze;
    attribute vec4 reaction;
    varying vec2 pulse;
    uniform float elapsed;
    uniform vec3 releaseFX;
    varying vec3 sampleAt;
    varying float phase;
  #endif
  varying vec3 p, N, tint, localN;
  varying vec2 edgeAxis;
  varying float depth;
  void main() {
    #ifdef USE_GLAZE
      sampleAt = glaze;
      phase = dot(instanceMatrix[3].xyz, vec3(5.1,2.7,1.6));
    #endif
    p = position;
    localN = normal;
    tint = instanceColor;
    mat3 frame = normalMatrix * mat3(instanceMatrix);
    N = frame * normal;
    edgeAxis = vec2(frame[0].z,frame[1].z);
    vec3 point = position;
    #ifdef USE_GLAZE
      float t = clamp((elapsed-reaction.y)*.0038,0.,1.);
      float beat = sin(6.2832*t) * (1.-t);
      pulse = vec2(reaction.w,1.);
      if(reaction.x > 1.5) {
        ${Yt}
      }else if (reaction.x < -.5) {
        float drop = -reaction.x;
        float advance = clamp((elapsed-reaction.y)/min(245.,137.+drop*26.),0.,1.);
        float land = clamp((elapsed-reaction.y-min(245.,137.+drop*26.))/180.,0.,1.);
        float bounce = sin(6.283185*land)*(1.-land);
        point *= vec3(1.) + vec3(.096,-.17,.096)*bounce;
        point.y += drop*(1.-advance*advance)-.085*bounce;
        pulse.x += max(0.,bounce)*.44;
      }else{
        point *= vec3(1.)+vec3(.18,-.29,.18)*beat*reaction.z;
        pulse.x+=max(0.,beat)*reaction.z*.38;
      }
    #endif
    vec4 view = modelViewMatrix * instanceMatrix * vec4(point, 1.);
    depth = view.z + 48.;
    gl_Position = projectionMatrix * view;
  }
`,Jt=`
  varying vec3 p, N, tint;
  varying vec2 edgeAxis;
  uniform float side, center, elapsed;
  uniform vec2 floorLines;
  uniform float perfect;
  float lit(float mask,float k) {
    return mod(floor(mask / exp2(floor(k))),2.);
  }
  void main() {
    vec3 normal = normalize(N);
    vec2 d = p.xy + side*.5;
    vec2 g = min(fract(d),1.-fract(d));
    vec2 cut = min(d,side-d);
    vec2 aa = clamp(fwidth(p.xy),vec2(.001),vec2(.4));
    float facing = abs(normal.z);
    float activeFace = 1.-step(.25,abs(center-tint.x));
    vec2 bars = 1.-smoothstep(vec2(0.),aa*1.12+vec2(.009),g);
    float grid = max(bars.x,bars.y)*smoothstep(.01,.35,facing);
    float width = .012 + .0014*side + .013*activeFace;
    vec2 lines = 1.-smoothstep(vec2(width)-aa*.4,vec2(width)+aa*.63,cut);
    float rail = max(lines.x,lines.y);
    float along = cut.x < cut.y ? d.y : d.x;
    float dash = 1.-smoothstep(.29,.40,abs(fract(along*2.)-.5));
    float weight = smoothstep(.05,.9,facing);
    float border = min(cut.x,cut.y);
    float glow = exp(-9.*border);
    float rim = exp(-5.*dot(cut,cut));
    float sparkle = smoothstep(.88,1.,cos(.61*p.x+.92*p.y+normal.x*5.));
    if (normal.z < 0.) {
      // Một cạnh thuộc khung đỡ khi cả hai vách kề đều quay mặt vào trong.
      vec2 farCut=side*.5+sign(edgeAxis)*p.xy;
      // Fade the spine that changes sides when its adjacent wall is edge-on.
      vec2 visibility=smoothstep(vec2(.0),vec2(.26),abs(edgeAxis));
      float spine=min(farCut.x+(1.-visibility.x)*side,farCut.y+(1.-visibility.y)*side);
      float railWidth = .016+.002*side;
      float pixel=max(fwidth(spine),.003);
      float core=1.-smoothstep(railWidth-.35*pixel,railWidth+1.14*pixel,spine);
      float halo = exp(-spine*8.);
      vec3 base = mix(vec3(.23,.089,.415),vec3(.148,.166,.482),.5+.5*normal.x);
      base=mix(base,vec3(.055,.24,.39),smoothstep(.28,.94,-normal.y)*.86);
      base+=vec3(.0,.072,.09)*activeFace;
      float ink = (.20+.12*weight+.16*activeFace)*grid + .45*rail*dash;
      vec3 film = mix(base,vec3(.49,.83,1.),min(.85,ink));
      film=mix(film,vec3(.12,.84,1.),.51*halo);
      film=mix(film,vec3(.60,.99,1.),core);
      float floorPlane=step(4.5,tint.x);
      float wave=0.;
      if(elapsed < 860.){
        float travel=length(p.xy)/side;
        float now=elapsed*.001;
        float hit=max(lit(floorLines.x,side-d.y),lit(floorLines.y,d.x))*floorPlane;
        float ray=exp(-85.*pow(abs(now-.055-.35*travel),2.));
        float wake=perfect*exp(-85.*pow(abs(now-.23-.54*travel),2.));
        wave=ray*hit*(.44+.56*grid)+wake*(.24+grid*.56+rail*.52);
        film+=wave*mix(vec3(.0,.83,1.),vec3(1.,.58,.17),perfect);
      }
      float opacity=mix(.18+.08*weight+.20*core+.07*halo,.81+.11*activeFace,floorPlane);
      gl_FragColor=vec4(film,smoothstep(.0,.17,facing)*min(1.,opacity+wave*.52));
      return;
    }
    float glare = pow(max(0.,dot(normal,normalize(vec3(-.44,.53,.74)))),10.);
    vec3 mint = mix(vec3(.19,.79,1.),vec3(.32,1.,.83),activeFace);
    vec3 film = mix(vec3(.31,.49,.81),vec3(.52,1.,.98),activeFace);
    vec3 col = mix(film,mint,glow);
    col = mix(col,vec3(1.),rail*(.13+.55*sparkle)+rim*.37);
    float alpha = .008+glare*.029+.018*glow;
    alpha += rail*(.13+.11*weight)*(.22+.78*dash)+.045*rim;
    gl_FragColor = vec4(col,min(1.,alpha));
  }
`,Kt=`
  varying vec3 p, N, tint, localN;
  varying float depth;
  uniform float side;
  varying vec3 sampleAt;
  uniform sampler2D glazeMap;
  uniform float pixelStyle, neonStyle, mode, stormStyle, stormTime;
  varying float phase;
  varying vec2 pulse;
  vec4 lookupGlaze(vec2 uv) {
    return texture2D(glazeMap,(sampleAt.xy+.5+uv*vec2(.79,-.79))*vec2(.25,.5));
  }
  void main() {
    vec3 normal = normalize(N);
    float light = dot(normal,normalize(vec3(-.44,.67,.58)));
    float edge = 1.-max(normal.z,0.);
    vec3 a = abs(localN);
    vec2 uv = a.z > max(a.x,a.y) ? vec2(p.x*sign(localN.z),p.y)
      : (a.x>a.y ? vec2(-p.z*sign(localN.x),p.y) : vec2(p.x,-p.z*sign(localN.y)));
    if(stormStyle > .5) {
      // Dòng điện men theo giao tuyến của hai mặt. Không phủ lớp men lên lõi.
      float t = phase + stormTime;
      vec3 w = abs(p);
      float side = w.x+w.y+w.z-max(w.x,max(w.y,w.z))-min(w.x,min(w.y,w.z));
      float d = dot(p,vec3(1.1,-.93,.89));
      float noise = .016*sin(18.*d+t*2.)+.009*sin(35.*d-t*3.)+.004*cos(63.*d+t);
      float rail = abs(side-.385+noise);
      float branch = abs(side-.316-noise*1.63);
      float arc = abs(uv.y-uv.x*sign(cos(phase))+.13*sin(uv.x*9.+phase)+noise*2.);
      float distanceToArc = min(rail,min(branch*4.3,arc*1.26));
      float flash = pow(.5+.5*cos(5.*d-3.*t),6.);
      float halo = exp(-distanceToArc*12.)*(.94+.6*flash);
      float aa = clamp(length(fwidth(uv)),.015,.105);
      float filament = 1.-smoothstep(.006,.017+aa*.31,distanceToArc);
      float alpha = min(1.,halo*1.25+filament)*pulse.y;
      if(mode==1.) alpha *= .49;
      if(mode==2.) alpha *= .83;
      if(alpha<.065) discard;
      vec3 fire = mix(tint,vec3(1.),min(1.,filament*.61+flash*.14+pulse.x));
      gl_FragColor = vec4(fire,alpha);
      return;
    }
    float y = uv.y - .48*uv.x*uv.x;
    float gloss = smoothstep(.10,.127,y);
    float glow = 1.-smoothstep(.035,.30,abs(y+.29));
    vec3 col = tint*(.73+.21*light+.21*glow);
    col = mix(col,vec3(1.),.15*glow+.14*gloss);
    vec3 weight = a*a;
    weight *= weight;
    weight /= max(dot(weight,vec3(1.)),.0001);
    vec4 detail = lookupGlaze(vec2(-p.z*sign(localN.x),p.y))*weight.x
                + lookupGlaze(vec2(p.x,-p.z*sign(localN.y)))*weight.y
                + lookupGlaze(vec2(p.x*sign(localN.z),p.y))*weight.z;
    float finish = sampleAt.z*detail.a;
    vec3 material = detail.rgb*(.92+.16*light+.08*glow);
    col = mix(col,material,finish);
    vec3 shine = normalize(normal + vec3(uv*.58,0.));
    float spot = max(0.,dot(shine,normalize(vec3(-.37,.56,.75))));
    float reflection = pow(spot,55.) + .56*pow(max(0.,dot(shine,
      normalize(vec3(.79,.17,.56)))),90.);
    float dot1 = length((uv-vec2(-.254,.246))*vec2(1.,1.56));
    float dot2 = length(uv-vec2(-.119,.285));
    float glint = (1.-smoothstep(.04,.11,dot1)) + (1.-smoothstep(.008,.046,dot2));
    col = mix(col,vec3(1.),min(1.,.23*edge*edge+.9*reflection+(.87-.51*finish)*glint));
    if(neonStyle>.5){
      vec2 delta=abs(uv)-vec2(.287);
      float rim=abs(length(max(delta,vec2(.0)))+min(max(delta.x,delta.y),.0)-.092);
      float aa=max(.005,fwidth(rim)*.62);
      float line=1.-smoothstep(.008,.016+aa,rim);
      col+=tint*(.42*exp(-rim*18.));
      col=mix(col,vec3(.66)+.34*tint,.82*line);
    }
    if(pixelStyle>.5){
      vec2 tileUV=(floor((uv+.47)*16./.94)+.5)/16.;
      col=texture2D(glazeMap,(sampleAt.xy+vec2(tileUV.x,1.-tileUV.y))*vec2(.25,.5)).rgb*(.84+.26*floor(light*3.)/3.);
    }
    float mist = .195*(1.-smoothstep(-.61,.29,depth/side));
    col=mix(col,vec3(.15,.085,.38),mist);
    float alpha = pulse.y;
    if(mode==1.) {
      alpha=.16+.25*edge;
      col=mix(col,vec3(.41,.28,.7),.34);
    }
    if(mode==2.) {
      alpha=.83+.16*edge;
      col=mix(col,vec3(.76,1.,.99),.13+.77*smoothstep(.32,.76,edge));
    }
    col=mix(col,vec3(1.,.995,.86),min(1.,pulse.x));
    gl_FragColor = vec4(col,alpha);
  }
`;function eo(t,a,l,g,r,p,i,x,w,d,v){const y=Le.map(n=>{const c=a.clone().multiply(n);return{x:new X(1,0,0).applyQuaternion(c),y:new X(0,1,0).applyQuaternion(c),z:new X(0,0,1).applyQuaternion(c)}}),{width:C,height:E}=t.canvas;t.resetTransform(),t.clearRect(0,0,C,E);function te(n,c,k){const{x:z,y:A,z:N}=y[n];t.setTransform(z.x*r,-z.y*r,-A.x*r,A.y*r,C/2+(c.x-w.x+N.x*k)*r,E/2-(c.y-w.y+N.y*k)*r)}const b=new X;function F(n){y.forEach(({z:c},k)=>{if(!(c.z>0!==n||Math.abs(c.z)<.001)){te(k,b,l/2),t.fillStyle=n?"#44ffff06":k===5?"#103b68dc":c.x>0?"#232d7e46":"#421a7045",t.fillRect(-l/2,-l/2,l,l),t.lineWidth=.032,t.strokeStyle=n?"#aefcff06":p===k?"#9cfaff80":k===5?"#80edff70":"#80edff22",t.beginPath();for(let z=1-l/2;z<l/2;z++)t.moveTo(z,-l/2),t.lineTo(z,l/2),t.moveTo(-l/2,z),t.lineTo(l/2,z);t.stroke(),t.strokeStyle=n?"#86d8ff34":p===k?"#8efff6aa":"#85abed70",t.lineWidth=p===k?.052:.039,t.setLineDash([.28,.2]),t.strokeRect(-l/2,-l/2,l,l),t.setLineDash([])}})}F(!1);const I=[1,4,0].map(n=>y[n].z.clone().multiplyScalar(y[n].z.z>0?-l/2:l/2)),T=I.reduce((n,c)=>n.add(c),new X);t.setTransform(r,0,0,-r,C/2-w.x*r,E/2+w.y*r),t.beginPath();for(const n of I)t.moveTo(T.x,T.y),t.lineTo(T.x-2*n.x,T.y-2*n.y);t.strokeStyle="#3edfff59",t.lineWidth=.144,t.stroke(),t.strokeStyle="#95f4ffff",t.lineWidth=.055,t.stroke();const U=Re.map(n=>{const c=t.createLinearGradient(0,-.47,0,.47),k="#"+n.getHexString("srgb-linear");return c.addColorStop(0,"#fff8ff"),c.addColorStop(.11,k),c.addColorStop(.3,"#"+n.clone().lerp(new De(1,1,1),.32).getHexString("srgb-linear")),c.addColorStop(.36,k),c.addColorStop(.68,k),c.addColorStop(.88,"#"+n.clone().lerp(new De(1,1,1),.2).getHexString("srgb-linear")),c.addColorStop(1,"#"+n.clone().multiplyScalar(.58).getHexString("srgb-linear")),c});for(const n of g){if(n.view.copy(n.center),n.drop){const c=Math.max(0,Math.min(1,(d-n.delay)/Math.min(245,137+26*n.drop)));n.view.y+=n.drop*(1-c*c)}n.view.applyQuaternion(a)}g.sort((n,c)=>+!!n.ghost-+!!c.ghost||n.view.z-c.view.z);for(const n of g){const c=Math.max(0,Math.min(1,(d-n.delay)*(n.broken?.0038*v.z:.0038)));if(n.broken&&c>=1)continue;const k=c>0&&c<1?Math.sin(c*2*Math.PI)*(1-c):0,z=n.broken?(1+.13*k)*(1-c*c):1+.16*n.power*k;if(n.broken)if(v.x===2)n.view.y+=c*c*.55;else{const A=y[[1,4,0][Math.abs(n.power)-1]].z,N=v.x===1?.81*c*c:v.x===3?.24*Math.sin(c*Math.PI):.27*c;n.view.addScaledVector(A,Math.sign(n.power)*N)}y.forEach(({z:A},N)=>{if(A.z<.01)return;te(N,n.view,.466*z),t.scale(z,z),t.globalAlpha=n.dim?.18:n.ghost?.82:n.broken?1-c*c:1,t.fillStyle=U[n.color],t.beginPath(),t.roundRect(-.466,-.466,.932,.932,.119),t.fill();const Q=n.color-1;t.save(),t.clip(),t.globalAlpha*=x[n.color],t.drawImage(i,Q%4*128+16,Math.floor(Q/4)*128+16,96,96,-.466,-.466,.932,.932),t.restore(),t.fillStyle="rgba(30,11,85,"+Math.max(0,.17-.3*n.view.z/l-.13*A.y+.07*A.x)+")",t.fill(),n.broken&&(t.fillStyle="rgba(255,251,212,"+Math.sin(c*Math.PI)*(.35+.34*v.y)+")",t.fill()),(n.ghost||n.flash)&&(t.strokeStyle="#b9ffff",t.lineWidth=.065,t.stroke()),t.fillStyle="#ffffffb5",t.fillRect(-.31,-.31,.18,.075)})}t.globalAlpha=1,F(!0)}function no(t,a,l,g){const r=a.n,p=(r-1)*.5,i=document.createElement("canvas"),x=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}),w=x?new Ut({canvas:i,context:x,alpha:!0,antialias:!0}):null;let d=w?null:i.getContext("2d"),v;function y(){v||!w||(v=document.createElement("canvas"),v.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:scaleX(-1)",t.insertBefore(v,i.nextSibling),d=v.getContext("2d"),i.style.opacity="0",_())}w&&(w.debug.onShaderError=()=>{console.error("WebGLProgram failed, switching to canvas"),y()},i.addEventListener("webglcontextlost",y)),i.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;transform:scaleX(-1)",i.tabIndex=0,i.setAttribute("aria-label","Stack from the floor. Fill a line at the base or reach the top of a column. Drag left or right to turn. Tap to lock or unlock. Pinch or scroll to zoom."),t.append(i);const C=document.createElement("div");C.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",C.innerHTML=`<svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">
    <path fill="#100b43" fill-opacity=".12" stroke="#8cf8ff" stroke-opacity=".52" stroke-width="1.1" stroke-linejoin="round"/>
    <path fill="none" stroke="#deffff" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
    <g stroke="#412454" stroke-width="2">
      <circle r="11" fill="#261647" fill-opacity=".84" />
      <circle r="9" fill="none" stroke="#ffec81" stroke-width="2.5"/>
      <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" stroke="none" fill="#ffec81"/>
    </g>
  </svg>`;const E=C.querySelector("path"),te=C.querySelectorAll("path")[1],b=C.querySelector("g"),F=document.createElement("div");F.style.cssText="position:absolute;top:1%;left:1%;padding:4px 10px;border-radius:14px;background:#180e40ec;font-size:clamp(12px,3.1vw,15px);font-weight:800;line-height:1.25;text-align:left;white-space:pre-line";const I=document.createElement("span");I.style.cssText="display:block;color:#ffec81",I.textContent="Aim for ✦ to clear",C.append(F),C.hidden=!0,t.append(C);const T=new qt,U=new Wt;T.add(U);const n=new Gt(-1,1,1,-1,.1,128);n.position.z=48;const c=e=>Math.PI-.655-(e>=0&&e<4?e*Te:0);let k=c(l);U.rotation.set(Ge,k,0);const z=Tt(()=>Lt(k,t.clientWidth/(n.right*2))),A={stormStyle:{value:0},stormTime:{value:0},pixelStyle:{value:0},neonStyle:{value:0},side:{value:r},center:{value:-1},elapsed:{value:1e3},floorLines:{value:new xe},perfect:{value:0}},N=Qt(A.elapsed);U.add(N.mesh);const Q=new dt(new jt(r,r),new Je({vertexShader:pt,fragmentShader:Jt,uniforms:A,side:Xt,transparent:!0,depthWrite:!1}),6),be=new X,ce=new Rt,Ie=new X(1,1,1);for(let e=0;e<6;e++)be.set(0,0,r/2).applyQuaternion(Le[e]),Q.setMatrixAt(e,ce.compose(be,Le[e],Ie)),Q.setColorAt(e,new De(e,0,0));Q.material.forceSinglePass=!1,Q.renderOrder=1,U.add(Q);const oe=document.createElement("canvas");oe.width=512,oe.height=256;const ue=new Bt(oe);ue.flipY=!1;const j=Array(8).fill(0);let O="",V=!1,$=0,W=!1,G=1,de=.01,se=-1/0,pe=0;const he=()=>!document.body.classList.contains("still")&&!matchMedia("(prefers-reduced-motion: reduce)").matches;function me(e,o){const s=r>10||e===1||navigator.hardwareConcurrency<=4,f=new Ke(.94,.94,.94,s?1:2,.177),h=new ut(new Float32Array(o*3),3),u=new ut(new Float32Array(o*4),4),m=new dt(f,new Je({vertexShader:pt,fragmentShader:Kt,defines:{USE_GLAZE:1},uniforms:{...A,releaseFX:N.releaseFX,glazeMap:{value:ue},mode:{value:e}},transparent:e!==0,depthWrite:e===0,depthTest:e!==2}),o);f.setAttribute("glaze",h),f.setAttribute("reaction",u),m.setColorAt(0,Re[0]),m.count=0,m.frustumCulled=!1,m.renderOrder=[0,2,4,3][e],U.add(m);const S=[];function H(L,M,B=0,K=0,R=0){const fe=m.count++,q=M-1;return m.setMatrixAt(fe,ce.makeTranslation(L.x,L.y,L.z)),m.setColorAt(fe,Re[M]),h.setXYZ(fe,q%4,Math.floor(q/4),j[M]),u.setXYZW(fe,e===3?2:-R,B,K,0),S.push({center:L,color:M,view:new X,dim:e===1,ghost:e===2,broken:e===3,delay:B,power:K,drop:R}),fe}function D(){m.count=0,S.length=0}function ie(){m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),h.needsUpdate=u.needsUpdate=!0}function le(){S.forEach(({color:L},M)=>h.setZ(M,j[L])),h.needsUpdate=!0}function P(){f.dispose(),m.material.dispose(),m.dispose()}return{mesh:m,reaction:u,objects:S,add:H,reset:D,flush:ie,recoat:le,destroy:P}}const Me=me(0,r**3),Pe=me(1,3*r*r),re=me(2,96),ve=me(3,Math.min(r**3,192)),Ye=[Me,Pe,re,ve];let ke=[];const _e=new Map;let ne=Xe(U.quaternion);function Ee(){Me.reset(),Pe.reset(),_e.clear();const e=ne.includes(1)?p:-p,o=ne.includes(4)?p:-p,s=ne.includes(0)?p:-p;for(const{center:f,color:h,index:u,delay:m,amount:S,drop:H}of ke){const{x:D,y:ie,z:le}=f,L=!(D===e||ie===o||le===s)&&(D===-e||ie===-o||le===-s)?Pe:Me,M=L.add(f,h,m,S,H);_e.set(u,{layer:L,i:M})}Me.flush(),Pe.flush(),t.dataset.faces=ne.join(",")}function et(e,o,s){const f=o&&s&&he()&&(!!w||a.voxels.reduce((P,L)=>P+ +!!L,0)<420),h=new Set,u=new Set;let m=new X;if(f&&o&&s){const P=e.tray[o.slot],L=P?$e(P):s.placed.map(([M,B])=>[M-o.x,B-o.y,0]);for(const[M,B,K]of L){const R=Be(r,o.face,o.x+M,o.y+B,s.level+K);m.add(Fe(R,r)),h.add(R)}m.multiplyScalar(1/h.size);for(const M of s.removed)u.add(M)}se=f?performance.now():-1/0,N.reset(),ve.reset();const S=Math.min(u.size,192),H=o&&(a.feverMoves??0)>(e.feverMoves??0),D=s&&S?N.begin(a,s,!!H,m,S):void 0;pe=Math.max(450,D?.duration??0);const ie=new Map;if(A.floorLines.value.set(0,0),A.perfect.value=0,f&&s){for(const[L,M]of s.fallen)ie.set(M,(M-L)/r);const P=L=>L.reduce((M,B)=>M|1<<B,0);A.floorLines.value.set(P(s.rows),P(s.cols)),A.perfect.value=Number(s.faceClear),S&&(pe=Math.max(pe,s.faceClear?860:625))}ke=[];const le=D?r*(.66+.34*D.power):2.6;for(let P=0;P<a.voxels.length;P++){const L=a.voxels[P];if(!L)continue;const M=Fe(P,r),B=M.distanceTo(m),K=f?h.has(P)?1:Math.max(0,1-B/le)*(D?.35+.34*D.power:.42):0,R=ie.get(P)??0;ke.push({index:P,drop:R,center:M,color:L,delay:R?(H?46:102)+Math.min(58,B*10):h.has(P)?0:Math.min(180,B/r*195),amount:K})}if(D&&o){let P=0;for(const L of u){if(P++>=S)break;const M=Fe(L,r),B=e.voxels[L]||e.tray[o.slot]?.color||3,{delay:K,direction:R}=D.motion(L,M);ve.add(M,B,K,R),w&&D.scatter(M,Re[B],K,P)}}N.flush(),ve.flush(),Ee()}function tt(){if(V)return;const e=j.map((u,m)=>m?At(m):""),o=e.join();if(o===O)return;O=o;const s=oe.getContext("2d");if(!s)return;const f=e.slice(1).map((u,m)=>Ct(m+1)),h=je()==="storm";A.stormStyle.value=Number(h),Me.mesh.material.transparent=h,A.neonStyle.value=je()==="neon"?1:0,A.pixelStyle.value=je()==="pixel"?1:0,s.clearRect(0,0,oe.width,oe.height),f.forEach((u,m)=>{const S=m+1;if(!u){j[S]=0;return}s.drawImage(u,m%4*128,Math.floor(m/4)*128,128,128),j[S]=Ft(S)?.92:je()==="jelly"?.42:.84}),ue.needsUpdate=!0,Ye.forEach(u=>u.recoat()),_()}let Y=null,ze=-1,Ze=[],Ne=[];const Qe=[],ge=[];let ye=-1/0;const J=new Map,ae=new xe;function gt(e){!Number.isInteger(e)||!Le[e]||(Se(null),ze=-1,G=1,ae.set(0,0),k=c(e),z.invalidate(),U.rotation.set(Ge,k,0),ne=Xe(U.quaternion),Ee(),Ue())}function yt(){return[5]}function xt(e,o,s){const f=i.getBoundingClientRect();if(!f.width||!f.height||e<f.left||e>f.right||o<f.top||o>f.bottom||J.size)return null;ze!==s&&(Ze=Ot(a,s,U.quaternion),ze=s);const h=(1-2*(e-f.left)/f.width)*n.right+n.position.x,u=(1-2*(o-f.top)/f.height)*n.top+n.position.y;return $t(Ze,h,u,Y,a,f.width/(2*n.right))}function ot(e,o=a){if(!o.tray[e.slot])return{x:t.clientWidth*.5,y:t.clientHeight*.5};const s=Vt(o,e).applyQuaternion(U.quaternion);return{x:(1-(s.x-n.position.x)/n.right)*t.clientWidth*.5,y:(1-(s.y-n.position.y)/n.top)*t.clientHeight*.5}}function nt(e,o){const s=t.clientWidth,f=t.clientHeight,h=s/(n.right*2),u=q=>new xe(s*.5-(q.x-n.position.x)*h,f*.5-(q.y-n.position.y)*h),m=U.quaternion.clone().multiply(Le[e.face]),S=(q,Z,We)=>u(new X(q-r*.5,r*.5-Z,r*.5-We).applyQuaternion(m)),H=q=>q.x.toFixed(1)+","+q.y.toFixed(1);let D="";const ie=new xe,le=new xe;for(const[q,Z]of o.placed)D+="M"+[S(q,Z,0),S(q+1,Z,0),S(q+1,Z+1,0),S(q,Z+1,0)].map(H).join(" ")+"Z",ie.add(S(q+.5,Z+.5,0)),le.add(S(q+.5,Z+.5,o.level));E.setAttribute("d",D);const P=1/o.placed.length;te.setAttribute("d",o.level?"M"+H(ie.multiplyScalar(P))+"L"+H(le.multiplyScalar(P)):"");const L=o.axes.includes("Y")?"Tower":o.level?"Stack":"Floor",M=o.lineCount,B=M?`
`+M+(M===1?" line":" lines")+" · Combo ×"+(a.combo+1):"";F.textContent=L+" · Layer "+(o.level+1)+B,F.style.color=M?"#ffef91":"#adfbff";let K=0,R;if(!M)for(const q of Ze){if(!q.lines)continue;const Z=u(q.pos);if(Z.x<11||Z.y<11||Z.x>s-11||Z.y>f-11)continue;const We=q.lines-.02*q.level;We>K&&(K=We,R=Z)}b.style.display=R?"":"none",R&&(b.setAttribute("transform","translate("+H(R)+")"),F.append(I));const fe=ot(e);F.style.left=fe.y<70&&fe.x<s/2||R&&R.y<55&&R.x<s/2?"auto":"1%",F.style.right=F.style.left==="auto"?"1%":"auto",C.hidden=!1}function at(e,o){for(const s of e){const f=_e.get(s);if(!f)continue;const{layer:h,i:u}=f;h.reaction.setW(u,o),h.reaction.needsUpdate=!0,h.objects[u].flash=!!o}}function Se(e){if(e&&(!ne.includes(e.face)||!St(a,e))&&(e=null),!e&&!Y||e&&Y&&e.slot===Y.slot&&e.face===Y.face&&e.x===Y.x&&e.y===Y.y&&e.level===Y.level)return;at(Ne,0),Ne=[];const o=Y;Y=e,A.center.value=e?.face??-1;const s=e&&ft(a,e);if(Qe.length=0,ge.length=0,e&&s){if(he()){if(ye=performance.now(),o?.face===e.face&&o.slot===e.slot)for(const u of re.objects)Qe.push(u.center.clone())}else ye=-1/0;Ne=s.removed,at(Ne,.44),nt(e,s);const f=a.tray[e.slot].color;re.reset();for(const[u,m,S]of $e(a.tray[e.slot])){const H=Fe(Be(r,e.face,e.x+u,e.y+m,s.level+S),r);ge.push(H)}const h=new X(0,0,1).applyQuaternion(U.quaternion.clone().invert());ge.sort((u,m)=>u.dot(h)-m.dot(h));for(const u of ge)re.add(u.clone(),f)}else C.hidden=!0,re.reset(),ye=-1/0;re.flush(),e&&!J.size?(cancelAnimationFrame($),st(performance.now())):_()}function wt(e){if(!Number.isFinite(ye))return;const o=Math.max(0,Math.min(1,(e-ye)/88)),s=1-(1-o)**3;re.objects.forEach(({center:f},h)=>{const u=Qe[h],m=u&&u.distanceToSquared(ge[h])<4.1;f.copy(ge[h]),m&&f.lerp(u,1-s);const S=m?1-.038*Math.sin(Math.PI*o):.8+.2*s+.038*Math.sin(Math.PI*o);re.mesh.setMatrixAt(h,ce.makeScale(S,S,S).setPosition(f))}),re.mesh.instanceMatrix.needsUpdate=!0,o<1?_():ye=-1/0}function it(e){if(!e||W||document.getElementById("floating"))return;z.invalidate(),Se(null),ze=-1,k=(k-e)%(2*Math.PI),U.rotation.set(Ge,k,0);const o=Xe(U.quaternion),s=o.some(f=>!ne.includes(f));(s||o[0]!==ne[0]||o[1]!==ne[1])&&(t.dataset.faces=o.join(",")),ne=o,s&&Ee(),_()}function _(){!$&&!V&&($=requestAnimationFrame(st))}let Ve=0;function st(e){if($=0,V||document.hidden)return;if(clearTimeout(Ve),A.stormStyle.value&&he()&&!d&&ke.length){A.stormTime.value=e*.003;const s=!!document.querySelector("dialog[open]");Ve=window.setTimeout(_,s?650:r>10||ke.length>140?210:96)}z.flush(),wt(e);const o=Math.max(0,e-se);if(A.elapsed.value=Math.min(o,1e3),o<pe?_():ve.mesh.count&&(ve.reset(),N.reset()),N.unit.value=i.width/(2*n.right),v||w?.render(T,n),d){v&&(v.width!==i.width||v.height!==i.height)&&(v.width=i.width,v.height=i.height);const s=Ye.flatMap(f=>f.objects);eo(d,U.quaternion,r,s,i.width/(2*n.right),A.center.value,oe,j,ae,o,N.releaseFX.value)}}function Ue(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o)return;const s=Math.sqrt(3)*r*.511/(Math.min(e,o)*G);n.left=-(n.right=e*s),n.bottom=-(n.top=o*s);const f=Math.max(0,r*.84-Math.min(n.right,n.top)*.86);ae.clampScalar(-f,f),n.position.set(ae.x,ae.y,48),n.updateProjectionMatrix(),de=Math.PI*.76/Math.min(e,o)/Math.sqrt(G),t.dataset.zoom=G.toFixed(2),_()}function rt(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o||V)return;Ue(),Y&&nt(Y,ft(a,Y));const s=Math.min(Math.max(.72,devicePixelRatio),r>10||navigator.hardwareConcurrency<=4?1.5:2,(r>10?880:1080)/Math.max(e,o));w?(w.setPixelRatio(s),w.setSize(e,o,!1)):(i.width=Math.round(e*s),i.height=Math.round(o*s))}function qe(e,o,s,f=0,h=0){const u=i.getBoundingClientRect();if(!u.width||!u.height)return;const m=G;G=Math.min(2.65,Math.max(.78,G*e));const S=1-m/G;ae.x+=n.right*((1-2*(o-u.left)/u.width)*S+2*f/u.width),ae.y+=n.top*((1-2*(s-u.top)/u.height)*S+2*h/u.height),G<=1&&ae.set(0,0),Ue()}function He(e){W=e,t.dataset.locked=String(W),i.style.cursor=W?"pointer":"grab",g(W),_()}function bt(e,o,s,f=a){if(V)return;const h=e.voxels!==a.voxels;Se(null),ze=-1,a=e,(h||o&&s)&&et(f,o,s),tt(),_()}let Ae=!1;i.onpointerdown=e=>{e.button!==0||J.size>=2||document.getElementById("floating")||document.querySelector(".flight")||(Se(null),e.preventDefault(),i.focus({preventScroll:!0}),e.isTrusted&&i.setPointerCapture(e.pointerId),J.set(e.pointerId,new xe(e.clientX,e.clientY)),Ae=J.size>1,W||(i.style.cursor="grabbing"))},i.onpointermove=e=>{const o=J.get(e.pointerId);if(!o)return;const s=e.clientX-o.x,f=e.clientY-o.y;if(!(!Ae&&s*s+f*f<25))if(Ae=!0,J.size===2){const h=Array.from(J.values()).find(m=>m!==o),u=Math.max(8,o.distanceTo(h));o.set(e.clientX,e.clientY),qe(Math.max(8,o.distanceTo(h))/u,(o.x+h.x)*.5,(o.y+h.y)*.5,s*.5,f*.5)}else{if(o.set(e.clientX,e.clientY),W){G>1&&qe(1,e.clientX,e.clientY,s,f);return}it(de*s)}},i.onpointerup=e=>{!J.delete(e.pointerId)||J.size||(Ae?(i.style.cursor=W?"pointer":"grab",_()):He(!W))},i.onlostpointercapture=i.onpointercancel=e=>{J.delete(e.pointerId)&&(Ae=!0,i.style.cursor=W?"pointer":"grab")},i.onwheel=e=>{e.preventDefault(),Y||qe(Math.exp(-.0018*e.deltaY*(e.deltaMode===1?16:1)),e.clientX,e.clientY)},i.onkeydown=e=>{if(J.size||Y||t.closest(".onFire"))return;const o=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowDown")-+(e.key==="ArrowUp"),f=["+","="].includes(e.key)?1.16:e.key==="-"?1/1.16:0;if(!(!o&&!s&&!f&&e.key!=="Enter"&&e.key!==" "))if(e.preventDefault(),e.stopPropagation(),f){const h=i.getBoundingClientRect();qe(f,h.x+h.width*.5,h.y+h.height*.5)}else!o&&!s?He(!W):it(o*.22)};function lt(){_()}i.addEventListener("webglcontextrestored",_),document.addEventListener("visibilitychange",lt);const ct=new ResizeObserver(rt);ct.observe(t),t.dataset.locked="false",et(a),rt(),tt();function Mt(){V||(V=!0,clearTimeout(Ve),ct.disconnect(),cancelAnimationFrame($),document.removeEventListener("visibilitychange",lt),i.removeEventListener("webglcontextrestored",_),i.remove(),C.remove(),Q.geometry.dispose(),Q.material.dispose(),Q.dispose(),Ye.forEach(e=>e.destroy()),N.dispose(),ue.dispose(),oe.width=oe.height=1,i.removeEventListener("webglcontextlost",y),v?.remove(),w?.dispose(),w?.forceContextLoss())}function kt(e){!Array.isArray(e)||e.length!==5||!e.every(Number.isFinite)||(k=e[0]%(2*Math.PI),U.rotation.set(Ge,k,0),G=Math.max(.78,Math.min(2.65,e[1])),ae.set(e[2],e[3]),W=e[4]===1,i.style.cursor=W?"pointer":"grab",t.dataset.locked=String(W),ne=Xe(U.quaternion),Ee(),z.invalidate(),Ue())}return{camera:z,pose:()=>[k,G,ae.x,ae.y,Number(W)],restore:kt,destroy:Mt,update:bt,target:xt,preview:Se,faces:yt,project:ot,setLocked:He,focus:gt}}export{no as overview};
