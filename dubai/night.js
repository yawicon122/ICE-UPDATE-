// A small, self-contained Dubai diorama. All geometry is in metres. The
// skyline is an artistic reconstruction, not a map or a stitched panorama.
function nightCity(canvas) {
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
 if(!gl)return null;
 const TAU=2*Math.PI;
 let seed=622;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function program(v,f){
   const p=gl.createProgram();
   for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     const s=gl.createShader(type);
     gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);
     gl.compileShader(s);
     if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
     gl.attachShader(p,s);gl.deleteShader(s);
   }
   gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   return p
 }
 const view=`
 uniform vec3 eye,forward,right,up;
 uniform vec2 center,screen;
 uniform float focal;
 `;
 const triangle=`
 out vec2 uv;
 void main(){
   uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
   gl_Position=vec4(uv*2.-1.,0.,1.);
 }`;
 const common=`
 out vec4 frag;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
   vec2 f=fract(p); f=f*f*(3.-2.*f);
   p=floor(p);
   return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
 }
 const vec3 amber=vec3(1.,.58,.18),ice=vec3(.27,.77,1.),mist=vec3(.18,.245,.42);
 `;
 const horizon=program(triangle,view+common+`
 void main(){
   vec2 p=(gl_FragCoord.xy-center)/focal;
   vec3 ray=normalize(forward+right*p.x+up*p.y);
   float h=max(0.,ray.y);
   float haze=pow(.5+.5*dot(normalize(ray.xz),vec2(-.6,-.8)),3.);
   vec3 col=mix(vec3(.009,.018,.075),vec3(.035,.155,.38),exp(-h*5.8));
   col+=vec3(.17,.135,.15)*exp(-h*20.);
   col+=haze*vec3(.44,.21,.05)*exp(-h*24.);
   vec2 sky=ray.xz/(h+.35);
   float cloud=noise(sky*8.)*.48+noise(sky*26.)*.34+noise(sky*69.)*.18;
   col+=vec3(.08,.11,.16)*(cloud-.49)*exp(-h*2.);
   vec2 g=sky*184.;
   col+=smoothstep(.993,1.,hash(floor(g)))*max(0.,1.-length(fract(g)-.5)*2.)*smoothstep(.01,.27,h)*.85;
   if(ray.y<0.){
     float d=-eye.y/ray.y;
     vec2 a=eye.xz+ray.xz*d;
     float r=length(a),s=atan(a.x,a.y);
     vec2 blocks=abs(fract(a/116.)-.5)*116.;
     float lane=min(blocks.x,blocks.y);
     float avenue=min(abs(r-541.-72.*sin(s*3.)),abs(r-843.+103.*sin(s*5.)));
     float b=abs(r-218.-31.*sin(s*4.));
     float road=min(avenue,b);
     vec3 land=vec3(.031,.06,.122)+noise(a*.026)*.05;
     float pond=1.-smoothstep(-4.,4.,abs(r-326.-62.*cos(3.*s))-94.+36.*sin(2.*s));
     float lights=hash(floor(a/6.));
     land+=amber*(.16+lights)*exp(-lane*.27)*smoothstep(520.,680.,r);
     land+=mix(amber,ice,hash(floor(a/38.)))*pow(lights,14.)*.46;
     float rip=noise(vec2(s*75.,r*.37));
     vec3 water=vec3(.006,.085,.15)+vec3(.025,.26,.32)*rip*rip;
     water+=vec3(.32,.155,.07)*pow(noise(vec2(s*75.,.35))+rip*.32,5.);
     land=mix(land,water,pond);
     float stripes=abs(road-6.);
     land+=ice*.22*exp(-abs(b-26.)*.36);
     float trail=abs(r-440.-48.*sin(s*3.)+18.*cos(s*7.));
     land+=amber*(.43+lights*.6)*exp(-.35*trail);
     land*=1.-.5*exp(-.075*road);
     land+=amber*(.39*exp(-.086*road)+.91*exp(-.92*stripes));
     land+=vec3(1.,.93,.68)*exp(-abs(road-11.)*.86)*(.28+lights);
     col=mix(land,col,smoothstep(2600.,15100.,d));
   }
   frag=vec4(col,1.);
 }`);
 const city=program(view+`
 layout(location=0)in vec3 position;
 layout(location=1)in vec3 info;
 layout(location=2)in vec3 surface;
 out vec3 tex;
 flat out vec3 face;
 out float dist;
 void main(){
   vec3 delta=position-eye;
   float z=dot(delta,forward);
   vec2 plane=vec2(dot(delta,right),dot(delta,up));
   gl_Position=vec4(2.*(center*z+focal*plane)/screen-z,z*1.0005-8.,z);
   dist=z;tex=info;face=surface;
 }`,view+common+`
 in vec3 tex;
 flat in vec3 face;
 in float dist;
 void main(){
   float id=face.z;
   float along=tex.x, height=tex.y,cap=tex.z;
   float normal=dot(face.xy,-forward.xz);
   float spec=pow(max(0.,dot(face.xy,normalize(-forward.xz+vec2(.69,-.72)))),14.);
   vec2 pane=vec2(along/3.1,height/4.05);
   vec2 window=fract(pane);
   float occupied=hash(floor(pane)+id*156.);
   float rim=pow(1.-abs(normal),5.);
   float floorLine=step(window.y,.21);
   float mullion=step(window.x,.13);
   float edge=exp(-abs(cap)*1.23);
   float lit=step(.61+.23*hash(vec2(id,floor(height/24.))),occupied)*(1.-floorLine)*(1.-mullion);
   vec3 colour=mix(amber,ice,step(.53,id));
   vec3 wall=vec3(.021,.046,.098)+vec3(.07,.115,.163)*(spec+.6*rim);
   wall+=vec3(.035,.05,.075)*(normal*.7+floorLine*.42+mullion*.52);
   wall+=mix(vec3(1.,.75,.4),vec3(.69,.88,1.),step(.54,hash(floor(pane*.2))))*lit*(occupied-.59)*1.64;
   wall+=colour*edge*.89;
   if(id>1.){
     // Polished steel, glass, white service bands and the blue LED fins.
     wall+=vec3(.38,.51,.63)*(.12+spec*.67+.76*rim+.27*floorLine+.33*mullion);
     wall+=vec3(.47,.78,1.)*(1.15*edge+.22*step(cap,4.));
     wall+=vec3(.016,.113,.28)*step(mod(along,16.),1.22);
     wall+=vec3(.19,.19,.14)*lit;
     if(height>646.)wall+=vec3(.4,.54,.63);
   }else{
     float accent=step(.76,id)+step(id,.19);
     wall+=colour*(step(mod(along,14.),.63)*.25+step(mod(height,32.),1.)*.22)*accent;
     wall+=colour*step(cap,6.)*.16;
   }
   if(face.x==0.&&face.y==0.)wall=vec3(.09,.13,.2);
   float fog=1.-exp(-max(dist-1400.,0.)*.00014);
   frag=vec4(mix(wall,mist,fog),1.);
 }`);
 // A mip pyramid gives the brighter windows and highways a soft lens glow.
 const finish=program(triangle,`
 uniform sampler2D frame;
 in vec2 uv;
 out vec4 frag;
 void main(){
   vec3 c=texture(frame,uv).rgb;
   vec3 a=textureLod(frame,uv,2.).rgb;
   vec3 b=textureLod(frame,uv,4.).rgb;
   vec3 light=max(a-.25,vec3(0.))*.25+max(b-.19,vec3(0.))*.32;
   frag=vec4(c+light,1.);
 }`);
 const vertices=[];
 function tier(plan,base,top,id,roof=true){
   let u=0;
   for(let i=0;i<plan.length;i++){
     const [x,z]=plan[i],[X,Z]=plan[(i+1)%plan.length],len=Math.hypot(X-x,Z-z);
     function point(f,h){
       vertices.push(f?X:x,h,f?Z:z,u+f*len,h,top-h,(Z-z)/len,(x-X)/len,id)
     }
     point(0,base);point(1,base);point(1,top);point(1,top);point(0,top);point(0,base);
     if(roof&&i>0&&i+1<plan.length-1){
       for(const v of [plan[0],plan[i],plan[i+1]])vertices.push(v[0],top,v[1],0,top,0,0,0,id);
     }
     u+=len;
   }
 }
 const ring=(x,z,r,n,a=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(a+i*TAU/n),z+r*Math.sin(a+i*TAU/n)]);
 // Spiral setbacks on the three wings of the Burj.
 for(let k=0;k<3;k++){
   const a=k*TAU/3,c=Math.cos(a),s=Math.sin(a);
   let bottom=0;
   for(let j=0;j<7;j++){
     const top=112+26*(3*j+k),r=17-j*1.26,end=79-10.6*j;
     const curve=Array.from({length:17},(_,i)=>[end+r*Math.sin(Math.PI*i/16),-r*Math.cos(Math.PI*i/16)]);
     const plan=[[0,-r*1.42],[end*.57,-r*1.26],[end*.6,-r],...curve,[end*.6,r],[end*.57,r*1.26],[0,r*1.42]];
     tier(plan.map(([x,z])=>[x*c-z*s,x*s+z*c]),bottom,top,2+k);bottom=top;
   }
 }
 let bottom=0;
 for(const [top,r] of [[418,25],[527,21],[601,16],[646,11],[680,8],[714,5],[752,3],[791,1.7],[828,.99]]){
   tier(ring(0,0,r,36),bottom,top,6);bottom=top
 }
 // Radial districts around the lake. Reserve clear sightlines inside the
 // camera path so the tower remains reachable at every bearing.
 for(let j=0;j<132;j++){
   const a=TAU*j/132,r=113+rand()*39;
   tier(ring(r*Math.sin(a),r*Math.cos(a),13+rand()*12,6,a),0,8+rand()*19,rand());
 }
 for(let r=645;r<8300;r+=r<2000?133:318){
   let count=Math.round(TAU*r/(r<2000?131:244));
   for(let j=0;j<count;j++){
     const a=(j+rand()*.5)*TAU/count;
     const radius=r+rand()*63;
     const x=radius*Math.sin(a),z=radius*Math.cos(a);
     const id=rand(),wide=r>2000?1.6:1,span=(29+rand()*28)*wide;
     let h=(19+rand()**4*344)*(.82+.42*Math.sin(a*6.));
     if(r<1470)h=Math.min(r<850?148:72,h*.62);
     const sides=rand()<.14?10:4,rot=a+.785;
     tier(ring(x,z,span,sides,rot),0,h,id);
     if(h>148){
       if(id<.3){
         for(let i=0;i<4;i++)tier(ring(x,z,span*(.86-.19*i),sides,rot),h+i*12,h+(i+1)*12,id);
         continue;
       }
       const top=h+8+31*rand();
       tier(ring(x,z,.71*span,sides,rot),h,top,id);
       if(id>.54)tier(ring(x,z,2.1,4),top,top+42,1.1)
     }
   }
 }
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 const count=vertices.length/9;vertices.length=0;
 for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,12*i)}
 const texture=gl.createTexture(),target=gl.createFramebuffer(),depth=gl.createRenderbuffer();
 gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let size='';
 function render(angle,W,H,cx,cy,focal,radius=1150,alt=380,pitch=0){
   if(gl.isContextLost())return;
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);
   if(size!==W+','+H){
     size=W+','+H;
     canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
     gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
     gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H);
     gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
   }
   const a=angle*TAU/360+.35,c=Math.cos(a),s=Math.sin(a),k=Math.cos(pitch),v=Math.sin(pitch);
   for(const p of [horizon,city]){
     gl.useProgram(p);
     const loc=name=>gl.getUniformLocation(p,name);
     gl.uniform3f(loc('eye'),s*radius,alt,c*radius);
     gl.uniform3f(loc('forward'),-s*k,-v,-c*k);gl.uniform3f(loc('right'),c,0,-s);
     gl.uniform3f(loc('up'),-s*v,k,-c*v);
     gl.uniform2f(loc('screen'),W,H);gl.uniform2f(loc('center'),cx,H-cy);gl.uniform1f(loc('focal'),focal);
     if(p===horizon)gl.drawArrays(gl.TRIANGLES,0,3);
     else{
       gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
       gl.drawArrays(gl.TRIANGLES,0,count);gl.disable(gl.DEPTH_TEST)
     }
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.generateMipmap(gl.TEXTURE_2D);
   gl.useProgram(finish);gl.drawArrays(gl.TRIANGLES,0,3)
 }
 return {render};
}
