// A private, browser-generated keepsake. No account, analytics or storage for names.
(function(){
"use strict";
const school="American International School of Guangzhou", course="AI Capacity × Judgement";
const stamp=()=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Shanghai"});
function details(grade,records){
 if(grade==="educator"){
  if(records.length!==8||!records.every(r=>r?.completed===true))return null;
  const dates=records.map(r=>r.completedAt).filter(t=>Number.isSafeInteger(t)&&t>0&&t<=Date.now());
  return {grade,count:8,date:(dates.length?"Completed on ":"Issued on ")+stamp().format(dates.length?Math.max(...dates):Date.now())};
 }
 if(!Number.isInteger(grade)||grade<4||grade>12||records.length!==(grade<6?4:6)||!records.every(r=>r?.completed===true))return null;
 const dates=records.map(r=>r.completedAt).filter(t=>Number.isSafeInteger(t)&&t>0&&t<=Date.now());
 // Before this release, opening a finished lesson overwrote lastOpenedAt.
 // It would be misleading to substitute that as the original completion date.
 return {grade,count:records.length,date:(dates.length?"Completed on ":"Issued on ")+stamp().format(dates.length?Math.max(...dates):Date.now())};
}
function panel(grade,records){
 const info=details(grade,records);
 if(!info)return "";
 return '<section class="cj-award" aria-labelledby="cj-award-title"><img src="./assets/brand/aisg-logo.png" alt="'+school+'"><div><h2 id="cj-award-title">Your '+(grade==="educator"?"educator":"Grade "+grade)+' certificate is ready</h2><p>'+course+' · '+info.date+'</p></div><button type="button" '+(grade==="educator"?"data-edu-certificate":"data-certificate")+'>Get certificate</button></section>';
}
function draw(ctx,info,name,logo){
 const navy="#102e51",red="#b52233",grey="#476078";
 function block(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function line(text,y,size,col,weight="500",family="Arial, sans-serif",width=1010){
  ctx.textAlign="center";ctx.fillStyle=col;
  do{ctx.font=weight+" "+size+"px "+family;size--}while(ctx.measureText(text).width>width&&size>19);
  ctx.fillText(text,594,y,width);
 }
 ctx.save();ctx.scale(2,2);
 block(0,0,1188,840,"white");
 block(0,0,1188,14,navy);block(0,0,294,14,red);
 block(0,826,1188,14,navy);block(894,826,294,14,red);
 ctx.strokeStyle="#bdcbd8";ctx.lineWidth=1.4;ctx.strokeRect(35,44,1118,752);
 ctx.drawImage(logo,459,74,270,270*logo.height/logo.width);
 line("CERTIFICATE  OF  COMPLETION",258,26,red,"bold");
 line("This certifies that",327,25,grey);
 line(name,417,68,navy,"bold",'Georgia, "Noto Serif CJK SC", serif');
 block(231,449,726,1.4,"#bdcbd8");
 line("has completed all "+info.count+" modules of the "+(info.grade==="educator"?"educator":"Grade "+info.grade)+" course",506,26,grey);
 line(course,579,49,navy,"bold");
 line(info.date,643,24,navy);
 block(568,693,52,4,red);
 line(school,750,23,navy,"bold");
 ctx.restore();
}
// A4 landscape. Use the device's fonts for multilingual names without a font service.
// Include a tagged figure with a Unicode equivalent for assistive technology.
function pdf(canvas,description){
 const data=Uint8Array.from(atob(canvas.toDataURL("image/jpeg",.97).split(",")[1]),c=>c.charCodeAt(0));
 const encoder=new TextEncoder(),parts=[],offsets=[0];let length=0;
 const add=value=>{const bytes=typeof value==="string"?encoder.encode(value):value;parts.push(bytes);length+=bytes.length};
 function object(id,body){offsets[id]=length;add(id+" 0 obj\n");body.forEach(add);add("\nendobj\n")}
 let alt="FEFF";
 for(let i=0;i<description.length;i++)alt+=description.charCodeAt(i).toString(16).padStart(4,"0");
 add("%PDF-1.7\n%âãÏÓ\n");
 object(1,["<< /Type /Catalog /Pages 2 0 R /Lang (en-GB) /MarkInfo << /Marked true >> /StructTreeRoot 6 0 R >>"]);
 object(2,["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
 object(3,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Photo 4 0 R >> >> /Contents 5 0 R /StructParents 0 >>"]);
 object(4,["<< /Type /XObject /Subtype /Image /Width "+canvas.width+" /Height "+canvas.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+data.length+" >>\nstream\n",data,"\nendstream"]);
 const stream="/Figure << /MCID 0 >> BDC\nq 842 0 0 595 0 0 cm /Photo Do Q\nEMC\n";
 object(5,["<< /Length "+stream.length+" >>\nstream\n",stream,"endstream"]);
 object(6,["<< /Type /StructTreeRoot /K [7 0 R] /ParentTree << /Nums [0 [7 0 R]] >> >>"]);
 object(7,["<< /Type /StructElem /S /Figure /P 6 0 R /Pg 3 0 R /K 0 /Alt <"+alt+"> >>"]);
 const start=length;
 add("xref\n0 8\n0000000000 65535 f \n");
 offsets.slice(1).forEach(pos=>add(String(pos).padStart(10,"0")+" 00000 n \n"));
 add("trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n");
 return new Blob(parts,{type:"application/pdf"});
}
function open(grade,records){
 const info=details(grade,records);
 if(!info||document.querySelector("dialog.cj-dialog"))return;
 const dialog=document.createElement("dialog");
 dialog.className="cj-dialog";dialog.setAttribute("aria-labelledby","cj-title");
 dialog.innerHTML='<form><h2 id="cj-title">'+(grade==="educator"?"Educator":"Grade "+grade)+' certificate</h2><label for="cj-name">Your name as you want it to appear</label><input id="cj-name" dir="auto" maxlength="100" required autocomplete="off" spellcheck="false" aria-describedby="cj-help"><p id="cj-help">Your name stays on this device. Check the spelling before saving your PDF.</p><canvas width="2376" height="1680" role="img" hidden></canvas><p role="status">Loading certificate…</p><div><button type="button">Close</button><button type="submit" disabled>Download PDF</button></div></form>';
 document.body.append(dialog);
 const input=dialog.querySelector("input"),canvas=dialog.querySelector("canvas"),status=dialog.querySelector('[role="status"]'),download=dialog.querySelector('[type="submit"]');
 const logo=new Image();let ready=false;
 function preview(){
  const name=input.value.trim().replace(/\s+/gu," ");
  download.disabled=!ready||!name;
  if(!ready)return;
  const desc=school+". Certificate of completion. "+(name||"Your name")+". "+course+", "+(grade==="educator"?"Educator Course":"Grade "+grade)+", all "+info.count+" modules. "+info.date+".";
  canvas.setAttribute("aria-label",desc);
  draw(canvas.getContext("2d"),info,name||"Your name",logo);
  canvas.hidden=false;status.textContent="";
 }
 logo.onload=()=>{ready=true;preview()};
 logo.onerror=()=>{status.textContent="The school logo could not load. Check your connection and reopen the certificate."};
 input.oninput=preview;
 dialog.querySelector('[type="button"]').onclick=()=>dialog.close();
 dialog.onclose=()=>{logo.onload=logo.onerror=null;input.value="";canvas.width=0;dialog.remove()};
 dialog.querySelector("form").onsubmit=e=>{
  e.preventDefault();preview();
  if(download.disabled)return;
  try{
   const link=document.createElement("a");
   link.href=URL.createObjectURL(pdf(canvas,canvas.getAttribute("aria-label")));
   link.download="AISG-AI-Capacity-Judgement-"+(grade==="educator"?"Educator":"Grade-"+grade)+".pdf";
   dialog.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   status.textContent="Check your downloads for the PDF. Keep your copy private.";
  }catch(_){status.textContent="The PDF could not be saved. Allow downloads for this page and try again here."}
 };
 dialog.showModal();input.focus();logo.src="./assets/brand/aisg-logo.png";
}
window.GradeCertificate={panel,open,details};
})();
