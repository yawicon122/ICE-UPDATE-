// Orbit a stationary tower. The city is a panoramic environment texture,
// with a separate depth-tested podium and three wings modelled in metres.
function nightCity(canvas,panorama){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});
 if(!gl)return null;
 const TAU=2*Math.PI;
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
 uniform sampler2D skyline;
 // A narrow overlap feathers the join at the back of the environment.
 vec3 environment(float a,float y){
   float u=fract(a/6.2831853+.296);
   vec2 uv=vec2(.048+u*.952,clamp(y,0.,.999));
   vec3 rgb=textureLod(skyline,uv,0.).rgb;
   if(u>.95)rgb=mix(rgb,textureLod(skyline,uv-vec2(.952,0.),0.).rgb,smoothstep(.95,1.,u));
   return rgb;
 }
 `;
 const horizon=program(triangle,view+common+`
 void main(){
   vec2 p=(gl_FragCoord.xy-center)/focal;
   vec3 ray=normalize(forward+right*p.x+up*p.y);
   // Intersect the view ray with the distant skyline. Close features
   // move faster than the horizon as the eye travels around the tower.
   float slope=-ray.y/length(ray.xz);
   float radius=mix(7800.,2150.,smoothstep(.04,.47,slope));
   vec2 d=normalize(ray.xz);
   float b=dot(eye.xz,d);
   vec2 hit=eye.xz+d*(sqrt(b*b+radius*radius-dot(eye.xz,eye.xz))-b);
   float a=atan(-hit.x,-hit.y);
   float y=.344+slope*1.43;
   vec3 col=environment(a,y);
   float altitude=clamp(-y,0.,1.);
   vec3 sky=mix(vec3(.006,.018,.063),vec3(.039,.114,.267),exp(-altitude*5.));
   sky+=.027*(noise(ray.xz*18.)-.5);
   col=mix(sky,col,smoothstep(-.07,.20,y));
   // A soft blue hour, with the sun below the horizon.
   col*=mix(vec3(.53,.65,.81),vec3(.96,.96,1.),smoothstep(.06,.53,y));
   col=mix(col,vec3(.013,.055,.092),smoothstep(.919,1.09,y));
   frag=vec4(col,1.);
 }`);
 const city=program(view+`
 layout(location=0)in vec3 position;
 layout(location=1)in vec3 info;
 layout(location=2)in vec3 surface;
 out vec3 tex;
 flat out vec3 face;
 out vec3 worldPos;
 void main(){
   vec3 delta=position-eye;
   float z=dot(delta,forward);
   vec2 plane=vec2(dot(delta,right),dot(delta,up));
   gl_Position=vec4(2.*(center*z+focal*plane)/screen-z,z*1.0005-8.,z);
   worldPos=position;tex=info;face=surface;
 }`,view+common+`
 in vec3 tex;
 flat in vec3 face;
 in vec3 worldPos;
 void main(){
   float id=face.z;
   float along=tex.x, height=tex.y,cap=tex.z;
   vec3 viewDir=normalize(eye-worldPos);
   if(face.xy==vec2(0.)){
     float trim=hash(floor(worldPos.xz/2.5));
     frag=vec4(mix(vec3(.07,.09,.115),vec3(.36,.30,.245),trim),1.);
     return;
   }
   vec2 n=normalize(face.xy);
   vec2 r=reflect(-normalize(viewDir.xz),n);
   float azimuth=atan(r.x,r.y);
   float fresnel=pow(1.-abs(dot(n,viewDir.xz)),4.);
   float bay=along/2.05;
   float floorNo=height/3.98;
   vec2 pane=floor(vec2(bay,floorNo));
   float group=hash(floor(pane/vec2(4.,1.))+id*175.);
   float lamp=hash(pane+id*52.);
   float bar=1.-smoothstep(.05,.23,abs(fract(bay)-.5));
   float ledge=1.-smoothstep(.08,.28,abs(fract(floorNo)-.5));
   float level=hash(vec2(pane.y,id));
   vec3 reflection=environment(azimuth,.22+.54*exp(-height*.006)+lamp*.015);
   vec3 metal=vec3(.024,.049,.089)+reflection*vec3(.36,.42,.51);
   float softbox=pow(max(0.,dot(r,vec2(-.785,-.619))),16.);
   metal+=vec3(.25,.35,.49)*(.67*softbox+.51*fresnel);
   vec3 wall=metal*(.55+.41*ledge+.27*bar+.23*level);
   vec3 warm=mix(vec3(1.,.65,.30),vec3(.65,.83,1.),step(.61,level));
   wall+=warm*(1.-bar*.61)*(1.-ledge*.84)*smoothstep(.63,.96,group)*(.20+.77*lamp);
   // Mechanical floors and recessed restaurant terraces.
   float line=exp(-cap*.49);
   float service=min(abs(height-452.),abs(height-555.));
   wall+=vec3(.95,.8,.62)*(.89*line+.82*exp(-service*.5));
   wall+=vec3(.05,.15,.31)*exp(-cap*.1);
   if(height>601.)wall+=vec3(.13,.15,.175)*(.43+softbox);
   if(height>687.)wall+=vec3(.19,.21,.24);
   if(id<1.5){
     float band=exp(-cap*.48);
     wall=wall*.72+vec3(.88,.54,.21)*(.28+band+.42*ledge*lamp);
   }
   frag=vec4(wall,1.);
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
     const top=81+26*(3*j+k),r=15-j*1.16,end=70-9.2*j;
     const curve=Array.from({length:17},(_,i)=>[end+r*Math.sin(Math.PI*i/16),-r*Math.cos(Math.PI*i/16)]);
     const plan=[[0,-r*1.42],[end*.57,-r*1.26],[end*.6,-r],...curve,[end*.6,r],[end*.57,r*1.26],[0,r*1.42]];
     tier(plan.map(([x,z])=>[x*c-z*s,x*s+z*c]),bottom,top,2+k);bottom=top;
   }
 }
 let bottom=0;
 for(const [top,r] of [[418,25],[527,21],[601,16],[646,11],[680,8],[714,5],[752,3],[791,1.7],[828,.99]]){
   tier(ring(0,0,r,36),bottom,top,6);bottom=top
 }
 // Layered, curved podium at the foot of the tower, aligned with each wing.
 for(let k=0;k<3;k++){
   const t=k*TAU/3;
   for(let i=0;i<4;i++){
     const r=52-i*4;
     tier(ring(Math.sin(t)*r,Math.cos(t)*r,84-i*9,42),i*5,5+i*5,1);
   }
 }
 // Clamp the poles and use the panoramic colour both for reflected sky
 // in the glass and for the background. Reuse it on all camera moves.
 const skyTex=gl.createTexture();
 gl.activeTexture(gl.TEXTURE1);
 gl.bindTexture(gl.TEXTURE_2D,skyTex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,panorama);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const shader of [city,horizon]){
   gl.useProgram(shader);gl.uniform1i(gl.getUniformLocation(shader,'skyline'),1)
 }
 gl.activeTexture(gl.TEXTURE0);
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
   const a=angle*TAU/360+.026,c=Math.cos(a),s=Math.sin(a),k=Math.cos(pitch),v=Math.sin(pitch);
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
