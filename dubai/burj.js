'use strict';
// A Y-shaped plan with three rounded wings, receding in a spiral. Coordinates
// are in metres. The setbacks and facade are an artistic reconstruction.
function burjModel(canvas){
 const ctx=canvas.getContext('2d'),tau=2*Math.PI;
 const walls=[];
 function extrude(plan,lo,hi,wing){
   let u=0;
   for(let i=0;i<plan.length;i++){
     const [x,z]=plan[i],[X,Z]=plan[(i+1)%plan.length];
     const length=Math.hypot(x-X,z-Z);
     walls.push({x,z,X,Z,u,length,lo,hi,wing});
     u+=length;
   }
 }
 function arc(x,r,a,b,n){
   return Array.from({length:n+1},(_,i)=>[x+r*Math.cos(a+(b-a)*i/n),r*Math.sin(a+(b-a)*i/n)])
 }
 for(let k=0;k<3;k++){
   const a=tau*k/3,c=Math.cos(a),s=Math.sin(a);
   let base=0;
   for(let j=0;j<7;j++){
     const height=112+(j*3+k)*26;
     const end=79-10.6*j,r=17-j*1.26;
     // Each exposed shoulder has a projecting central bay and curved end.
     const plan=[[0,-r*1.42],[end*.57,-r*1.26],[end*.60,-r],...arc(end,r,-Math.PI/2,Math.PI/2,20),[end*.60,r],[end*.57,r*1.26],[0,r*1.42]];
     extrude(plan.map(([x,z])=>[x*c-z*s,x*s+z*c]),base,height,k);
     base=height;
   }
 }
 let bottom=0;
 for(const [height,radius] of [[418,25],[527,21],[601,16],[646,11],[680,8],[714,5],[752,3],[791,1.7],[828,.95]]){
   extrude(arc(0,radius,0,tau,48).slice(0,-1),bottom,height,3);
   bottom=height
 }
 // A fixed pattern of occupied rooms stays attached to the building.
 const rooms=new Float32Array(8192);
 let seed=17;
 for(let i=0;i<rooms.length;i++){
   seed=seed*16807%2147483647;rooms[i]=seed/2147483647;
 }
 let W,H,frame,depth,lastAngle;
 function resize(h){
   const height=Math.min(1500,Math.round(h*Math.min(2.5,Math.max(1.6,devicePixelRatio))));
   if(height===H)return;
   W=canvas.width=Math.ceil(height*.262);H=canvas.height=height;
   frame=ctx.createImageData(W,H);depth=new Float32Array(W*H);lastAngle=null;
 }
 // All walls are vertical, so a column shares one perspective depth. Test
 // against the nearest surface at every pixel, including overlapping wings.
 function render(deg){
   if(deg===lastAngle)return;
   lastAngle=deg;
   const a=.39-deg*tau/360,c=Math.cos(a),s=Math.sin(a);
   const pixels=frame.data;
   pixels.fill(0);depth.fill(-Infinity);
   const scale=H/870,eye=380;
   for(const wall of walls){
     const {x,z,X,Z,u,length,lo,hi,wing}=wall;
     const x0=x*c-z*s,z0=x*s+z*c,x1=X*c-Z*s,z1=X*s+Z*c;
     const nx=(z1-z0)/length,nz=(x0-x1)/length;
     const p0=1-z0/1850,p1=1-z1/1850;
     const left=W*.5+x1*scale/p1,right=W*.5+x0*scale/p0;
     if(left>=right)continue;
     const sky=Math.pow(Math.max(0,nz*.82-nx*.572),22);
     const rim=Math.pow(Math.abs(nx),7);
     const streak=Math.pow(Math.max(0,nz*.37+nx*.929),32);
     const reflection=sky*89+rim*88+streak*121;
     for(let i=Math.ceil(left-.5);i<right-.5;i++){
       const f=(i+.5-left)/(right-left),t=f*p1/(p0*(1-f)+p1*f);
       const z=z1+(z0-z1)*t,k=scale/(1-z/1850);
       const top=H*.52+(eye-hi)*k,end=H*.52+(eye-lo)*k;
       const along=u+length*(1-t),bay=Math.floor(along/3);
       const fin=along%3<.61?1:0;
       const spec=reflection+fin*30+(bay%4===0?9:0);
       const first=Math.max(0,Math.ceil(top-.5)),limit=Math.min(H,Math.ceil(end-.5));
       for(let j=first,p=j*W+i;j<limit;j++,p+=W){
         if(depth[p]>=z)continue;
         depth[p]=z;
         const m=eye+(H*.52-j-.5)/k;
         const floor=Math.floor(m/4.05),floorY=m-floor*4.05;
         const room=rooms[(floor*171+wing*1031+bay)&8191];
         const terrace=hi-m<1.25||Math.abs(m-452)<1.9||Math.abs(m-555)<1.5;
         const metal=floorY<.85||hi-m<5||hi>680;
         const shine=spec*(metal?.94:.65)+(metal?29:0)+(hi>680?42:0)+Math.max(0,1-j/H)*12;
         let r=6+shine*.74,g=17+shine,b=41+shine*1.37;
         if(terrace){
           r=158+wing*24;g=226;b=255-wing*28
         }else if(!metal&&!fin&&room>.68&&floorY<3.14){
           const light=(room-.68)*625;
           r+=light*(wing===1?1.29:.83);g+=light;b+=light*(wing===1?.54:1.18)
         }
         const q=p*4;
         pixels[q]=r;pixels[q+1]=g;pixels[q+2]=b;pixels[q+3]=255;
       }
     }
   }
   ctx.putImageData(frame,0,0);
   // Aviation light on the crown.
   const glow=ctx.createRadialGradient(W/2,H*.005,0,W/2,H*.005,H*.014);
   glow.addColorStop(0,'#fff');glow.addColorStop(.19,'#b4f7ff');glow.addColorStop(1,'#00aaff00');
   ctx.fillStyle=glow;ctx.fillRect(0,0,W,H*.023);
 }
 return {resize,render};
}
