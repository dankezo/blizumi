import{o as At,q as vt,r as Pe,u as Ee,w as Ct,x as Re,d as Ft,b as dt,y as ut,z as Tt,l as Lt,t as Be,A as It,g as Pt,B as Et}from"./index-Br_sm88n.js";import{B as Nt,b as Je,S as Ke,A as Ut,V as X,P as qt,c as Wt,W as Gt,d as jt,G as Xt,O as Rt,I as pt,e as Bt,D as Dt,a as xe,M as Yt,C as _e,f as _t,E as we,Q as Zt,g as ht}from"./three.module-BxSb6fLV.js";const Qt=`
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
`,Vt=`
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
`,Ht=`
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
`;function Ot(t){const i=navigator.hardwareConcurrency<=4?36:84,l={value:new X(0,0,1)};let g=-1;const r=new Nt,p=new Je(new Float32Array(i*3),3),a=new Je(new Float32Array(i*4),4),w=new Je(new Float32Array(i*4),4);r.setAttribute("position",p),r.setAttribute("velocity",a),r.setAttribute("ink",w);const x={value:1},d=new Ke({vertexShader:Vt,fragmentShader:Ht,uniforms:{elapsed:t,unit:x,releaseFX:l},transparent:!0,blending:Ut,depthWrite:!1}),h=new qt(r,d);h.frustumCulled=!1,h.renderOrder=3.5;let y=0;function C(){h.visible=!1,y=0}C();function F(T,P,L,U,n){const c=T.n,k=(T.seed+3*T.lines+T.combo*4+(T.feverMoves??0))%6,z=g=k===g?(k+1)%6:k,A=[5,8,10,15].includes(T.combo)||P.faceClear||P.lineCount>=4,E=(A?1:Math.min(.84,.32+.035*T.combo+.12*(P.lineCount-1)+.12*P.cascades))*(L?.72:1);l.value.set(z,E,L?1.65:A?.88:1.06);const Z=Math.min(i,Math.ceil((.8+2.3*E)*n),Math.round(6+E*E*64)),Me=(T.lines+T.seed)%2?1:-1,fe=new Map,Ne=j=>[Math.floor(j/c),c*c+Math.floor(j/(c*c))*c+j%c,2*c*c+j%(c*c)];if(P.axes.length>1)for(const j of new Set(P.removed))for(const $ of Ne(j))fe.set($,(fe.get($)??0)+1);function ne(j,$){let Q="XYZ".indexOf(P.axes[0]);if(fe.size){const he=Ne(j).map(me=>fe.get(me)??0);Q=he.indexOf(Math.max(...he))}const J=$.getComponent(Q)/(c-1),W=J<0?1:-1,G=Math.min(1,$.distanceTo(U)/c),re=(.86*(z===1?1-2*Math.abs(J):z===4?2*Math.abs(J):z===2||z===5?G:.5+Me*J)+.14*G)*(L?76:A?214:167),pe=z===1?W:z===5?-W:Me;return{delay:re,direction:(Q+1)*pe}}function ue(j,$,Q,J){const W=Math.floor(J*Z/n);for(;y<W&&y<i;){const G=y*2.39996+z*1.37+T.combo,de=(.68+1.83*E)*(.72+.28*Math.sin(G*1.53)),re=y%5===0?0:y%3===0?2:z===5||z===0||A&&y%2===1?3:z===3?2:1;p.setXYZ(y,j.x,j.y,j.z),a.setXYZW(y,re?de*Math.sin(G):0,re?de*Math.sin(G*2.72):0,re?de*Math.cos(G):0,Q+12+y%4*8),w.setXYZW(y,$.r,$.g,$.b,re),y++}}return{motion:ne,scatter:ue,duration:L?375:A?700:580,power:E}}function oe(){y&&(p.needsUpdate=a.needsUpdate=w.needsUpdate=!0,r.setDrawRange(0,y),h.visible=!0)}function b(){r.dispose(),d.dispose()}return{mesh:h,begin:F,flush:oe,reset:C,dispose:b,unit:x,releaseFX:l}}const Te=new X;function te(t,i,l,g,r,p){const a=2*Math.PI*r/4,w=Math.max(p-2*r,0),x=Math.PI/4;Te.copy(i),Te[g]=0,Te.normalize();const d=.5*a/(a+w),h=1-Te.angleTo(t)/x;return Math.sign(Te[l])===1?h*d:w/(a+w)+d+d*(1-h)}class et extends Wt{constructor(i=1,l=1,g=1,r=2,p=.1){const a=r*2+1;if(p=Math.min(i/2,l/2,g/2,p),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:i,height:l,depth:g,segments:r,radius:p},a===1)return;const w=this.toNonIndexed();this.index=null,this.attributes.position=w.attributes.position,this.attributes.normal=w.attributes.normal,this.attributes.uv=w.attributes.uv;const x=new X,d=new X,h=new X(i,l,g).divideScalar(2).subScalar(p),y=this.attributes.position.array,C=this.attributes.normal.array,F=this.attributes.uv.array,oe=y.length/6,b=new X,T=.5/a;for(let P=0,L=0;P<y.length;P+=3,L+=2)switch(x.fromArray(y,P),d.copy(x),d.x-=Math.sign(d.x)*T,d.y-=Math.sign(d.y)*T,d.z-=Math.sign(d.z)*T,d.normalize(),y[P+0]=h.x*Math.sign(x.x)+d.x*p,y[P+1]=h.y*Math.sign(x.y)+d.y*p,y[P+2]=h.z*Math.sign(x.z)+d.z*p,C[P+0]=d.x,C[P+1]=d.y,C[P+2]=d.z,Math.floor(P/oe)){case 0:b.set(1,0,0),F[L+0]=te(b,d,"z","y",p,g),F[L+1]=1-te(b,d,"y","z",p,l);break;case 1:b.set(-1,0,0),F[L+0]=1-te(b,d,"z","y",p,g),F[L+1]=1-te(b,d,"y","z",p,l);break;case 2:b.set(0,1,0),F[L+0]=1-te(b,d,"x","z",p,i),F[L+1]=te(b,d,"z","x",p,g);break;case 3:b.set(0,-1,0),F[L+0]=1-te(b,d,"x","z",p,i),F[L+1]=1-te(b,d,"z","x",p,g);break;case 4:b.set(0,0,1),F[L+0]=1-te(b,d,"x","y",p,i),F[L+1]=1-te(b,d,"y","x",p,l);break;case 5:b.set(0,0,-1),F[L+0]=te(b,d,"x","y",p,i),F[L+1]=1-te(b,d,"y","x",p,l);break}}static fromJSON(i){return new et(i.width,i.height,i.depth,i.segments,i.radius)}}function De(t){const i=new X(0,0,1).applyQuaternion(t.clone().invert());return[{f:i.z<=0?0:2,d:Math.abs(i.z)},{f:i.x<=0?1:3,d:Math.abs(i.x)},{f:i.y<=0?4:5,d:Math.abs(i.y)}].sort((g,r)=>r.d-g.d).map(g=>g.f)}function be(t,i){const l=(i-1)/2;return new X(t%i-l,l-Math.floor(t/i)%i,l-Math.floor(t/(i*i)))}function gt(t,i){const l=Ct(t.tray[i]),g=1+Math.max(...l.map(([a])=>a)),r=1+Math.max(...l.map(([,a])=>a)),p=Math.max(...l.map(([,,a])=>a));return{pts:l,w:g,h:r,depth:p}}function yt(t,i,l,g=vt(t,i)){const r=be(Pe(t.n,5,i.x,i.y,0),t.n),p=be(Pe(t.n,5,i.x+l.w-1,i.y+l.h-1,0),t.n),a=r.lerp(p,.5);let w=g;for(const[x,d,h]of l.pts)h||(w=Math.min(w,Ee(t,5,i.x+x,i.y+d)));return a.y+=(w+g+l.depth)/2,a}function $t(t,i){return yt(t,i,gt(t,i.slot))}function Jt(t,i){const{n:l}=t,g=new Uint8Array(l),r=new Uint8Array(l);for(let a=0;a<l;a++)for(let w=0;w<l;w++)t.voxels[Pe(l,5,w,a,0)]&&(g[a]++,r[w]++);const p=i.filter(([,,a])=>!a);return a=>{let w=0;for(const[x,d,h]of i){const y=a.x+x,C=a.y+d,F=Ee(t,5,y,C);F+h===l-1&&w++,!(F||h)&&(++g[C]===l&&w++,++r[y]===l&&w++)}for(const[x,d]of p){const h=a.x+x,y=a.y+d;Ee(t,5,h,y)||(g[y]--,r[h]--)}return w}}function Kt(t,i,l){const g=[];if(!t.tray[i])return g;const r=gt(t,i),p=Jt(t,r.pts);for(const a of At(t,5,i)){const w=vt(t,a);g.push({move:a,level:w,pos:yt(t,a,r,w).applyQuaternion(l),lines:p(a)})}return g}function eo(t,i,l,g,r,p=24){let a=null,w=1/0;const x=Math.min(1.32,Math.max(.98,16/p));for(const d of t){const{move:h,pos:y,lines:C}=d,F=y.x-i,oe=y.y-l;let b=F*F+oe*oe;b>x*x||(r&&C&&b<.64&&(b*=.1+.9*(b/.64)**2),g&&h.face===g.face&&h.slot===g.slot&&(b*=.88,h.x===g.x&&h.y===g.y&&h.level===g.level&&(b*=.67)),r&&C&&(b-=1e-5*(C-.02*d.level)),b<w-1e-7&&(a=h,w=b))}return a}const Le=Math.PI/2,Ie=[new we,new we(0,Le,0),new we(0,Math.PI,0),new we(0,-Le,0),new we(-Le,0,0),new we(Le,0,0)].map(t=>new Zt().setFromEuler(t)),Ye=[0,16720463,16742406,16763668,56962,1293567,9643775,16725435].map(t=>new _e(t).convertLinearToSRGB()),mt=`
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
        ${Qt}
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
`,to=`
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
`,oo=`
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
`;function no(t,i,l,g,r,p,a,w,x,d,h){const y=Ie.map(n=>{const c=i.clone().multiply(n);return{x:new X(1,0,0).applyQuaternion(c),y:new X(0,1,0).applyQuaternion(c),z:new X(0,0,1).applyQuaternion(c)}}),{width:C,height:F}=t.canvas;t.resetTransform(),t.clearRect(0,0,C,F);function oe(n,c,k){const{x:z,y:A,z:E}=y[n];t.setTransform(z.x*r,-z.y*r,-A.x*r,A.y*r,C/2+(c.x-x.x+E.x*k)*r,F/2-(c.y-x.y+E.y*k)*r)}const b=new X;function T(n){y.forEach(({z:c},k)=>{if(!(c.z>0!==n||Math.abs(c.z)<.001)){oe(k,b,l/2),t.fillStyle=n?"#44ffff06":k===5?"#103b68dc":c.x>0?"#232d7e46":"#421a7045",t.fillRect(-l/2,-l/2,l,l),t.lineWidth=.032,t.strokeStyle=n?"#aefcff06":p===k?"#9cfaff80":k===5?"#80edff70":"#80edff22",t.beginPath();for(let z=1-l/2;z<l/2;z++)t.moveTo(z,-l/2),t.lineTo(z,l/2),t.moveTo(-l/2,z),t.lineTo(l/2,z);t.stroke(),t.strokeStyle=n?"#86d8ff34":p===k?"#8efff6aa":"#85abed70",t.lineWidth=p===k?.052:.039,t.setLineDash([.28,.2]),t.strokeRect(-l/2,-l/2,l,l),t.setLineDash([])}})}T(!1);const P=[1,4,0].map(n=>y[n].z.clone().multiplyScalar(y[n].z.z>0?-l/2:l/2)),L=P.reduce((n,c)=>n.add(c),new X);t.setTransform(r,0,0,-r,C/2-x.x*r,F/2+x.y*r),t.beginPath();for(const n of P)t.moveTo(L.x,L.y),t.lineTo(L.x-2*n.x,L.y-2*n.y);t.strokeStyle="#3edfff59",t.lineWidth=.144,t.stroke(),t.strokeStyle="#95f4ffff",t.lineWidth=.055,t.stroke();const U=Ye.map(n=>{const c=t.createLinearGradient(0,-.47,0,.47),k="#"+n.getHexString("srgb-linear");return c.addColorStop(0,"#fff8ff"),c.addColorStop(.11,k),c.addColorStop(.3,"#"+n.clone().lerp(new _e(1,1,1),.32).getHexString("srgb-linear")),c.addColorStop(.36,k),c.addColorStop(.68,k),c.addColorStop(.88,"#"+n.clone().lerp(new _e(1,1,1),.2).getHexString("srgb-linear")),c.addColorStop(1,"#"+n.clone().multiplyScalar(.58).getHexString("srgb-linear")),c});for(const n of g){if(n.view.copy(n.center),n.drop){const c=Math.max(0,Math.min(1,(d-n.delay)/Math.min(245,137+26*n.drop)));n.view.y+=n.drop*(1-c*c)}n.view.applyQuaternion(i)}g.sort((n,c)=>+!!n.ghost-+!!c.ghost||n.view.z-c.view.z);for(const n of g){const c=Math.max(0,Math.min(1,(d-n.delay)*(n.broken?.0038*h.z:.0038)));if(n.broken&&c>=1)continue;const k=c>0&&c<1?Math.sin(c*2*Math.PI)*(1-c):0,z=n.broken?(1+.13*k)*(1-c*c):1+.16*n.power*k;if(n.broken)if(h.x===2)n.view.y+=c*c*.55;else{const A=y[[1,4,0][Math.abs(n.power)-1]].z,E=h.x===1?.81*c*c:h.x===3?.24*Math.sin(c*Math.PI):.27*c;n.view.addScaledVector(A,Math.sign(n.power)*E)}y.forEach(({z:A},E)=>{if(A.z<.01)return;oe(E,n.view,.466*z),t.scale(z,z),t.globalAlpha=n.dim?.18:n.ghost?.82:n.broken?1-c*c:1,t.fillStyle=U[n.color],t.beginPath(),t.roundRect(-.466,-.466,.932,.932,.119),t.fill();const Z=n.color-1;t.save(),t.clip(),t.globalAlpha*=w[n.color],t.drawImage(a,Z%4*128+16,Math.floor(Z/4)*128+16,96,96,-.466,-.466,.932,.932),t.restore(),t.fillStyle="rgba(30,11,85,"+Math.max(0,.17-.3*n.view.z/l-.13*A.y+.07*A.x)+")",t.fill(),n.broken&&(t.fillStyle="rgba(255,251,212,"+Math.sin(c*Math.PI)*(.35+.34*h.y)+")",t.fill()),(n.ghost||n.flash)&&(t.strokeStyle="#b9ffff",t.lineWidth=.065,t.stroke()),t.fillStyle="#ffffffb5",t.fillRect(-.31,-.31,.18,.075)})}t.globalAlpha=1,T(!0)}function so(t,i,l,g){const r=i.n,p=(r-1)*.5,a=document.createElement("canvas"),w=a.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}),x=w?new Gt({canvas:a,context:w,alpha:!0,antialias:!0}):null;let d=x?null:a.getContext("2d"),h;function y(){h||!x||(h=document.createElement("canvas"),h.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:scaleX(-1)",t.insertBefore(h,a.nextSibling),d=h.getContext("2d"),a.style.opacity="0",_())}x&&(x.debug.onShaderError=()=>{console.error("WebGLProgram failed, switching to canvas"),y()},a.addEventListener("webglcontextlost",y)),a.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;transform:scaleX(-1)",a.tabIndex=0,a.setAttribute("aria-label","Stack from the floor. Fill a line at the base or reach the top of a column. Drag left or right to turn. Tap to lock or unlock. Pinch or scroll to zoom."),t.append(a);const C=document.createElement("div");C.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",C.innerHTML=`<svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">
    <path fill="#100b43" fill-opacity=".12" stroke="#8cf8ff" stroke-opacity=".52" stroke-width="1.1" stroke-linejoin="round"/>
    <path fill="none" stroke="#deffff" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
    <g stroke="#412454" stroke-width="2">
      <circle r="11" fill="#261647" fill-opacity=".84" />
      <circle r="9" fill="none" stroke="#ffec81" stroke-width="2.5"/>
      <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" stroke="none" fill="#ffec81"/>
    </g>
  </svg>`;const F=C.querySelector("path"),oe=C.querySelectorAll("path")[1],b=C.querySelector("g"),T=document.createElement("div");T.style.cssText="position:absolute;top:1%;left:1%;padding:4px 10px;border-radius:14px;background:#180e40ec;font-size:clamp(12px,3.1vw,15px);font-weight:800;line-height:1.25;text-align:left;white-space:pre-line";const P=document.createElement("span");P.style.cssText="display:block;color:#ffec81",P.textContent="Aim for ✦ to clear",C.append(T),C.hidden=!0,t.append(C);const L=new jt,U=new Xt;L.add(U);const n=new Rt(-1,1,1,-1,.1,128);n.position.z=48;const c=e=>Math.PI-.655-(e>=0&&e<4?e*Le:0);let k=c(l);U.rotation.set(Re,k,0);const z=Pt(()=>Et(k,t.clientWidth/(n.right*2))),A={stormStyle:{value:0},stormTime:{value:0},pixelStyle:{value:0},neonStyle:{value:0},side:{value:r},center:{value:-1},elapsed:{value:1e3},floorLines:{value:new xe},perfect:{value:0}},E=Ot(A.elapsed);U.add(E.mesh);const Z=new pt(new Bt(r,r),new Ke({vertexShader:mt,fragmentShader:to,uniforms:A,side:Dt,transparent:!0,depthWrite:!1}),6),Me=new X,fe=new Yt,Ne=new X(1,1,1);for(let e=0;e<6;e++)Me.set(0,0,r/2).applyQuaternion(Ie[e]),Z.setMatrixAt(e,fe.compose(Me,Ie[e],Ne)),Z.setColorAt(e,new _e(e,0,0));Z.material.forceSinglePass=!1,Z.renderOrder=1,U.add(Z);const ne=document.createElement("canvas");ne.width=512,ne.height=256;const ue=new _t(ne);ue.flipY=!1;const j=Array(8).fill(0);let $="",Q=!1,J=0,W=!1,G=1,de=.01,re=-1/0,pe=0;const he=()=>!document.body.classList.contains("still")&&!matchMedia("(prefers-reduced-motion: reduce)").matches;function me(e,o){const s=r>10||e===1||navigator.hardwareConcurrency<=4,f=new et(.94,.94,.94,s?1:2,.177),m=new ht(new Float32Array(o*3),3),u=new ht(new Float32Array(o*4),4),v=new pt(f,new Ke({vertexShader:mt,fragmentShader:oo,defines:{USE_GLAZE:1},uniforms:{...A,releaseFX:E.releaseFX,glazeMap:{value:ue},mode:{value:e}},transparent:e!==0,depthWrite:e===0,depthTest:e!==2}),o);f.setAttribute("glaze",m),f.setAttribute("reaction",u),v.setColorAt(0,Ye[0]),v.count=0,v.frustumCulled=!1,v.renderOrder=[0,2,4,3][e],U.add(v);const S=[];function V(I,M,R=0,ee=0,H=0){const O=v.count++,Fe=M-1;return v.setMatrixAt(O,fe.makeTranslation(I.x,I.y,I.z)),v.setColorAt(O,Ye[M]),m.setXYZ(O,Fe%4,Math.floor(Fe/4),j[M]),u.setXYZW(O,e===3?2:-H,R,ee,0),S.push({center:I,color:M,view:new X,dim:e===1,ghost:e===2,broken:e===3,delay:R,power:ee,drop:H}),O}function D(){v.count=0,S.length=0}function se(){v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),m.needsUpdate=u.needsUpdate=!0}function ce(){S.forEach(({color:I},M)=>m.setZ(M,j[I])),m.needsUpdate=!0}function N(){f.dispose(),v.material.dispose(),v.dispose()}return{mesh:v,reaction:u,objects:S,add:V,reset:D,flush:se,recoat:ce,destroy:N}}const ke=me(0,r**3),Ue=me(1,3*r*r),le=me(2,96),ve=me(3,Math.min(r**3,192)),Ze=[ke,Ue,le,ve];let ze=[];const Qe=new Map;let ae=De(U.quaternion);function qe(){ke.reset(),Ue.reset(),Qe.clear();const e=ae.includes(1)?p:-p,o=ae.includes(4)?p:-p,s=ae.includes(0)?p:-p;for(const{center:f,color:m,index:u,delay:v,amount:S,drop:V}of ze){const{x:D,y:se,z:ce}=f,I=!(D===e||se===o||ce===s)&&(D===-e||se===-o||ce===-s)?Ue:ke,M=I.add(f,m,v,S,V);Qe.set(u,{layer:I,i:M})}ke.flush(),Ue.flush(),t.dataset.faces=ae.join(",")}function tt(e,o,s){const f=o&&s&&he()&&(!!x||i.voxels.reduce((N,I)=>N+ +!!I,0)<420),m=new Set,u=new Set;let v=new X;if(f&&o&&s){const I=e.tray[o.slot]?ut(e,o):s.placed.map(([M,R])=>[M,R,s.level]);for(const[M,R,ee]of I){const H=Pe(r,o.face,M,R,ee);v.add(be(H,r)),m.add(H)}v.multiplyScalar(1/m.size);for(const M of s.removed)u.add(M)}re=f?performance.now():-1/0,E.reset(),ve.reset();const S=Math.min(u.size,192),V=o&&(i.feverMoves??0)>(e.feverMoves??0),D=s&&S?E.begin(i,s,!!V,v,S):void 0;pe=Math.max(450,D?.duration??0);const se=new Map;if(A.floorLines.value.set(0,0),A.perfect.value=0,f&&s){for(const[I,M]of s.fallen)se.set(M,(M-I)/r);const N=I=>I.reduce((M,R)=>M|1<<R,0);A.floorLines.value.set(N(s.rows),N(s.cols)),A.perfect.value=Number(s.faceClear),S&&(pe=Math.max(pe,s.faceClear?860:625))}ze=[];const ce=D?r*(.66+.34*D.power):2.6;for(let N=0;N<i.voxels.length;N++){const I=i.voxels[N];if(!I)continue;const M=be(N,r),R=M.distanceTo(v),ee=f?m.has(N)?1:Math.max(0,1-R/ce)*(D?.35+.34*D.power:.42):0,H=se.get(N)??0;ze.push({index:N,drop:H,center:M,color:I,delay:H?(V?46:102)+Math.min(58,R*10):m.has(N)?0:Math.min(180,R/r*195),amount:ee})}if(D&&o){let N=0;for(const I of u){if(N++>=S)break;const M=be(I,r),R=e.voxels[I]||e.tray[o.slot]?.color||3,{delay:ee,direction:H}=D.motion(I,M);ve.add(M,R,ee,H),x&&D.scatter(M,Ye[R],ee,N)}}E.flush(),ve.flush(),qe()}function ot(){if(Q)return;const e=j.map((u,v)=>v?Tt(v):""),o=e.join();if(o===$)return;$=o;const s=ne.getContext("2d");if(!s)return;const f=e.slice(1).map((u,v)=>Lt(v+1)),m=Be()==="storm";A.stormStyle.value=Number(m),ke.mesh.material.transparent=m,A.neonStyle.value=Be()==="neon"?1:0,A.pixelStyle.value=Be()==="pixel"?1:0,s.clearRect(0,0,ne.width,ne.height),f.forEach((u,v)=>{const S=v+1;if(!u){j[S]=0;return}s.drawImage(u,v%4*128,Math.floor(v/4)*128,128,128),j[S]=It(S)?.92:Be()==="jelly"?.42:.84}),ue.needsUpdate=!0,Ze.forEach(u=>u.recoat()),_()}let Y=null,Se=-1,Ve=[],We=[];const He=[],ge=[];let ye=-1/0;const K=new Map,ie=new xe;function xt(e){!Number.isInteger(e)||!Ie[e]||(Ae(null),Se=-1,G=1,ie.set(0,0),k=c(e),z.invalidate(),U.rotation.set(Re,k,0),ae=De(U.quaternion),qe(),Ge())}function wt(){return[5]}function bt(e,o,s){const f=a.getBoundingClientRect();if(!f.width||!f.height||e<f.left||e>f.right||o<f.top||o>f.bottom||K.size)return null;Se!==s&&(Ve=Kt(i,s,U.quaternion),Se=s);const m=(1-2*(e-f.left)/f.width)*n.right+n.position.x,u=(1-2*(o-f.top)/f.height)*n.top+n.position.y;return eo(Ve,m,u,Y,i,f.width/(2*n.right))}function nt(e,o=i){if(!o.tray[e.slot])return{x:t.clientWidth*.5,y:t.clientHeight*.5};const s=$t(o,e).applyQuaternion(U.quaternion);return{x:(1-(s.x-n.position.x)/n.right)*t.clientWidth*.5,y:(1-(s.y-n.position.y)/n.top)*t.clientHeight*.5}}function at(e,o){const s=t.clientWidth,f=t.clientHeight,m=s/(n.right*2),u=q=>new xe(s*.5-(q.x-n.position.x)*m,f*.5-(q.y-n.position.y)*m),v=U.quaternion.clone().multiply(Ie[e.face]),S=(q,B,Xe)=>u(new X(q-r*.5,r*.5-B,r*.5-Xe).applyQuaternion(v)),V=q=>q.x.toFixed(1)+","+q.y.toFixed(1);let D="";const se=new xe,ce=new xe;for(const[q,B]of o.placed)D+="M"+[S(q,B,0),S(q+1,B,0),S(q+1,B+1,0),S(q,B+1,0)].map(V).join(" ")+"Z",se.add(S(q+.5,B+.5,0)),ce.add(S(q+.5,B+.5,Ee(i,5,q,B)));F.setAttribute("d",D);const N=1/o.placed.length;oe.setAttribute("d",o.level?"M"+V(se.multiplyScalar(N))+"L"+V(ce.multiplyScalar(N)):"");const I=o.axes.includes("Y")?"Tower":o.level?"Stack":"Floor",M=o.lineCount,R=M?`
`+M+(M===1?" line":" lines")+" · Combo ×"+(i.combo+1):"",ee=Math.min(...o.placed.map(([q,B])=>Ee(i,5,q,B)));T.textContent=(ee===o.level?I+" · Layer "+(o.level+1):"Stack · Layers "+(ee+1)+"–"+(o.level+1))+R,T.style.color=M?"#ffef91":"#adfbff";let H=0,O;if(!M)for(const q of Ve){if(!q.lines)continue;const B=u(q.pos);if(B.x<11||B.y<11||B.x>s-11||B.y>f-11)continue;const Xe=q.lines-.02*q.level;Xe>H&&(H=Xe,O=B)}b.style.display=O?"":"none",O&&(b.setAttribute("transform","translate("+V(O)+")"),T.append(P));const Fe=nt(e);T.style.left=Fe.y<70&&Fe.x<s/2||O&&O.y<55&&O.x<s/2?"auto":"1%",T.style.right=T.style.left==="auto"?"1%":"auto",C.hidden=!1}function it(e,o){for(const s of e){const f=Qe.get(s);if(!f)continue;const{layer:m,i:u}=f;m.reaction.setW(u,o),m.reaction.needsUpdate=!0,m.objects[u].flash=!!o}}function Ae(e){if(e&&(!ae.includes(e.face)||!Ft(i,e))&&(e=null),!e&&!Y||e&&Y&&e.slot===Y.slot&&e.face===Y.face&&e.x===Y.x&&e.y===Y.y&&e.level===Y.level)return;it(We,0),We=[];const o=Y;Y=e,A.center.value=e?.face??-1;const s=e&&dt(i,e);if(He.length=0,ge.length=0,e&&s){if(he()){if(ye=performance.now(),o?.face===e.face&&o.slot===e.slot)for(const u of le.objects)He.push(u.center.clone())}else ye=-1/0;We=s.removed,it(We,.44),at(e,s);const f=i.tray[e.slot].color;le.reset();for(const[u,v,S]of ut(i,e)){const V=be(Pe(r,e.face,u,v,S),r);ge.push(V)}const m=new X(0,0,1).applyQuaternion(U.quaternion.clone().invert());ge.sort((u,v)=>u.dot(m)-v.dot(m));for(const u of ge)le.add(u.clone(),f)}else C.hidden=!0,le.reset(),ye=-1/0;le.flush(),e&&!K.size?(cancelAnimationFrame(J),rt(performance.now())):_()}function Mt(e){if(!Number.isFinite(ye))return;const o=Math.max(0,Math.min(1,(e-ye)/88)),s=1-(1-o)**3;le.objects.forEach(({center:f},m)=>{const u=He[m],v=u&&u.distanceToSquared(ge[m])<4.1;f.copy(ge[m]),v&&f.lerp(u,1-s);const S=v?1-.038*Math.sin(Math.PI*o):.8+.2*s+.038*Math.sin(Math.PI*o);le.mesh.setMatrixAt(m,fe.makeScale(S,S,S).setPosition(f))}),le.mesh.instanceMatrix.needsUpdate=!0,o<1?_():ye=-1/0}function st(e){if(!e||W||document.getElementById("floating"))return;z.invalidate(),Ae(null),Se=-1,k=(k-e)%(2*Math.PI),U.rotation.set(Re,k,0);const o=De(U.quaternion),s=o.some(f=>!ae.includes(f));(s||o[0]!==ae[0]||o[1]!==ae[1])&&(t.dataset.faces=o.join(",")),ae=o,s&&qe(),_()}function _(){!J&&!Q&&(J=requestAnimationFrame(rt))}let Oe=0;function rt(e){if(J=0,Q||document.hidden)return;if(clearTimeout(Oe),A.stormStyle.value&&he()&&!d&&ze.length){A.stormTime.value=e*.003;const s=!!document.querySelector("dialog[open]");Oe=window.setTimeout(_,s?650:r>10||ze.length>140?210:96)}z.flush(),Mt(e);const o=Math.max(0,e-re);if(A.elapsed.value=Math.min(o,1e3),o<pe?_():ve.mesh.count&&(ve.reset(),E.reset()),E.unit.value=a.width/(2*n.right),h||x?.render(L,n),d){h&&(h.width!==a.width||h.height!==a.height)&&(h.width=a.width,h.height=a.height);const s=Ze.flatMap(f=>f.objects);no(d,U.quaternion,r,s,a.width/(2*n.right),A.center.value,ne,j,ie,o,E.releaseFX.value)}}function Ge(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o)return;const s=Math.sqrt(3)*r*.511/(Math.min(e,o)*G);n.left=-(n.right=e*s),n.bottom=-(n.top=o*s);const f=Math.max(0,r*.84-Math.min(n.right,n.top)*.86);ie.clampScalar(-f,f),n.position.set(ie.x,ie.y,48),n.updateProjectionMatrix(),de=Math.PI*.76/Math.min(e,o)/Math.sqrt(G),t.dataset.zoom=G.toFixed(2),_()}function lt(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o||Q)return;Ge(),Y&&at(Y,dt(i,Y));const s=Math.min(Math.max(.72,devicePixelRatio),r>10||navigator.hardwareConcurrency<=4?1.5:2,(r>10?880:1080)/Math.max(e,o));x?(x.setPixelRatio(s),x.setSize(e,o,!1)):(a.width=Math.round(e*s),a.height=Math.round(o*s))}function je(e,o,s,f=0,m=0){const u=a.getBoundingClientRect();if(!u.width||!u.height)return;const v=G;G=Math.min(2.65,Math.max(.78,G*e));const S=1-v/G;ie.x+=n.right*((1-2*(o-u.left)/u.width)*S+2*f/u.width),ie.y+=n.top*((1-2*(s-u.top)/u.height)*S+2*m/u.height),G<=1&&ie.set(0,0),Ge()}function $e(e){W=e,t.dataset.locked=String(W),a.style.cursor=W?"pointer":"grab",g(W),_()}function kt(e,o,s,f=i){if(Q)return;const m=e.voxels!==i.voxels;Ae(null),Se=-1,i=e,(m||o&&s)&&tt(f,o,s),ot(),_()}let Ce=!1;a.onpointerdown=e=>{e.button!==0||K.size>=2||document.getElementById("floating")||document.querySelector(".flight")||(Ae(null),e.preventDefault(),a.focus({preventScroll:!0}),e.isTrusted&&a.setPointerCapture(e.pointerId),K.set(e.pointerId,new xe(e.clientX,e.clientY)),Ce=K.size>1,W||(a.style.cursor="grabbing"))},a.onpointermove=e=>{const o=K.get(e.pointerId);if(!o)return;const s=e.clientX-o.x,f=e.clientY-o.y;if(!(!Ce&&s*s+f*f<25))if(Ce=!0,K.size===2){const m=Array.from(K.values()).find(v=>v!==o),u=Math.max(8,o.distanceTo(m));o.set(e.clientX,e.clientY),je(Math.max(8,o.distanceTo(m))/u,(o.x+m.x)*.5,(o.y+m.y)*.5,s*.5,f*.5)}else{if(o.set(e.clientX,e.clientY),W){G>1&&je(1,e.clientX,e.clientY,s,f);return}st(de*s)}},a.onpointerup=e=>{!K.delete(e.pointerId)||K.size||(Ce?(a.style.cursor=W?"pointer":"grab",_()):$e(!W))},a.onlostpointercapture=a.onpointercancel=e=>{K.delete(e.pointerId)&&(Ce=!0,a.style.cursor=W?"pointer":"grab")},a.onwheel=e=>{e.preventDefault(),Y||je(Math.exp(-.0018*e.deltaY*(e.deltaMode===1?16:1)),e.clientX,e.clientY)},a.onkeydown=e=>{if(K.size||Y||t.closest(".onFire"))return;const o=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowDown")-+(e.key==="ArrowUp"),f=["+","="].includes(e.key)?1.16:e.key==="-"?1/1.16:0;if(!(!o&&!s&&!f&&e.key!=="Enter"&&e.key!==" "))if(e.preventDefault(),e.stopPropagation(),f){const m=a.getBoundingClientRect();je(f,m.x+m.width*.5,m.y+m.height*.5)}else!o&&!s?$e(!W):st(o*.22)};function ct(){_()}a.addEventListener("webglcontextrestored",_),document.addEventListener("visibilitychange",ct);const ft=new ResizeObserver(lt);ft.observe(t),t.dataset.locked="false",tt(i),lt(),ot();function zt(){Q||(Q=!0,clearTimeout(Oe),ft.disconnect(),cancelAnimationFrame(J),document.removeEventListener("visibilitychange",ct),a.removeEventListener("webglcontextrestored",_),a.remove(),C.remove(),Z.geometry.dispose(),Z.material.dispose(),Z.dispose(),Ze.forEach(e=>e.destroy()),E.dispose(),ue.dispose(),ne.width=ne.height=1,a.removeEventListener("webglcontextlost",y),h?.remove(),x?.dispose(),x?.forceContextLoss())}function St(e){!Array.isArray(e)||e.length!==5||!e.every(Number.isFinite)||(k=e[0]%(2*Math.PI),U.rotation.set(Re,k,0),G=Math.max(.78,Math.min(2.65,e[1])),ie.set(e[2],e[3]),W=e[4]===1,a.style.cursor=W?"pointer":"grab",t.dataset.locked=String(W),ae=De(U.quaternion),qe(),z.invalidate(),Ge())}return{camera:z,pose:()=>[k,G,ie.x,ie.y,Number(W)],restore:St,destroy:zt,update:kt,target:bt,preview:Ae,faces:wt,project:nt,setLocked:$e,focus:xt}}export{so as overview};
