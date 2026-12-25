import{B as bt,b as Qe,S as He,A as Mt,V as j,P as kt,c as zt,W as St,d as At,G as Ct,O as Tt,I as lt,e as Ft,D as Lt,a as we,M as Pt,C as je,f as It,E as be,Q as Et,g as ct}from"./three.module-BxSb6fLV.js";import{q as Nt,r as pt,v as Oe,s as qe,f as Ut,d as ft,u as Wt,j as jt,t as Te,l as qt,i as Gt}from"./index-Bbw99zFF.js";const Xt=`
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
`,Rt=`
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
`,Dt=`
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
`;function Yt(t){const a=navigator.hardwareConcurrency<=4?36:84,c={value:new j(0,0,1)};let y=-1;const r=new bt,u=new Qe(new Float32Array(a*3),3),i=new Qe(new Float32Array(a*4),4),b=new Qe(new Float32Array(a*4),4);r.setAttribute("position",u),r.setAttribute("velocity",i),r.setAttribute("ink",b);const x={value:1},d=new He({vertexShader:Rt,fragmentShader:Dt,uniforms:{elapsed:t,unit:x,releaseFX:c},transparent:!0,blending:Mt,depthWrite:!1}),g=new kt(r,d);g.frustumCulled=!1,g.renderOrder=3.5;let w=0;function S(){g.visible=!1,w=0}S();function E(T,P,F,W,o){const l=T.n,A=(T.seed+3*T.lines+T.combo*4+(T.feverMoves??0))%6,m=y=A===y?(A+1)%6:A,C=[5,8,10,15].includes(T.combo)||P.faceClear||P.lineCount>=4,N=(C?1:Math.min(.84,.32+.035*T.combo+.12*(P.lineCount-1)+.12*P.cascades))*(F?.72:1);c.value.set(m,N,F?1.65:C?.88:1.06);const fe=Math.min(a,Math.ceil((.8+2.3*N)*o),Math.round(6+N*N*64)),he=(T.lines+T.seed)%2?1:-1,me=new Map,H=Y=>[Math.floor(Y/l),l*l+Math.floor(Y/(l*l))*l+Y%l,2*l*l+Y%(l*l)];if(P.axes.length>1)for(const Y of new Set(P.removed))for(const X of H(Y))me.set(X,(me.get(X)??0)+1);function ve(Y,X){let ee="XYZ".indexOf(P.axes[0]);if(me.size){const pe=H(Y).map(ue=>me.get(ue)??0);ee=pe.indexOf(Math.max(...pe))}const q=X.getComponent(ee)/(l-1),_=q<0?1:-1,oe=Math.min(1,X.distanceTo(W)/l),te=(.86*(m===1?1-2*Math.abs(q):m===4?2*Math.abs(q):m===2||m===5?oe:.5+he*q)+.14*oe)*(F?76:C?214:167),Me=m===1?_:m===5?-_:he;return{delay:te,direction:(ee+1)*Me}}function re(Y,X,ee,q){const _=Math.floor(q*fe/o);for(;w<_&&w<a;){const oe=w*2.39996+m*1.37+T.combo,de=(.68+1.83*N)*(.72+.28*Math.sin(oe*1.53)),te=w%5===0?0:w%3===0?2:m===5||m===0||C&&w%2===1?3:m===3?2:1;u.setXYZ(w,Y.x,Y.y,Y.z),i.setXYZW(w,te?de*Math.sin(oe):0,te?de*Math.sin(oe*2.72):0,te?de*Math.cos(oe):0,ee+12+w%4*8),b.setXYZW(w,X.r,X.g,X.b,te),w++}}return{motion:ve,scatter:re,duration:F?375:C?700:580,power:N}}function K(){w&&(u.needsUpdate=i.needsUpdate=b.needsUpdate=!0,r.setDrawRange(0,w),g.visible=!0)}function M(){r.dispose(),d.dispose()}return{mesh:g,begin:E,flush:K,reset:S,dispose:M,unit:x,releaseFX:c}}const Ce=new j;function J(t,a,c,y,r,u){const i=2*Math.PI*r/4,b=Math.max(u-2*r,0),x=Math.PI/4;Ce.copy(a),Ce[y]=0,Ce.normalize();const d=.5*i/(i+b),g=1-Ce.angleTo(t)/x;return Math.sign(Ce[c])===1?g*d:b/(i+b)+d+d*(1-g)}class $e extends zt{constructor(a=1,c=1,y=1,r=2,u=.1){const i=r*2+1;if(u=Math.min(a/2,c/2,y/2,u),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:a,height:c,depth:y,segments:r,radius:u},i===1)return;const b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;const x=new j,d=new j,g=new j(a,c,y).divideScalar(2).subScalar(u),w=this.attributes.position.array,S=this.attributes.normal.array,E=this.attributes.uv.array,K=w.length/6,M=new j,T=.5/i;for(let P=0,F=0;P<w.length;P+=3,F+=2)switch(x.fromArray(w,P),d.copy(x),d.x-=Math.sign(d.x)*T,d.y-=Math.sign(d.y)*T,d.z-=Math.sign(d.z)*T,d.normalize(),w[P+0]=g.x*Math.sign(x.x)+d.x*u,w[P+1]=g.y*Math.sign(x.y)+d.y*u,w[P+2]=g.z*Math.sign(x.z)+d.z*u,S[P+0]=d.x,S[P+1]=d.y,S[P+2]=d.z,Math.floor(P/K)){case 0:M.set(1,0,0),E[F+0]=J(M,d,"z","y",u,y),E[F+1]=1-J(M,d,"y","z",u,c);break;case 1:M.set(-1,0,0),E[F+0]=1-J(M,d,"z","y",u,y),E[F+1]=1-J(M,d,"y","z",u,c);break;case 2:M.set(0,1,0),E[F+0]=1-J(M,d,"x","z",u,a),E[F+1]=J(M,d,"z","x",u,y);break;case 3:M.set(0,-1,0),E[F+0]=1-J(M,d,"x","z",u,a),E[F+1]=1-J(M,d,"z","x",u,y);break;case 4:M.set(0,0,1),E[F+0]=1-J(M,d,"x","y",u,a),E[F+1]=1-J(M,d,"y","x",u,c);break;case 5:M.set(0,0,-1),E[F+0]=J(M,d,"x","y",u,a),E[F+1]=1-J(M,d,"y","x",u,c);break}}static fromJSON(a){return new $e(a.width,a.height,a.depth,a.segments,a.radius)}}function Ve(t){const a=new j(0,0,1).applyQuaternion(t.clone().invert());return[{f:a.z<=0?0:2,d:Math.abs(a.z)},{f:a.x<=0?1:3,d:Math.abs(a.x)},{f:a.y<=0?4:5,d:Math.abs(a.y)}].sort((y,r)=>r.d-y.d).map(y=>y.f)}function Fe(t,a){const c=(a-1)/2;return new j(t%a-c,c-Math.floor(t/a)%a,c-Math.floor(t/(a*a)))}function ut(t,a){const c=Oe(t.tray[a]),y=1+Math.max(...c.map(([i])=>i)),r=1+Math.max(...c.map(([,i])=>i)),u=Math.max(...c.map(([,,i])=>i));return{pts:c,w:y,h:r,depth:u}}function ht(t,a,c,y=pt(t,a)){const r=(u,i,b)=>Fe(qe(t.n,a.face,a.x+u,a.y+i,y+b),t.n);return r(0,0,0).lerp(r(c.w-1,c.h-1,c.depth),.5)}function _t(t,a){return ht(t,a,ut(t,a.slot))}function Zt(t,a){const{n:c}=t,y=new Uint8Array(c),r=new Uint8Array(c);for(let b=0;b<c;b++)for(let x=0;x<c;x++)t.voxels[qe(c,5,x,b,0)]&&(y[b]++,r[x]++);const u=a.filter(([,,b])=>!b),i=new Uint16Array(c);for(const[,,b]of a)i[c-1-b]++;return(b,x)=>{if(x)return i[x];let d=0;for(const[g,w]of u)++y[b.y+w]===c&&d++,++r[b.x+g]===c&&d++;for(const[g,w]of u)y[b.y+w]--,r[b.x+g]--;return d}}function Bt(t,a,c){const y=[];if(!t.tray[a])return y;const r=ut(t,a),u=Zt(t,r.pts);for(const i of Nt(t,5,a)){const b=pt(t,i);y.push({move:i,level:b,pos:ht(t,i,r,b).applyQuaternion(c),lines:u(i,b)})}return y}function Qt(t,a,c,y,r,u=24){let i=null,b=1/0;const x=Math.min(1.32,Math.max(.98,16/u));for(const d of t){const{move:g,pos:w,lines:S}=d,E=w.x-a,K=w.y-c;let M=E*E+K*K;M>x*x||(r&&S&&M<.64&&(M*=.1+.9*(M/.64)**2),y&&g.face===y.face&&g.slot===y.slot&&(M*=.88,g.x===y.x&&g.y===y.y&&g.level===y.level&&(M*=.67)),r&&S&&(M-=1e-5*(S-.02*d.level)),M<b-1e-7&&(i=g,b=M))}return i}const Le=Math.PI/2,Pe=[new be,new be(0,Le,0),new be(0,Math.PI,0),new be(0,-Le,0),new be(-Le,0,0),new be(Le,0,0)].map(t=>new Et().setFromEuler(t)),We=[0,16720463,16742406,16763668,56962,1293567,9643775,16725435].map(t=>new je(t).convertLinearToSRGB()),dt=`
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
        ${Xt}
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
`,Vt=`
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
`,Ht=`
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
`;function Ot(t,a,c,y,r,u,i,b,x,d,g){const w=Pe.map(o=>{const l=a.clone().multiply(o);return{x:new j(1,0,0).applyQuaternion(l),y:new j(0,1,0).applyQuaternion(l),z:new j(0,0,1).applyQuaternion(l)}}),{width:S,height:E}=t.canvas;t.resetTransform(),t.clearRect(0,0,S,E);function K(o,l,A){const{x:m,y:C,z:N}=w[o];t.setTransform(m.x*r,-m.y*r,-C.x*r,C.y*r,S/2+(l.x-x.x+N.x*A)*r,E/2-(l.y-x.y+N.y*A)*r)}const M=new j;function T(o){w.forEach(({z:l},A)=>{if(!(l.z>0!==o||Math.abs(l.z)<.001)){K(A,M,c/2),t.fillStyle=o?"#44ffff06":A===5?"#103b68dc":l.x>0?"#232d7e46":"#421a7045",t.fillRect(-c/2,-c/2,c,c),t.lineWidth=.032,t.strokeStyle=o?"#aefcff06":u===A?"#9cfaff80":A===5?"#80edff70":"#80edff22",t.beginPath();for(let m=1-c/2;m<c/2;m++)t.moveTo(m,-c/2),t.lineTo(m,c/2),t.moveTo(-c/2,m),t.lineTo(c/2,m);t.stroke(),t.strokeStyle=o?"#86d8ff34":u===A?"#8efff6aa":"#85abed70",t.lineWidth=u===A?.052:.039,t.setLineDash([.28,.2]),t.strokeRect(-c/2,-c/2,c,c),t.setLineDash([])}})}T(!1);const P=[1,4,0].map(o=>w[o].z.clone().multiplyScalar(w[o].z.z>0?-c/2:c/2)),F=P.reduce((o,l)=>o.add(l),new j);t.setTransform(r,0,0,-r,S/2-x.x*r,E/2+x.y*r),t.beginPath();for(const o of P)t.moveTo(F.x,F.y),t.lineTo(F.x-2*o.x,F.y-2*o.y);t.strokeStyle="#3edfff59",t.lineWidth=.144,t.stroke(),t.strokeStyle="#95f4ffff",t.lineWidth=.055,t.stroke();const W=We.map(o=>{const l=t.createLinearGradient(0,-.47,0,.47),A="#"+o.getHexString("srgb-linear");return l.addColorStop(0,"#fff8ff"),l.addColorStop(.11,A),l.addColorStop(.3,"#"+o.clone().lerp(new je(1,1,1),.32).getHexString("srgb-linear")),l.addColorStop(.36,A),l.addColorStop(.68,A),l.addColorStop(.88,"#"+o.clone().lerp(new je(1,1,1),.2).getHexString("srgb-linear")),l.addColorStop(1,"#"+o.clone().multiplyScalar(.58).getHexString("srgb-linear")),l});for(const o of y){if(o.view.copy(o.center),o.drop){const l=Math.max(0,Math.min(1,(d-o.delay)/Math.min(245,137+26*o.drop)));o.view.y+=o.drop*(1-l*l)}o.view.applyQuaternion(a)}y.sort((o,l)=>+!!o.ghost-+!!l.ghost||o.view.z-l.view.z);for(const o of y){const l=Math.max(0,Math.min(1,(d-o.delay)*(o.broken?.0038*g.z:.0038)));if(o.broken&&l>=1)continue;const A=l>0&&l<1?Math.sin(l*2*Math.PI)*(1-l):0,m=o.broken?(1+.13*A)*(1-l*l):1+.16*o.power*A;if(o.broken)if(g.x===2)o.view.y+=l*l*.55;else{const C=w[[1,4,0][Math.abs(o.power)-1]].z,N=g.x===1?.81*l*l:g.x===3?.24*Math.sin(l*Math.PI):.27*l;o.view.addScaledVector(C,Math.sign(o.power)*N)}if(Te(o.color)==="storm"){const C=Gt(o.color);if(C){t.setTransform(r,0,0,r,S/2,E/2),t.globalAlpha=o.dim?.22:o.ghost?.82:o.broken?1-l*l:1,t.drawImage(C,o.view.x-x.x-.85*m,x.y-o.view.y-.85*m,1.7*m,1.7*m);continue}}w.forEach(({z:C},N)=>{if(C.z<.01)return;K(N,o.view,.466*m),t.scale(m,m),t.globalAlpha=o.dim?.18:o.ghost?.82:o.broken?1-l*l:1,t.fillStyle=W[o.color],t.beginPath(),t.roundRect(-.466,-.466,.932,.932,.119),t.fill();const fe=o.color-1;t.save(),t.clip(),t.globalAlpha*=b[o.color],t.drawImage(i,fe%4*128+16,Math.floor(fe/4)*128+16,96,96,-.466,-.466,.932,.932),t.restore(),t.fillStyle="rgba(30,11,85,"+Math.max(0,.17-.3*o.view.z/c-.13*C.y+.07*C.x)+")",t.fill(),o.broken&&(t.fillStyle="rgba(255,251,212,"+Math.sin(l*Math.PI)*(.35+.34*g.y)+")",t.fill()),(o.ghost||o.flash)&&(t.strokeStyle="#b9ffff",t.lineWidth=.065,t.stroke()),t.fillStyle="#ffffffb5",t.fillRect(-.31,-.31,.18,.075)})}t.globalAlpha=1,T(!0)}function Kt(t,a,c,y){const r=a.n,u=(r-1)*.5,i=document.createElement("canvas"),b=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}),x=b?new St({canvas:i,context:b,alpha:!0,antialias:!0}):null;let d=x?null:i.getContext("2d"),g;function w(){g||!x||(g=document.createElement("canvas"),g.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:scaleX(-1)",t.insertBefore(g,i.nextSibling),d=g.getContext("2d"),i.style.opacity="0",B())}x&&(x.debug.onShaderError=()=>{console.error("WebGLProgram failed, switching to canvas"),w()},i.addEventListener("webglcontextlost",w)),i.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;transform:scaleX(-1)",i.tabIndex=0,i.setAttribute("aria-label","Stack from the floor. Fill a line at the base or reach the top of a column. Drag left or right to turn. Tap to lock or unlock. Pinch or scroll to zoom."),t.append(i);const S=document.createElement("div");S.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",S.innerHTML=`<svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">
    <path fill="#100b43" fill-opacity=".44" stroke="#8cf8ff" stroke-width="1.4" stroke-linejoin="round"/>
    <path fill="none" stroke="#deffff" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
    <g stroke="#412454" stroke-width="2">
      <circle r="11" fill="#261647" fill-opacity=".84" />
      <circle r="9" fill="none" stroke="#ffec81" stroke-width="2.5"/>
      <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" stroke="none" fill="#ffec81"/>
    </g>
  </svg>`;const E=S.querySelector("path"),K=S.querySelectorAll("path")[1],M=S.querySelector("g"),T=document.createElement("div");T.style.cssText="position:absolute;top:1%;left:1%;padding:4px 10px;border-radius:14px;background:#180e40ec;font-size:clamp(12px,3.1vw,15px);font-weight:800;line-height:1.25;text-align:left;white-space:pre-line";const P=document.createElement("span");P.style.cssText="display:block;color:#ffec81",P.textContent="Aim for ✦ to clear",S.append(T),S.hidden=!0,t.append(S);const F=new At,W=new Ct;F.add(W);const o=new Tt(-1,1,1,-1,.1,128);o.position.z=48;const l=e=>Math.PI-.655-(e>=0&&e<4?e*Le:0);let A=l(c);W.rotation.set(.52,A,0);const m={stormStyle:{value:0},stormTime:{value:0},pixelStyle:{value:0},neonStyle:{value:0},side:{value:r},center:{value:-1},elapsed:{value:1e3},floorLines:{value:new we},perfect:{value:0}},C=Yt(m.elapsed);W.add(C.mesh);const N=new lt(new Ft(r,r),new He({vertexShader:dt,fragmentShader:Vt,uniforms:m,side:Lt,transparent:!0,depthWrite:!1}),6),fe=new j,he=new Pt,me=new j(1,1,1);for(let e=0;e<6;e++)fe.set(0,0,r/2).applyQuaternion(Pe[e]),N.setMatrixAt(e,he.compose(fe,Pe[e],me)),N.setColorAt(e,new je(e,0,0));N.material.forceSinglePass=!1,N.renderOrder=1,W.add(N);const H=document.createElement("canvas");H.width=512,H.height=256;const ve=new It(H);ve.flipY=!1;const re=Array(8).fill(0);let Y="",X=!1,ee=0,q=!1,_=1,oe=.01,de=-1/0,te=0;const Me=()=>!document.body.classList.contains("still")&&!matchMedia("(prefers-reduced-motion: reduce)").matches;function pe(e,n){const s=r>10||e===1||navigator.hardwareConcurrency<=4,f=new $e(.94,.94,.94,s?1:2,.177),h=new ct(new Float32Array(n*3),3),p=new ct(new Float32Array(n*4),4),v=new lt(f,new He({vertexShader:dt,fragmentShader:Ht,defines:{USE_GLAZE:1},uniforms:{...m,releaseFX:C.releaseFX,glazeMap:{value:ve},mode:{value:e}},transparent:e!==0,depthWrite:e===0,depthTest:e!==2}),n);f.setAttribute("glaze",h),f.setAttribute("reaction",p),v.setColorAt(0,We[0]),v.count=0,v.frustumCulled=!1,v.renderOrder=[0,2,4,3][e],W.add(v);const z=[];function V(L,k,R=0,$=0,G=0){const ce=v.count++,U=k-1;return v.setMatrixAt(ce,he.makeTranslation(L.x,L.y,L.z)),v.setColorAt(ce,We[k]),h.setXYZ(ce,U%4,Math.floor(U/4),re[k]),p.setXYZW(ce,e===3?2:-G,R,$,0),z.push({center:L,color:k,view:new j,dim:e===1,ghost:e===2,broken:e===3,delay:R,power:$,drop:G}),ce}function D(){v.count=0,z.length=0}function ae(){v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),h.needsUpdate=p.needsUpdate=!0}function se(){z.forEach(({color:L},k)=>h.setZ(k,re[L])),h.needsUpdate=!0}function I(){f.dispose(),v.material.dispose(),v.dispose()}return{mesh:v,reaction:p,objects:z,add:V,reset:D,flush:ae,recoat:se,destroy:I}}const ue=pe(0,r**3),Ie=pe(1,3*r*r),ie=pe(2,96),ge=pe(3,Math.min(r**3,192)),Ge=[ue,Ie,ie,ge];let ke=[];const Xe=new Map;let ne=Ve(W.quaternion);function Re(){ue.reset(),Ie.reset(),Xe.clear();const e=ne.includes(1)?u:-u,n=ne.includes(4)?u:-u,s=ne.includes(0)?u:-u;for(const{center:f,color:h,index:p,delay:v,amount:z,drop:V}of ke){const{x:D,y:ae,z:se}=f,L=!(D===e||ae===n||se===s)&&(D===-e||ae===-n||se===-s)?Ie:ue,k=L.add(f,h,v,z,V);Xe.set(p,{layer:L,i:k})}ue.flush(),Ie.flush(),t.dataset.faces=ne.join(",")}function Je(e,n,s){const f=n&&s&&Me()&&(!!x||a.voxels.reduce((I,L)=>I+ +!!L,0)<420),h=new Set,p=new Set;let v=new j;if(f&&n&&s){const I=e.tray[n.slot],L=I?Oe(I):s.placed.map(([k,R])=>[k-n.x,R-n.y,0]);for(const[k,R,$]of L){const G=qe(r,n.face,n.x+k,n.y+R,s.level+$);v.add(Fe(G,r)),h.add(G)}v.multiplyScalar(1/h.size);for(const k of s.removed)p.add(k)}de=f?performance.now():-1/0,C.reset(),ge.reset();const z=Math.min(p.size,192),V=n&&(a.feverMoves??0)>(e.feverMoves??0),D=s&&z?C.begin(a,s,!!V,v,z):void 0;te=Math.max(450,D?.duration??0);const ae=new Map;if(m.floorLines.value.set(0,0),m.perfect.value=0,f&&s){for(const[L,k]of s.fallen)ae.set(k,(k-L)/r);const I=L=>L.reduce((k,R)=>k|1<<R,0);m.floorLines.value.set(I(s.rows),I(s.cols)),m.perfect.value=Number(s.faceClear),z&&(te=Math.max(te,s.faceClear?860:625))}ke=[];const se=D?r*(.66+.34*D.power):2.6;for(let I=0;I<a.voxels.length;I++){const L=a.voxels[I];if(!L)continue;const k=Fe(I,r),R=k.distanceTo(v),$=f?h.has(I)?1:Math.max(0,1-R/se)*(D?.35+.34*D.power:.42):0,G=ae.get(I)??0;ke.push({index:I,drop:G,center:k,color:L,delay:G?(V?46:102)+Math.min(58,R*10):h.has(I)?0:Math.min(180,R/r*195),amount:$})}if(D&&n){let I=0;for(const L of p){if(I++>=z)break;const k=Fe(L,r),R=e.voxels[L]||e.tray[n.slot]?.color||3,{delay:$,direction:G}=D.motion(L,k);ge.add(k,R,$,G),x&&D.scatter(k,We[R],$,I)}}C.flush(),ge.flush(),Re()}function Ke(){if(X)return;const e=re.map((p,v)=>v?Wt(v):""),n=e.join();if(n===Y)return;Y=n;const s=H.getContext("2d");if(!s)return;const f=e.slice(1).map((p,v)=>jt(v+1)),h=Te()==="storm";m.stormStyle.value=Number(h),ue.mesh.material.transparent=h,m.neonStyle.value=Te()==="neon"?1:0,m.pixelStyle.value=Te()==="pixel"?1:0,s.clearRect(0,0,H.width,H.height),f.forEach((p,v)=>{const z=v+1;if(!p){re[z]=0;return}s.drawImage(p,v%4*128,Math.floor(v/4)*128,128,128),re[z]=qt(z)?.92:Te()==="jelly"?.42:.84}),ve.needsUpdate=!0,Ge.forEach(p=>p.recoat()),B()}let Z=null,ze=-1,De=[],Ee=[];const Ye=[],ye=[];let xe=-1/0;const O=new Map,le=new we;function mt(e){!Number.isInteger(e)||!Pe[e]||(Se(null),ze=-1,_=1,le.set(0,0),A=l(e),W.rotation.set(.52,A,0),ne=Ve(W.quaternion),Re(),Ze())}function vt(){return[5]}function gt(e,n,s){const f=i.getBoundingClientRect();if(!f.width||!f.height||e<f.left||e>f.right||n<f.top||n>f.bottom||O.size)return null;ze!==s&&(De=Bt(a,s,W.quaternion),ze=s);const h=(1-2*(e-f.left)/f.width)*o.right+o.position.x,p=(1-2*(n-f.top)/f.height)*o.top+o.position.y;return Qt(De,h,p,Z,a,f.width/(2*o.right))}function et(e,n=a){if(!n.tray[e.slot])return{x:t.clientWidth*.5,y:t.clientHeight*.5};const s=_t(n,e).applyQuaternion(W.quaternion);return{x:(1-(s.x-o.position.x)/o.right)*t.clientWidth*.5,y:(1-(s.y-o.position.y)/o.top)*t.clientHeight*.5}}function tt(e,n){const s=t.clientWidth,f=t.clientHeight,h=s/(o.right*2),p=U=>new we(s*.5-(U.x-o.position.x)*h,f*.5-(U.y-o.position.y)*h),v=W.quaternion.clone().multiply(Pe[e.face]),z=(U,Q,Ue)=>p(new j(U-r*.5,r*.5-Q,r*.5-Ue).applyQuaternion(v)),V=U=>U.x.toFixed(1)+","+U.y.toFixed(1);let D="";const ae=new we,se=new we;for(const[U,Q]of n.placed)D+="M"+[z(U,Q,0),z(U+1,Q,0),z(U+1,Q+1,0),z(U,Q+1,0)].map(V).join(" ")+"Z",ae.add(z(U+.5,Q+.5,0)),se.add(z(U+.5,Q+.5,n.level));E.setAttribute("d",D);const I=1/n.placed.length;K.setAttribute("d",n.level?"M"+V(ae.multiplyScalar(I))+"L"+V(se.multiplyScalar(I)):"");const L=n.axes.includes("Y")?"Tower":n.level?"Stack":"Floor",k=n.lineCount,R=k?`
`+k+(k===1?" line":" lines")+" · Combo ×"+(a.combo+1):"";T.textContent=L+" · Layer "+(n.level+1)+R,T.style.color=k?"#ffef91":"#adfbff";let $=0,G;if(!k)for(const U of De){if(!U.lines)continue;const Q=p(U.pos);if(Q.x<11||Q.y<11||Q.x>s-11||Q.y>f-11)continue;const Ue=U.lines-.02*U.level;Ue>$&&($=Ue,G=Q)}M.style.display=G?"":"none",G&&(M.setAttribute("transform","translate("+V(G)+")"),T.append(P));const ce=et(e);T.style.left=ce.y<70&&ce.x<s/2||G&&G.y<55&&G.x<s/2?"auto":"1%",T.style.right=T.style.left==="auto"?"1%":"auto",S.hidden=!1}function ot(e,n){for(const s of e){const f=Xe.get(s);if(!f)continue;const{layer:h,i:p}=f;h.reaction.setW(p,n),h.reaction.needsUpdate=!0,h.objects[p].flash=!!n}}function Se(e){if(e&&(!ne.includes(e.face)||!Ut(a,e))&&(e=null),!e&&!Z||e&&Z&&e.slot===Z.slot&&e.face===Z.face&&e.x===Z.x&&e.y===Z.y&&e.level===Z.level)return;ot(Ee,0),Ee=[];const n=Z;Z=e,m.center.value=e?.face??-1;const s=e&&ft(a,e);if(Ye.length=0,ye.length=0,e&&s){if(Me()){if(xe=performance.now(),n?.face===e.face&&n.slot===e.slot)for(const p of ie.objects)Ye.push(p.center.clone())}else xe=-1/0;Ee=s.removed,ot(Ee,.44),tt(e,s);const f=a.tray[e.slot].color;ie.reset();for(const[p,v,z]of Oe(a.tray[e.slot])){const V=Fe(qe(r,e.face,e.x+p,e.y+v,s.level+z),r);ye.push(V)}const h=new j(0,0,1).applyQuaternion(W.quaternion.clone().invert());ye.sort((p,v)=>p.dot(h)-v.dot(h));for(const p of ye)ie.add(p.clone(),f)}else S.hidden=!0,ie.reset(),xe=-1/0;ie.flush(),e&&!O.size?(cancelAnimationFrame(ee),at(performance.now())):B()}function yt(e){if(!Number.isFinite(xe))return;const n=Math.max(0,Math.min(1,(e-xe)/88)),s=1-(1-n)**3;ie.objects.forEach(({center:f},h)=>{const p=Ye[h],v=p&&p.distanceToSquared(ye[h])<4.1;f.copy(ye[h]),v&&f.lerp(p,1-s);const z=v?1-.038*Math.sin(Math.PI*n):.8+.2*s+.038*Math.sin(Math.PI*n);ie.mesh.setMatrixAt(h,he.makeScale(z,z,z).setPosition(f))}),ie.mesh.instanceMatrix.needsUpdate=!0,n<1?B():xe=-1/0}function nt(e){if(!e||q)return;Se(null),ze=-1,A=(A-e)%(2*Math.PI),W.rotation.set(.52,A,0);const n=Ve(W.quaternion),s=n.some(f=>!ne.includes(f));(s||n[0]!==ne[0]||n[1]!==ne[1])&&(t.dataset.faces=n.join(",")),ne=n,s&&Re(),B()}function B(){!ee&&!X&&(ee=requestAnimationFrame(at))}let _e=0;function at(e){if(ee=0,X||document.hidden)return;if(clearTimeout(_e),m.stormStyle.value&&Me()&&!d&&ke.length){m.stormTime.value=e*.003;const s=!!document.querySelector("dialog[open]");_e=window.setTimeout(B,s?650:r>10||ke.length>140?210:96)}yt(e);const n=Math.max(0,e-de);if(m.elapsed.value=Math.min(n,1e3),n<te?B():ge.mesh.count&&(ge.reset(),C.reset()),C.unit.value=i.width/(2*o.right),g||x?.render(F,o),d){g&&(g.width!==i.width||g.height!==i.height)&&(g.width=i.width,g.height=i.height);const s=Ge.flatMap(f=>f.objects);Ot(d,W.quaternion,r,s,i.width/(2*o.right),m.center.value,H,re,le,n,C.releaseFX.value)}}function Ze(){const e=t.clientWidth,n=t.clientHeight;if(!e||!n)return;const s=Math.sqrt(3)*r*.511/(Math.min(e,n)*_);o.left=-(o.right=e*s),o.bottom=-(o.top=n*s);const f=Math.max(0,r*.84-Math.min(o.right,o.top)*.86);le.clampScalar(-f,f),o.position.set(le.x,le.y,48),o.updateProjectionMatrix(),oe=Math.PI*.76/Math.min(e,n)/Math.sqrt(_),t.dataset.zoom=_.toFixed(2),B()}function it(){const e=t.clientWidth,n=t.clientHeight;if(!e||!n||X)return;Ze(),Z&&tt(Z,ft(a,Z));const s=Math.min(Math.max(.72,devicePixelRatio),r>10||navigator.hardwareConcurrency<=4?1.5:2,(r>10?880:1080)/Math.max(e,n));x?(x.setPixelRatio(s),x.setSize(e,n,!1)):(i.width=Math.round(e*s),i.height=Math.round(n*s))}function Ne(e,n,s,f=0,h=0){const p=i.getBoundingClientRect();if(!p.width||!p.height)return;const v=_;_=Math.min(2.65,Math.max(.78,_*e));const z=1-v/_;le.x+=o.right*((1-2*(n-p.left)/p.width)*z+2*f/p.width),le.y+=o.top*((1-2*(s-p.top)/p.height)*z+2*h/p.height),_<=1&&le.set(0,0),Ze()}function Be(e){q=e,t.dataset.locked=String(q),i.style.cursor=q?"pointer":"grab",y(q),B()}function xt(e,n,s,f=a){if(X)return;const h=e.voxels!==a.voxels;Se(null),ze=-1,a=e,(h||n&&s)&&Je(f,n,s),Ke(),B()}let Ae=!1;i.onpointerdown=e=>{e.button!==0||O.size>=2||(Se(null),e.preventDefault(),i.focus({preventScroll:!0}),e.isTrusted&&i.setPointerCapture(e.pointerId),O.set(e.pointerId,new we(e.clientX,e.clientY)),Ae=O.size>1,q||(i.style.cursor="grabbing"))},i.onpointermove=e=>{const n=O.get(e.pointerId);if(!n)return;const s=e.clientX-n.x,f=e.clientY-n.y;if(!(!Ae&&s*s+f*f<25))if(Ae=!0,O.size===2){const h=Array.from(O.values()).find(v=>v!==n),p=Math.max(8,n.distanceTo(h));n.set(e.clientX,e.clientY),Ne(Math.max(8,n.distanceTo(h))/p,(n.x+h.x)*.5,(n.y+h.y)*.5,s*.5,f*.5)}else{if(n.set(e.clientX,e.clientY),q){_>1&&Ne(1,e.clientX,e.clientY,s,f);return}nt(oe*s)}},i.onpointerup=e=>{!O.delete(e.pointerId)||O.size||(Ae?(i.style.cursor=q?"pointer":"grab",B()):Be(!q))},i.onlostpointercapture=i.onpointercancel=e=>{O.delete(e.pointerId)&&(Ae=!0,i.style.cursor=q?"pointer":"grab")},i.onwheel=e=>{e.preventDefault(),Z||Ne(Math.exp(-.0018*e.deltaY*(e.deltaMode===1?16:1)),e.clientX,e.clientY)},i.onkeydown=e=>{if(O.size||Z||t.closest(".onFire"))return;const n=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowDown")-+(e.key==="ArrowUp"),f=["+","="].includes(e.key)?1.16:e.key==="-"?1/1.16:0;if(!(!n&&!s&&!f&&e.key!=="Enter"&&e.key!==" "))if(e.preventDefault(),e.stopPropagation(),f){const h=i.getBoundingClientRect();Ne(f,h.x+h.width*.5,h.y+h.height*.5)}else!n&&!s?Be(!q):nt(n*.22)};function st(){B()}i.addEventListener("webglcontextrestored",B),document.addEventListener("visibilitychange",st);const rt=new ResizeObserver(it);rt.observe(t),t.dataset.locked="false",Je(a),it(),Ke();function wt(){X||(X=!0,clearTimeout(_e),rt.disconnect(),cancelAnimationFrame(ee),document.removeEventListener("visibilitychange",st),i.removeEventListener("webglcontextrestored",B),i.remove(),S.remove(),N.geometry.dispose(),N.material.dispose(),N.dispose(),Ge.forEach(e=>e.destroy()),C.dispose(),ve.dispose(),H.width=H.height=1,i.removeEventListener("webglcontextlost",w),g?.remove(),x?.dispose(),x?.forceContextLoss())}return{destroy:wt,update:xt,target:gt,preview:Se,faces:vt,project:et,setLocked:Be,focus:mt}}export{Kt as overview};
