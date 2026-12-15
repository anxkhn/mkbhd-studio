import * as T from 'three'

// Static bounce light in room coordinates. The short-range contact pass below
// picks up moving parts, including the robot, without a shadow map per lamp.
export const light={value:1}
const overhead={value:null}
export function surface(type,map){
  const glass=type==='glass'||type==='frost', decal=type==='shadow'||type==='halo'
  return new T.ShaderMaterial({
    uniforms:{art:{value:map},power:light,overhead},
    defines:{[type.toUpperCase()]:1,...(map?{MAPPED:1}:{})},
    side:glass||type==='print'?T.DoubleSide:T.FrontSide,
    transparent:glass||decal, depthWrite:!glass&&!decal,
    blending:type==='halo'?T.AdditiveBlending:T.NormalBlending,
    vertexShader:`varying vec3 N,P,C;varying vec2 U;
    void main(){
      mat4 m=modelMatrix*instanceMatrix;
      vec3 world=(m*vec4(position,1.)).xyz;
      mat3 a=mat3(m);
      N=normalize(a*(normal/vec3(dot(a[0],a[0]),dot(a[1],a[1]),dot(a[2],a[2]))));
      P=world;C=instanceColor;U=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
    fragmentShader:`varying vec3 N,P,C;varying vec2 U;uniform sampler2D art,overhead;uniform float power;
    float hash(vec2 p){ vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z); }
    float shade(vec3 n){
      if(P.y>3. || n.y<-.6)return 1.;
      vec2 scale=vec2(1./48.,-1./21.);
      vec2 uv=vec2(0.,1.)+(P.xz+n.xz*.024)*scale;
      float angle=hash(gl_FragCoord.xy)*6.28;
      vec2 v=vec2(cos(angle),sin(angle));
      float coverage=0.;
      for(int i=0;i<12;i++){
        float f=float(i)/12.;
        float radius=.016+.53*f*f;
        vec2 offset=(v+vec2(.34,.28)+n.xz*.82)*radius;
        float top=3.2-3.4*texture2D(overhead,uv+offset*scale).r;
        float delta=top-P.y;
        coverage+=smoothstep(.019+radius*.23,.06+radius*1.9,delta)*(1.-.65*smoothstep(.68,1.94,delta));
        v=mat2(-.737,.676,-.676,-.737)*v;
      }
      return 1.-coverage*.042;
    }
    void main(){
      vec3 n=normalize(N),v=normalize(cameraPosition-P);
      vec3 c=C;
      #ifdef MAPPED
        vec4 texel=texture2D(art,U);
        if(texel.a<.5)discard;
        c*=texel.rgb;
      #endif
      #if defined(SHADOW) || defined(HALO)
        vec2 d=abs(2.*U-1.);
        float f=1.-smoothstep(.0,1.,length(d));
        gl_FragColor=vec4(c,f*.54);
      #elif defined(GLASS) || defined(FROST)
        float F=pow(1.-abs(dot(n,v)),3.);
        vec3 r=reflect(-v,n);
        float bars=smoothstep(.989,1.,cos(r.x*65.))*smoothstep(.25,.47,r.y);
        float alpha=.12+.35*F+.13*bars;
        #ifdef FROST
          alpha+=.68*(1.-smoothstep(1.42,2.36,P.y))+.045*hash(gl_FragCoord.xy);
        #endif
        gl_FragColor=vec4(c+vec3(.35*bars),alpha);
      #elif defined(GLOW)
        gl_FragColor=vec4(c*mix(.68,1.,power),1.);
      #else
        vec3 ref=reflect(-v,n);
        float fres=pow(1.-abs(dot(n,v)),4.);
        vec2 grid=mod(P.xz+vec2(.0,.0),vec2(3.,3.))-1.5;
        float lamps=exp(-.71*dot(grid,grid));
        float border=min(P.z,15.5-P.z);
        float window=exp(-.55*border);
        float bounce=.305+.29*n.y+.117*n.x+.05*n.z;
        float side=max(dot(n,normalize(vec3(.55,.78,.36))),0.);
        vec3 lit=vec3(bounce+.255*side+.162*lamps)+vec3(.59,.74,1.)*(window*.26+.096*(1.-n.y));
        float wash=exp(-.32*pow(abs(P.y-2.32),2.))*(.68+.32*cos(2.095*P.x+2.2));
        lit+=vec3(.44,.41,.36)*wash*window;
        lit+=vec3(.16,.15,.14)*smoothstep(1.,3.,P.y);
        lit*=.47+.53*smoothstep(-.09,.97,P.y+abs(n.y));
        lit*=.67+.33*smoothstep(0.,.62,border+abs(n.z));
        lit*=.77+.23*smoothstep(0.,.68,4.26-P.y+abs(n.y));
        if(P.x<10. && P.z<9.){
          float key=exp(-.27*distance(P,vec3(2.55,2.29,2.19)));
          lit+=vec3(.52,.49,.435)*key*max(0.,dot(n,normalize(vec3(2.55,2.29,2.19)-P)));
          lit*=.871;
          lit+=vec3(.05,.067,.143)*exp(-1.93*distance(P,vec3(5.,1.,0.)));
          lit*=.66+.34*smoothstep(0.,.86,min(P.x,10.-P.x)+abs(n.x));
        }
        bool glazing=P.z<8.?P.x>16.&&P.x<30.:P.x>25.&&P.x<31.;
        if(glazing){
          float sun=exp(-.25*border);
          vec2 panes=fract(vec2(P.x+.47*border,P.y+.59*border));
          vec2 beam=smoothstep(vec2(.02),vec2(.17),min(panes,1.-panes));
          lit+=vec3(.84,.94,1.17)*sun*(.36+.58*beam.x*beam.y);
        }
        float lobe=pow(max(0.,dot(ref,normalize(vec3(.2,.8,-.34)))),14.);
        float strip=smoothstep(.91,.995,cos(10.*ref.x))*smoothstep(.35,.84,ref.y);
        float shine=.012*lobe+.026*fres+.019*strip;
        #ifdef METAL
          lit*=.53+.47*ref.y+.22*cos(8.*ref.z);
          shine+=.23*lobe+.22*fres+.45*strip;
        #endif
        #ifdef FLOORING
          vec2 coord=P.xz/.6096;
          float tiles=hash(floor(coord));
          float grain=hash(floor(P.xz*350.));
          vec2 seam=abs(fract(coord)-.5);
          float weave=sin(690.*(tiles>.5?P.x:P.z));
          lit*=(.82+.18*tiles+.46*(grain-.5)+.041*weave)*(1.-.16*smoothstep(.496,.5,max(seam.x,seam.y)));
          shine*=.13;
        #endif
        #ifdef CONCRETE
          lit*=.97+.034*hash(floor(P.xz*200.))+.022*sin(P.z*19.+sin(P.x*2.73));
          shine+=fres*.11+.029*strip;
        #endif
        #ifdef FABRIC
          vec2 st=vec2(P.x+P.z,P.y+.34*P.x-.74*P.z);
          lit*=.975+.41*(hash(floor(st*510.))-.5)+.071*sin(st.x*1490.)*cos(st.y*1740.);
          shine=.013*fres;
        #endif
        #ifdef WOOD
          lit*=.86+.13*sin(280.*P.z+4.*sin(2.*P.x)+sin(P.z*68.))+.1*hash(floor(P.xz*200.));
        #endif
        vec3 color=(c*lit*shade(n)+shine)*mix(vec3(.225,.32,.57),vec3(1.),power);
        color-=max(color-.77,vec3(0.))*.42;
        gl_FragColor=vec4(color,1.);
      #endif
      #include <colorspace_fragment>
    }`
  })
}

export function createRenderer(canvas,scene,camera){
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance'})
  renderer.setClearColor(0xe8f4ff)
  // Orthographic height atlas, below the rigging. Only static solids cast into it.
  const w=matchMedia('(pointer:coarse)').matches?2048:4096,h=w/2
  const atlas=new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h)})
  const top=new T.OrthographicCamera(-24,24,10.5,-10.5,.01,3.41)
  top.position.set(24,3.21,10.5);top.rotation.x=-Math.PI/2
  function bake(){
    const omit=scene.children.filter(m=>m.visible&&(m.isGroup||m.material.transparent))
    omit.forEach(m=>m.visible=false)
    scene.overrideMaterial=new T.MeshDepthMaterial()
    renderer.setRenderTarget(atlas);renderer.render(scene,top);renderer.setRenderTarget(null)
    scene.overrideMaterial.dispose();scene.overrideMaterial=null
    omit.forEach(m=>m.visible=true);overhead.value=atlas.depthTexture
  }
  bake();canvas.addEventListener('webglcontextrestored',bake)
  const target=new T.WebGLRenderTarget(1,1,{samples:4,depthTexture:new T.DepthTexture(1,1),colorSpace:T.SRGBColorSpace})
  const post=new T.Scene(), flat=new T.OrthographicCamera(-1,1,1,-1,0,2)
  const uniforms={rgb:{value:target.texture},dep:{value:target.depthTexture},pixel:{value:new T.Vector2()},inverse:{value:camera.projectionMatrixInverse}}
  post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
    vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D rgb,dep;uniform vec2 pixel;uniform mat4 inverse; varying vec2 u;
    vec3 pos(vec2 uv){vec4 v=inverse*vec4(uv*2.-1.,texture2D(dep,uv).x*2.-1.,1.);return v.xyz/v.w;}
    void main(){
      vec3 p=pos(u),n=normalize(cross(dFdx(p),dFdy(p)));
      float ao=0.;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      float theta=jitter*6.283;
      vec2 dir=vec2(cos(theta),sin(theta));
      for(int i=0;i<16;i++){
        float r=(float(i)+jitter)/16.;
        vec2 uv=u+dir*pixel*(2.+r*r*min(124.,.38/(-p.z*pixel.y)));
        vec3 d=pos(uv)-p;
        float dist=length(d);
        ao+=max(0.,dot(n,d)/max(.0001,dist)-.085)*max(0.,1.-dist*1.68);
        dir=mat2(-.737,.676,-.676,-.737)*dir;
      }
      vec3 c=texture2D(rgb,u).rgb;
      c*=exp(-.154*ao);
      c*=1.055-.38*dot(u-.5,u-.5);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=.014*(jitter-.5);
    }`
  })))
  function resize(){
    const budget=matchMedia('(pointer:coarse)').matches?1150000:2700000
    const s=Math.min(devicePixelRatio,Math.sqrt(budget/(innerWidth*innerHeight)))
    const w=Math.round(innerWidth*s),h=Math.round(innerHeight*s)
    renderer.setSize(w,h,false);target.setSize(w,h);uniforms.pixel.value.set(1/w,1/h)
    camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  resize()
  return {resize,draw(){
    renderer.setRenderTarget(target);renderer.render(scene,camera)
    renderer.setRenderTarget(null);renderer.render(post,flat)
  }}
}
