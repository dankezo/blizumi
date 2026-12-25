import{q as Ft,r as yt,u as Ee,w as Ne,x as Tt,y as Re,d as Lt,b as dt,z as pt,A as It,l as Pt,t as Be,B as Et,g as Nt,C as Ut}from"./index-C1cHjptF.js";import{B as qt,b as Je,S as Ke,A as Wt,V as U,P as jt,c as Gt,W as Xt,d as Rt,G as Bt,O as Dt,I as ut,e as Ot,D as Yt,a as Me,M as _t,C as Ye,f as Qt,E as ke,Q as Vt,g as ht}from"./three.module-BxSb6fLV.js";import{a as mt,b as Zt,s as Ht}from"./blockWave-CYP-JeXq.js";const $t=`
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
`,Jt=`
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
`,Kt=`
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
`;function eo(t){const a=navigator.hardwareConcurrency<=4?36:84,c={value:new U(0,0,1)};let g=-1;const r=new qt,u=new Je(new Float32Array(a*3),3),n=new Je(new Float32Array(a*4),4),b=new Je(new Float32Array(a*4),4);r.setAttribute("position",u),r.setAttribute("velocity",n),r.setAttribute("ink",b);const x={value:1},d=new Ke({vertexShader:Jt,fragmentShader:Kt,uniforms:{elapsed:t,unit:x,releaseFX:c},transparent:!0,blending:Wt,depthWrite:!1}),h=new jt(r,d);h.frustumCulled=!1,h.renderOrder=3.5;let w=0;function z(){h.visible=!1,w=0}z();function T(I,P,E,L,k){const j=I.n,i=(I.seed+3*I.lines+I.combo*4+(I.feverMoves??0))%6,l=g=i===g?(i+1)%6:i,y=[5,8,10,15].includes(I.combo)||P.faceClear||P.lineCount>=4,C=(y?1:Math.min(.84,.32+.035*I.combo+.12*(P.lineCount-1)+.12*P.cascades))*(E?.72:1);c.value.set(l,C,E?1.65:y?.88:1.06);const O=Math.min(a,Math.ceil((.8+2.3*C)*k),Math.round(6+C*C*64)),V=(I.lines+I.seed)%2?1:-1,ee=new Map,he=R=>[Math.floor(R/j),j*j+Math.floor(R/(j*j))*j+R%j,2*j*j+R%(j*j)];if(P.axes.length>1)for(const R of new Set(P.removed))for(const te of he(R))ee.set(te,(ee.get(te)??0)+1);function ie(R,te){let $="XYZ".indexOf(P.axes[0]);if(ee.size){const ge=he(R).map(ye=>ee.get(ye)??0);$=ge.indexOf(Math.max(...ge))}const oe=te.getComponent($)/(j-1),G=oe<0?1:-1,X=Math.min(1,te.distanceTo(L)/j),fe=(.86*(l===1?1-2*Math.abs(oe):l===4?2*Math.abs(oe):l===2||l===5?X:.5+V*oe)+.14*X)*(E?76:y?214:167),pe=l===1?G:l===5?-G:V;return{delay:fe,direction:($+1)*pe}}function ve(R,te,$,oe){const G=Math.floor(oe*O/k);for(;w<G&&w<a;){const X=w*2.39996+l*1.37+I.combo,me=(.68+1.83*C)*(.72+.28*Math.sin(X*1.53)),fe=w%5===0?0:w%3===0?2:l===5||l===0||y&&w%2===1?3:l===3?2:1;u.setXYZ(w,R.x,R.y,R.z),n.setXYZW(w,fe?me*Math.sin(X):0,fe?me*Math.sin(X*2.72):0,fe?me*Math.cos(X):0,$+12+w%4*8),b.setXYZW(w,te.r,te.g,te.b,fe),w++}}return{motion:ie,scatter:ve,duration:E?375:y?700:580,power:C}}function K(){w&&(u.needsUpdate=n.needsUpdate=b.needsUpdate=!0,r.setDrawRange(0,w),h.visible=!0)}function M(){r.dispose(),d.dispose()}return{mesh:h,begin:T,flush:K,reset:z,dispose:M,unit:x,releaseFX:c}}const Le=new U;function ae(t,a,c,g,r,u){const n=2*Math.PI*r/4,b=Math.max(u-2*r,0),x=Math.PI/4;Le.copy(a),Le[g]=0,Le.normalize();const d=.5*n/(n+b),h=1-Le.angleTo(t)/x;return Math.sign(Le[c])===1?h*d:b/(n+b)+d+d*(1-h)}class et extends Gt{constructor(a=1,c=1,g=1,r=2,u=.1){const n=r*2+1;if(u=Math.min(a/2,c/2,g/2,u),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:a,height:c,depth:g,segments:r,radius:u},n===1)return;const b=this.toNonIndexed();this.index=null,this.attributes.position=b.attributes.position,this.attributes.normal=b.attributes.normal,this.attributes.uv=b.attributes.uv;const x=new U,d=new U,h=new U(a,c,g).divideScalar(2).subScalar(u),w=this.attributes.position.array,z=this.attributes.normal.array,T=this.attributes.uv.array,K=w.length/6,M=new U,I=.5/n;for(let P=0,E=0;P<w.length;P+=3,E+=2)switch(x.fromArray(w,P),d.copy(x),d.x-=Math.sign(d.x)*I,d.y-=Math.sign(d.y)*I,d.z-=Math.sign(d.z)*I,d.normalize(),w[P+0]=h.x*Math.sign(x.x)+d.x*u,w[P+1]=h.y*Math.sign(x.y)+d.y*u,w[P+2]=h.z*Math.sign(x.z)+d.z*u,z[P+0]=d.x,z[P+1]=d.y,z[P+2]=d.z,Math.floor(P/K)){case 0:M.set(1,0,0),T[E+0]=ae(M,d,"z","y",u,g),T[E+1]=1-ae(M,d,"y","z",u,c);break;case 1:M.set(-1,0,0),T[E+0]=1-ae(M,d,"z","y",u,g),T[E+1]=1-ae(M,d,"y","z",u,c);break;case 2:M.set(0,1,0),T[E+0]=1-ae(M,d,"x","z",u,a),T[E+1]=ae(M,d,"z","x",u,g);break;case 3:M.set(0,-1,0),T[E+0]=1-ae(M,d,"x","z",u,a),T[E+1]=1-ae(M,d,"z","x",u,g);break;case 4:M.set(0,0,1),T[E+0]=1-ae(M,d,"x","y",u,a),T[E+1]=1-ae(M,d,"y","x",u,c);break;case 5:M.set(0,0,-1),T[E+0]=ae(M,d,"x","y",u,a),T[E+1]=1-ae(M,d,"y","x",u,c);break}}static fromJSON(a){return new et(a.width,a.height,a.depth,a.segments,a.radius)}}function De(t){const a=new U(0,0,1).applyQuaternion(t.clone().invert());return[{f:a.z<=0?0:2,d:Math.abs(a.z)},{f:a.x<=0?1:3,d:Math.abs(a.x)},{f:a.y<=0?4:5,d:Math.abs(a.y)}].sort((g,r)=>r.d-g.d).map(g=>g.f)}function ze(t,a){const c=(a-1)/2;return new U(t%a-c,c-Math.floor(t/a)%a,c-Math.floor(t/(a*a)))}function xt(t,a){const c=Tt(t.tray[a]),g=1+Math.max(...c.map(([n])=>n)),r=1+Math.max(...c.map(([,n])=>n)),u=Math.max(...c.map(([,,n])=>n));return{pts:c,w:g,h:r,depth:u}}function wt(t,a,c,g=yt(t,a)){const r=ze(Ee(t.n,5,a.x,a.y,0),t.n),u=ze(Ee(t.n,5,a.x+c.w-1,a.y+c.h-1,0),t.n),n=r.lerp(u,.5);let b=g;for(const[x,d,h]of c.pts)h||(b=Math.min(b,Ne(t,5,a.x+x,a.y+d)));return n.y+=(b+g+c.depth)/2,n}function vt(t,a){return wt(t,a,xt(t,a.slot))}function to(t,a){const{n:c}=t,g=new Uint8Array(c),r=new Uint8Array(c);for(let n=0;n<c;n++)for(let b=0;b<c;b++)t.voxels[Ee(c,5,b,n,0)]&&(g[n]++,r[b]++);const u=a.filter(([,,n])=>!n);return n=>{let b=0;for(const[x,d,h]of a){const w=n.x+x,z=n.y+d,T=Ne(t,5,w,z);T+h===c-1&&b++,!(T||h)&&(++g[z]===c&&b++,++r[w]===c&&b++)}for(const[x,d]of u){const h=n.x+x,w=n.y+d;Ne(t,5,h,w)||(g[w]--,r[h]--)}return b}}function oo(t,a,c){const g=[];if(!t.tray[a])return g;const r=xt(t,a),u=to(t,r.pts);for(const n of Ft(t,5,a)){const b=yt(t,n);g.push({move:n,level:b,pos:wt(t,n,r,b).applyQuaternion(c),lines:u(n)})}return g}function no(t,a,c,g,r,u=24){let n=null,b=1/0;const x=Math.min(1.32,Math.max(.98,16/u));for(const d of t){const{move:h,pos:w,lines:z}=d,T=w.x-a,K=w.y-c;let M=T*T+K*K;M>x*x||(r&&z&&M<.64&&(M*=.1+.9*(M/.64)**2),g&&h.face===g.face&&h.slot===g.slot&&(M*=.88,h.x===g.x&&h.y===g.y&&h.level===g.level&&(M*=.67)),r&&z&&(M-=1e-5*(z-.02*d.level)),M<b-1e-7&&(n=h,b=M))}return n}const Ie=Math.PI/2,Pe=[new ke,new ke(0,Ie,0),new ke(0,Math.PI,0),new ke(0,-Ie,0),new ke(-Ie,0,0),new ke(Ie,0,0)].map(t=>new Vt().setFromEuler(t)),Oe=[0,16720463,16742406,16763668,56962,1293567,9643775,16725435].map(t=>new Ye(t).convertLinearToSRGB()),gt=`
  #ifdef USE_GLAZE
    attribute vec3 glaze;
    attribute vec4 reaction;
    varying vec2 pulse;
    uniform float elapsed;
    uniform vec3 releaseFX;
    uniform vec3 waveOrigin;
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
        ${$t}
      }else if (reaction.x < -.5) {
        float drop = -reaction.x;
        float advance = clamp((elapsed-reaction.y)/min(245.,137.+drop*26.),0.,1.);
        float land = clamp((elapsed-reaction.y-min(245.,137.+drop*26.))/180.,0.,1.);
        float bounce = sin(6.283185*land)*(1.-land);
        point *= vec3(1.) + vec3(.096,-.17,.096)*bounce;
        point.y += drop*(1.-advance*advance)-.085*bounce;
        pulse.x += max(0.,bounce)*.44;
      }else if (reaction.z < 0. && t > 0. && t < 1.) {
        vec3 ray = instanceMatrix[3].xyz - waveOrigin;
        ray /= max(1., length(ray));
        float crest = -1.4*reaction.z*sin(9.42478*t)*(1.-t)*(1.-t);
        point *= vec3(1.) + vec3(.057,-.096,.057)*crest;
        point += (.073*ray + vec3(0.,.055,0.))*crest;
        pulse.x += .42*max(0.,crest);
      }else{
        point *= vec3(1.)+vec3(.18,-.29,.18)*beat*reaction.z;
        pulse.x+=max(0.,beat)*reaction.z*.38;
      }
    #endif
    vec4 view = modelViewMatrix * instanceMatrix * vec4(point, 1.);
    depth = view.z + 48.;
    gl_Position = projectionMatrix * view;
  }
`,ao=`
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
`,io=`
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
`;function so(t,a,c,g,r,u,n,b,x,d,h,w){const z=Pe.map(i=>{const l=a.clone().multiply(i);return{x:new U(1,0,0).applyQuaternion(l),y:new U(0,1,0).applyQuaternion(l),z:new U(0,0,1).applyQuaternion(l)}}),{width:T,height:K}=t.canvas;t.resetTransform(),t.clearRect(0,0,T,K);function M(i,l,y){const{x:C,y:O,z:V}=z[i];t.setTransform(C.x*r,-C.y*r,-O.x*r,O.y*r,T/2+(l.x-x.x+V.x*y)*r,K/2-(l.y-x.y+V.y*y)*r)}const I=new U;function P(i){z.forEach(({z:l},y)=>{if(!(l.z>0!==i||Math.abs(l.z)<.001)){M(y,I,c/2),t.fillStyle=i?"#44ffff06":y===5?"#103b68dc":l.x>0?"#232d7e46":"#421a7045",t.fillRect(-c/2,-c/2,c,c),t.lineWidth=.032,t.strokeStyle=i?"#aefcff06":u===y?"#9cfaff80":y===5?"#80edff70":"#80edff22",t.beginPath();for(let C=1-c/2;C<c/2;C++)t.moveTo(C,-c/2),t.lineTo(C,c/2),t.moveTo(-c/2,C),t.lineTo(c/2,C);t.stroke(),t.strokeStyle=i?"#86d8ff34":u===y?"#8efff6aa":"#85abed70",t.lineWidth=u===y?.052:.039,t.setLineDash([.28,.2]),t.strokeRect(-c/2,-c/2,c,c),t.setLineDash([])}})}P(!1);const E=[1,4,0].map(i=>z[i].z.clone().multiplyScalar(z[i].z.z>0?-c/2:c/2)),L=E.reduce((i,l)=>i.add(l),new U);t.setTransform(r,0,0,-r,T/2-x.x*r,K/2+x.y*r),t.beginPath();for(const i of E)t.moveTo(L.x,L.y),t.lineTo(L.x-2*i.x,L.y-2*i.y);t.strokeStyle="#3edfff59",t.lineWidth=.144,t.stroke(),t.strokeStyle="#95f4ffff",t.lineWidth=.055,t.stroke();const k=Oe.map(i=>{const l=t.createLinearGradient(0,-.47,0,.47),y="#"+i.getHexString("srgb-linear");return l.addColorStop(0,"#fff8ff"),l.addColorStop(.11,y),l.addColorStop(.3,"#"+i.clone().lerp(new Ye(1,1,1),.32).getHexString("srgb-linear")),l.addColorStop(.36,y),l.addColorStop(.68,y),l.addColorStop(.88,"#"+i.clone().lerp(new Ye(1,1,1),.2).getHexString("srgb-linear")),l.addColorStop(1,"#"+i.clone().multiplyScalar(.58).getHexString("srgb-linear")),l}),j=new U;for(const i of g){if(i.view.copy(i.center),i.drop){const l=Math.max(0,Math.min(1,(d-i.delay)/Math.min(245,137+26*i.drop)));i.view.y+=i.drop*(1-l*l)}else if(!i.broken&&i.power<0){const l=mt(d-i.delay,-i.power);j.subVectors(i.center,w),i.view.addScaledVector(j,.073*l/Math.max(1,j.length())),i.view.y+=.055*l}i.view.applyQuaternion(a)}g.sort((i,l)=>+!!i.ghost-+!!l.ghost||i.view.z-l.view.z);for(const i of g){const l=Math.max(0,Math.min(1,(d-i.delay)*(i.broken?.0038*h.z:.0038)));if(i.broken&&l>=1)continue;const y=l>0&&l<1?Math.sin(l*2*Math.PI)*(1-l):0,C=!i.broken&&i.power<0?mt(d-i.delay,-i.power):0,O=i.broken?(1+.13*y)*(1-l*l):i.power<0?1+.048*C:1+.16*i.power*y;if(i.broken)if(h.x===2)i.view.y+=l*l*.55;else{const V=z[[1,4,0][Math.abs(i.power)-1]].z,ee=h.x===1?.81*l*l:h.x===3?.24*Math.sin(l*Math.PI):.27*l;i.view.addScaledVector(V,Math.sign(i.power)*ee)}z.forEach(({z:V},ee)=>{if(V.z<.01)return;M(ee,i.view,.466*O),t.scale(O,O),t.globalAlpha=i.dim?.18:i.ghost?.82:i.broken?1-l*l:1,t.fillStyle=k[i.color],t.beginPath(),t.roundRect(-.466,-.466,.932,.932,.119),t.fill();const he=i.color-1;t.save(),t.clip(),t.globalAlpha*=b[i.color],t.drawImage(n,he%4*128+16,Math.floor(he/4)*128+16,96,96,-.466,-.466,.932,.932),t.restore(),t.fillStyle="rgba(30,11,85,"+Math.max(0,.17-.3*i.view.z/c-.13*V.y+.07*V.x)+")",t.fill(),i.broken?(t.fillStyle="rgba(255,251,212,"+Math.sin(l*Math.PI)*(.35+.34*h.y)+")",t.fill()):C>.025&&(t.fillStyle="rgba(255,254,224,"+.42*C+")",t.fill()),(i.ghost||i.flash)&&(t.strokeStyle="#b9ffff",t.lineWidth=.065,t.stroke()),t.fillStyle="#ffffffb5",t.fillRect(-.31,-.31,.18,.075)})}t.globalAlpha=1,P(!0)}function fo(t,a,c,g){const r=a.n,u=(r-1)*.5,n=document.createElement("canvas"),b=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}),x=b?new Xt({canvas:n,context:b,alpha:!0,antialias:!0}):null;let d=x?null:n.getContext("2d"),h;function w(){h||!x||(h=document.createElement("canvas"),h.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform:scaleX(-1)",t.insertBefore(h,n.nextSibling),d=h.getContext("2d"),n.style.opacity="0",Z())}x&&(x.debug.onShaderError=()=>{console.error("WebGLProgram failed, switching to canvas"),w()},n.addEventListener("webglcontextlost",w)),n.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:grab;transform:scaleX(-1)",n.tabIndex=0,n.setAttribute("aria-label","Stack from the floor. Fill a line at the base or reach the top of a column. Drag left or right to turn. Tap to lock or unlock. Pinch or scroll to zoom."),t.append(n);const z=document.createElement("div");z.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",z.innerHTML=`<svg aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">
    <path fill="#100b43" fill-opacity=".12" stroke="#8cf8ff" stroke-opacity=".52" stroke-width="1.1" stroke-linejoin="round"/>
    <path fill="none" stroke="#deffff" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
    <g stroke="#412454" stroke-width="2">
      <circle r="11" fill="#261647" fill-opacity=".84" />
      <circle r="9" fill="none" stroke="#ffec81" stroke-width="2.5"/>
      <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" stroke="none" fill="#ffec81"/>
    </g>
  </svg>`;const T=z.querySelector("path"),K=z.querySelectorAll("path")[1],M=z.querySelector("g"),I=document.createElement("div");I.style.cssText="position:absolute;top:1%;left:1%;padding:4px 10px;border-radius:14px;background:#180e40ec;font-size:clamp(12px,3.1vw,15px);font-weight:800;line-height:1.25;text-align:left;white-space:pre-line";const P=document.createElement("span");P.style.cssText="display:block;color:#ffec81",P.textContent="Aim for ✦ to clear",z.append(I),z.hidden=!0,t.append(z);const E=new Rt,L=new Bt;E.add(L);const k=new Dt(-1,1,1,-1,.1,128);k.position.z=48;const j=e=>Math.PI-.655-(e>=0&&e<4?e*Ie:0);let i=j(c);L.rotation.set(Re,i,0);const l=Nt(()=>Ut(i,t.clientWidth/(k.right*2))),y={stormStyle:{value:0},stormTime:{value:0},pixelStyle:{value:0},neonStyle:{value:0},side:{value:r},center:{value:-1},elapsed:{value:1e3},floorLines:{value:new Me},perfect:{value:0},waveOrigin:{value:new U}},C=eo(y.elapsed);L.add(C.mesh);const O=new ut(new Ot(r,r),new Ke({vertexShader:gt,fragmentShader:ao,uniforms:y,side:Yt,transparent:!0,depthWrite:!1}),6),V=new U,ee=new _t,he=new U(1,1,1);for(let e=0;e<6;e++)V.set(0,0,r/2).applyQuaternion(Pe[e]),O.setMatrixAt(e,ee.compose(V,Pe[e],he)),O.setColorAt(e,new Ye(e,0,0));O.material.forceSinglePass=!1,O.renderOrder=1,L.add(O);const ie=document.createElement("canvas");ie.width=512,ie.height=256;const ve=new Qt(ie);ve.flipY=!1;const R=Array(8).fill(0);let te="",$=!1,oe=0,G=!1,X=1,me=.01,fe=-1/0,pe=0;const ge=()=>!document.body.classList.contains("still")&&!matchMedia("(prefers-reduced-motion: reduce)").matches;function ye(e,o){const s=r>10||e===1||navigator.hardwareConcurrency<=4,f=new et(.94,.94,.94,s?1:2,.177),m=new ht(new Float32Array(o*3),3),p=new ht(new Float32Array(o*4),4),v=new ut(f,new Ke({vertexShader:gt,fragmentShader:io,defines:{USE_GLAZE:1},uniforms:{...y,releaseFX:C.releaseFX,glazeMap:{value:ve},mode:{value:e}},transparent:e!==0,depthWrite:e===0,depthTest:e!==2}),o);f.setAttribute("glaze",m),f.setAttribute("reaction",p),v.setColorAt(0,Oe[0]),v.count=0,v.frustumCulled=!1,v.renderOrder=[0,2,4,3][e],L.add(v);const S=[];function J(Y,A,B=0,N=0,D=0){const q=v.count++,Q=A-1;return v.setMatrixAt(q,ee.makeTranslation(Y.x,Y.y,Y.z)),v.setColorAt(q,Oe[A]),m.setXYZ(q,Q%4,Math.floor(Q/4),R[A]),p.setXYZW(q,e===3?2:-D,B,N,0),S.push({center:Y,color:A,view:new U,dim:e===1,ghost:e===2,broken:e===3,delay:B,power:N,drop:D}),q}function H(){v.count=0,S.length=0}function ce(){v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),m.needsUpdate=p.needsUpdate=!0}function le(){S.forEach(({color:Y},A)=>m.setZ(A,R[Y])),m.needsUpdate=!0}function ue(){f.dispose(),v.material.dispose(),v.dispose()}return{mesh:v,reaction:p,objects:S,add:J,reset:H,flush:ce,recoat:le,destroy:ue}}const Se=ye(0,r**3),Ue=ye(1,3*r*r),de=ye(2,96),xe=ye(3,Math.min(r**3,192)),_e=[Se,Ue,de,xe];let Ae=[];const Qe=new Map;let se=De(L.quaternion);function qe(){Se.reset(),Ue.reset(),Qe.clear();const e=se.includes(1)?u:-u,o=se.includes(4)?u:-u,s=se.includes(0)?u:-u;for(const{center:f,color:m,index:p,delay:v,amount:S,drop:J}of Ae){const{x:H,y:ce,z:le}=f,Y=!(H===e||ce===o||le===s)&&(H===-e||ce===-o||le===-s)?Ue:Se,A=Y.add(f,m,v,S,J);Qe.set(p,{layer:Y,i:A})}Se.flush(),Ue.flush(),t.dataset.faces=se.join(",")}function tt(e,o,s){const f=o&&s&&ge()&&(!!x||a.voxels.reduce((A,B)=>A+ +!!B,0)<420),m=new Set,p=new Set;let v=new U;if(f&&o&&s){const B=e.tray[o.slot]?pt(e,o):s.placed.map(([N,D])=>[N,D,s.level]);for(const[N,D,q]of B){const Q=Ee(r,o.face,N,D,q);v.add(ze(Q,r)),m.add(Q)}v.multiplyScalar(1/m.size);for(const N of s.removed)p.add(N)}fe=f?performance.now():-1/0,C.reset(),xe.reset();const S=Math.min(p.size,192),J=o&&(a.feverMoves??0)>(e.feverMoves??0),H=s&&S?C.begin(a,s,!!J,v,S):void 0;pe=Math.max(450,H?.duration??0);const ce=new Map;if(y.floorLines.value.set(0,0),y.perfect.value=0,f&&s){for(const[B,N]of s.fallen)ce.set(N,(N-B)/r);const A=B=>B.reduce((N,D)=>N|1<<D,0);y.floorLines.value.set(A(s.rows),A(s.cols)),y.perfect.value=Number(s.faceClear),S&&(pe=Math.max(pe,s.faceClear?860:625))}Ae=[];const le=H&&s&&Zt(a,e,s),ue=y.waveOrigin.value;le&&o&&ue.copy(e.tray[o.slot]?vt(e,o):v);const Y=new U;for(let A=0;A<a.voxels.length;A++){const B=a.voxels[A];if(!B)continue;const N=ze(A,r),D=N.distanceTo(v),q=ce.get(A)??0;let Q=0,F=0;if(q)F=(J?46:102)+Math.min(58,D*10);else if(m.has(A))Q=1;else if(le){Y.subVectors(N,ue).applyQuaternion(L.quaternion);const W=le(Math.hypot(Y.x,Y.y)/(2*k.right));W&&(Q=-W.power*Math.max(0,1-Math.abs(Y.z)/r),F=W.delay,pe=Math.max(pe,F+Ht))}else f&&!H&&(Q=Math.max(0,1-D/2.6)*.42,F=Math.min(180,D/r*195));Ae.push({index:A,drop:q,center:N,color:B,delay:F,amount:Q})}if(H&&o){let A=0;for(const B of p){if(A++>=S)break;const N=ze(B,r),D=e.voxels[B]||e.tray[o.slot]?.color||3,{delay:q,direction:Q}=H.motion(B,N);xe.add(N,D,q,Q),x&&H.scatter(N,Oe[D],q,A)}}C.flush(),xe.flush(),qe()}function ot(){if($)return;const e=R.map((p,v)=>v?It(v):""),o=e.join();if(o===te)return;te=o;const s=ie.getContext("2d");if(!s)return;const f=e.slice(1).map((p,v)=>Pt(v+1)),m=Be()==="storm";y.stormStyle.value=Number(m),Se.mesh.material.transparent=m,y.neonStyle.value=Be()==="neon"?1:0,y.pixelStyle.value=Be()==="pixel"?1:0,s.clearRect(0,0,ie.width,ie.height),f.forEach((p,v)=>{const S=v+1;if(!p){R[S]=0;return}s.drawImage(p,v%4*128,Math.floor(v/4)*128,128,128),R[S]=Et(S)?.92:Be()==="jelly"?.42:.84}),ve.needsUpdate=!0,_e.forEach(p=>p.recoat()),Z()}let _=null,Ce=-1,Ve=[],We=[];const Ze=[],we=[];let be=-1/0;const ne=new Map,re=new Me;function bt(e){!Number.isInteger(e)||!Pe[e]||(Fe(null),Ce=-1,X=1,re.set(0,0),i=j(e),l.invalidate(),L.rotation.set(Re,i,0),se=De(L.quaternion),qe(),je())}function Mt(){return[5]}function kt(e,o,s){const f=n.getBoundingClientRect();if(!f.width||!f.height||e<f.left||e>f.right||o<f.top||o>f.bottom||ne.size)return null;Ce!==s&&(Ve=oo(a,s,L.quaternion),Ce=s);const m=(1-2*(e-f.left)/f.width)*k.right+k.position.x,p=(1-2*(o-f.top)/f.height)*k.top+k.position.y;return no(Ve,m,p,_,a,f.width/(2*k.right))}function nt(e,o=a){if(!o.tray[e.slot])return{x:t.clientWidth*.5,y:t.clientHeight*.5};const s=vt(o,e).applyQuaternion(L.quaternion);return{x:(1-(s.x-k.position.x)/k.right)*t.clientWidth*.5,y:(1-(s.y-k.position.y)/k.top)*t.clientHeight*.5}}function at(e,o){const s=t.clientWidth,f=t.clientHeight,m=s/(k.right*2),p=F=>new Me(s*.5-(F.x-k.position.x)*m,f*.5-(F.y-k.position.y)*m),v=L.quaternion.clone().multiply(Pe[e.face]),S=(F,W,Xe)=>p(new U(F-r*.5,r*.5-W,r*.5-Xe).applyQuaternion(v)),J=F=>F.x.toFixed(1)+","+F.y.toFixed(1);let H="";const ce=new Me,le=new Me;for(const[F,W]of o.placed)H+="M"+[S(F,W,0),S(F+1,W,0),S(F+1,W+1,0),S(F,W+1,0)].map(J).join(" ")+"Z",ce.add(S(F+.5,W+.5,0)),le.add(S(F+.5,W+.5,Ne(a,5,F,W)));T.setAttribute("d",H);const ue=1/o.placed.length;K.setAttribute("d",o.level?"M"+J(ce.multiplyScalar(ue))+"L"+J(le.multiplyScalar(ue)):"");const Y=o.axes.includes("Y")?"Tower":o.level?"Stack":"Floor",A=o.lineCount,B=A?`
`+A+(A===1?" line":" lines")+" · Combo ×"+(a.combo+1):"",N=Math.min(...o.placed.map(([F,W])=>Ne(a,5,F,W)));I.textContent=(N===o.level?Y+" · Layer "+(o.level+1):"Stack · Layers "+(N+1)+"–"+(o.level+1))+B,I.style.color=A?"#ffef91":"#adfbff";let D=0,q;if(!A)for(const F of Ve){if(!F.lines)continue;const W=p(F.pos);if(W.x<11||W.y<11||W.x>s-11||W.y>f-11)continue;const Xe=F.lines-.02*F.level;Xe>D&&(D=Xe,q=W)}M.style.display=q?"":"none",q&&(M.setAttribute("transform","translate("+J(q)+")"),I.append(P));const Q=nt(e);I.style.left=Q.y<70&&Q.x<s/2||q&&q.y<55&&q.x<s/2?"auto":"1%",I.style.right=I.style.left==="auto"?"1%":"auto",z.hidden=!1}function it(e,o){for(const s of e){const f=Qe.get(s);if(!f)continue;const{layer:m,i:p}=f;m.reaction.setW(p,o),m.reaction.needsUpdate=!0,m.objects[p].flash=!!o}}function Fe(e){if(e&&(!se.includes(e.face)||!Lt(a,e))&&(e=null),!e&&!_||e&&_&&e.slot===_.slot&&e.face===_.face&&e.x===_.x&&e.y===_.y&&e.level===_.level)return;it(We,0),We=[];const o=_;_=e,y.center.value=e?.face??-1;const s=e&&dt(a,e);if(Ze.length=0,we.length=0,e&&s){if(ge()){if(be=performance.now(),o?.face===e.face&&o.slot===e.slot)for(const p of de.objects)Ze.push(p.center.clone())}else be=-1/0;We=s.removed,it(We,.44),at(e,s);const f=a.tray[e.slot].color;de.reset();for(const[p,v,S]of pt(a,e)){const J=ze(Ee(r,e.face,p,v,S),r);we.push(J)}const m=new U(0,0,1).applyQuaternion(L.quaternion.clone().invert());we.sort((p,v)=>p.dot(m)-v.dot(m));for(const p of we)de.add(p.clone(),f)}else z.hidden=!0,de.reset(),be=-1/0;de.flush(),e&&!ne.size?(cancelAnimationFrame(oe),rt(performance.now())):Z()}function zt(e){if(!Number.isFinite(be))return;const o=Math.max(0,Math.min(1,(e-be)/88)),s=1-(1-o)**3;de.objects.forEach(({center:f},m)=>{const p=Ze[m],v=p&&p.distanceToSquared(we[m])<4.1;f.copy(we[m]),v&&f.lerp(p,1-s);const S=v?1-.038*Math.sin(Math.PI*o):.8+.2*s+.038*Math.sin(Math.PI*o);de.mesh.setMatrixAt(m,ee.makeScale(S,S,S).setPosition(f))}),de.mesh.instanceMatrix.needsUpdate=!0,o<1?Z():be=-1/0}function st(e){if(!e||G||document.getElementById("floating"))return;l.invalidate(),Fe(null),Ce=-1,i=(i-e)%(2*Math.PI),L.rotation.set(Re,i,0);const o=De(L.quaternion),s=o.some(f=>!se.includes(f));(s||o[0]!==se[0]||o[1]!==se[1])&&(t.dataset.faces=o.join(",")),se=o,s&&qe(),Z()}function Z(){!oe&&!$&&(oe=requestAnimationFrame(rt))}let He=0;function rt(e){if(oe=0,$||document.hidden)return;if(clearTimeout(He),y.stormStyle.value&&ge()&&!d&&Ae.length){y.stormTime.value=e*.003;const s=!!document.querySelector("dialog[open]");He=window.setTimeout(Z,s?650:r>10||Ae.length>140?210:96)}l.flush(),zt(e);const o=Math.max(0,e-fe);if(y.elapsed.value=Math.min(o,1e3),o<pe?Z():xe.mesh.count&&(xe.reset(),C.reset()),C.unit.value=n.width/(2*k.right),h||x?.render(E,k),d){h&&(h.width!==n.width||h.height!==n.height)&&(h.width=n.width,h.height=n.height);const s=_e.flatMap(f=>f.objects);so(d,L.quaternion,r,s,n.width/(2*k.right),y.center.value,ie,R,re,o,C.releaseFX.value,y.waveOrigin.value)}}function je(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o)return;const s=Math.sqrt(3)*r*.511/(Math.min(e,o)*X);k.left=-(k.right=e*s),k.bottom=-(k.top=o*s);const f=Math.max(0,r*.84-Math.min(k.right,k.top)*.86);re.clampScalar(-f,f),k.position.set(re.x,re.y,48),k.updateProjectionMatrix(),me=Math.PI*.54/Math.min(e,o)/Math.sqrt(X),t.dataset.zoom=X.toFixed(2),Z()}function lt(){const e=t.clientWidth,o=t.clientHeight;if(!e||!o||$)return;je(),_&&at(_,dt(a,_));const s=Math.min(Math.max(.72,devicePixelRatio),r>10||navigator.hardwareConcurrency<=4?1.5:2,(r>10?880:1080)/Math.max(e,o));x?(x.setPixelRatio(s),x.setSize(e,o,!1)):(n.width=Math.round(e*s),n.height=Math.round(o*s))}function Ge(e,o,s,f=0,m=0){const p=n.getBoundingClientRect();if(!p.width||!p.height)return;const v=X;X=Math.min(2.65,Math.max(.78,X*e));const S=1-v/X;re.x+=k.right*((1-2*(o-p.left)/p.width)*S+2*f/p.width),re.y+=k.top*((1-2*(s-p.top)/p.height)*S+2*m/p.height),X<=1&&re.set(0,0),je()}function $e(e){G=e,t.dataset.locked=String(G),n.style.cursor=G?"pointer":"grab",g(G),Z()}function St(e,o,s,f=a){if($)return;const m=e.voxels!==a.voxels;Fe(null),Ce=-1,a=e,(m||o&&s)&&tt(f,o,s),ot(),Z()}let Te=!1;n.onpointerdown=e=>{e.button!==0||ne.size>=2||document.getElementById("floating")||document.querySelector(".flight")||(Fe(null),e.preventDefault(),n.focus({preventScroll:!0}),e.isTrusted&&n.setPointerCapture(e.pointerId),ne.set(e.pointerId,new Me(e.clientX,e.clientY)),Te=ne.size>1,G||(n.style.cursor="grabbing"))},n.onpointermove=e=>{const o=ne.get(e.pointerId);if(!o)return;const s=e.clientX-o.x,f=e.clientY-o.y;if(!(!Te&&s*s+f*f<49))if(Te=!0,ne.size===2){const m=Array.from(ne.values()).find(v=>v!==o),p=Math.max(8,o.distanceTo(m));o.set(e.clientX,e.clientY),Ge(Math.max(8,o.distanceTo(m))/p,(o.x+m.x)*.5,(o.y+m.y)*.5,s*.5,f*.5)}else{if(o.set(e.clientX,e.clientY),G){X>1&&Ge(1,e.clientX,e.clientY,s,f);return}st(me*s)}},n.onpointerup=e=>{!ne.delete(e.pointerId)||ne.size||(Te?(n.style.cursor=G?"pointer":"grab",Z()):$e(!G))},n.onlostpointercapture=n.onpointercancel=e=>{ne.delete(e.pointerId)&&(Te=!0,n.style.cursor=G?"pointer":"grab")},n.onwheel=e=>{e.preventDefault(),_||Ge(Math.exp(-.00115*e.deltaY*(e.deltaMode===1?16:1)),e.clientX,e.clientY)},n.onkeydown=e=>{if(ne.size||_||t.closest(".onFire"))return;const o=+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),s=+(e.key==="ArrowDown")-+(e.key==="ArrowUp"),f=["+","="].includes(e.key)?1.16:e.key==="-"?1/1.16:0;if(!(!o&&!s&&!f&&e.key!=="Enter"&&e.key!==" "))if(e.preventDefault(),e.stopPropagation(),f){const m=n.getBoundingClientRect();Ge(f,m.x+m.width*.5,m.y+m.height*.5)}else!o&&!s?$e(!G):st(o*.22)};function ct(){Z()}n.addEventListener("webglcontextrestored",Z),document.addEventListener("visibilitychange",ct);const ft=new ResizeObserver(lt);ft.observe(t),t.dataset.locked="false",tt(a),lt(),ot();function At(){$||($=!0,clearTimeout(He),ft.disconnect(),cancelAnimationFrame(oe),document.removeEventListener("visibilitychange",ct),n.removeEventListener("webglcontextrestored",Z),n.remove(),z.remove(),O.geometry.dispose(),O.material.dispose(),O.dispose(),_e.forEach(e=>e.destroy()),C.dispose(),ve.dispose(),ie.width=ie.height=1,n.removeEventListener("webglcontextlost",w),h?.remove(),x?.dispose(),x?.forceContextLoss())}function Ct(e){!Array.isArray(e)||e.length!==5||!e.every(Number.isFinite)||(i=e[0]%(2*Math.PI),L.rotation.set(Re,i,0),X=Math.max(.78,Math.min(2.65,e[1])),re.set(e[2],e[3]),G=e[4]===1,n.style.cursor=G?"pointer":"grab",t.dataset.locked=String(G),se=De(L.quaternion),qe(),l.invalidate(),je())}return{camera:l,pose:()=>[i,X,re.x,re.y,Number(G)],restore:Ct,destroy:At,update:St,target:kt,preview:Fe,faces:Mt,project:nt,setLocked:$e,focus:bt}}export{fo as overview};
