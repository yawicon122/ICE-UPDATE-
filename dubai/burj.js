// For phones with WebGL disabled, match the same tower and camera using
// 48 pre-rendered views. Only fetch this sheet if the GPU cannot draw it.
function orbitFallback(panorama,ready){
 const sheet=new Image();
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 // Feather the wrap once so crossing north never cuts between skylines.
 const sky=document.createElement('canvas'),brush=sky.getContext('2d');
 sky.width=panorama.naturalWidth;sky.height=panorama.naturalHeight;
 brush.drawImage(panorama,0,0);
 const seam=brush.createLinearGradient(0,0,sky.width*.048,0);
 seam.addColorStop(0,'transparent');seam.addColorStop(1,'black');
 brush.globalCompositeOperation='destination-in';brush.fillStyle=seam;
 brush.fillRect(0,0,sky.width,sky.height);
 sheet.onload=()=>ready({canvas,render});
 sheet.src='tower-angles.webp';
 function render(angle,W,H,cx,cy,focal){
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   const height=focal/1.43,top=cy-height*.344;
   ctx.fillStyle='#030a20';ctx.fillRect(0,0,W,H);
   const repeat=focal*Math.PI*2,left=cx-((angle/360+.3)%1)*repeat;
   for(let x=left-repeat;x<W+repeat*.051;x+=repeat){
     const span=repeat/.952;
     ctx.drawImage(sky,x-span*.048,top,span,height);
   }
   const haze=ctx.createLinearGradient(0,top,0,top+height);
   haze.addColorStop(0,'#030a20');haze.addColorStop(.32,'#0615344a');
   haze.addColorStop(.73,'#06153422');haze.addColorStop(1,'#030a20');
   ctx.fillStyle=haze;ctx.fillRect(0,0,W,H);
   const i=Math.round(angle/7.5)%48,s=focal/862.5;
   ctx.drawImage(sheet,i%12*256,Math.floor(i/12)*720,256,720,cx-128*s,cy-348*s,256*s,720*s)
 }
}
