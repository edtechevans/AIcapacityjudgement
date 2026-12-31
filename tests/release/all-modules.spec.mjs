// Exercise the real UI from the curriculum to the guide and shared student link.
// Answers come from the course fixtures. No progress is injected into these tests.
import {test,expect} from "@playwright/test";
import {MODULES} from "../../content/elementary.js";

const click=(page,action)=>page.locator('[data-action="'+action+'"]').click();
const radio=(page,group,val)=>page.locator('input[name="'+group+'"][value="'+val+'"]').check();
const sizes=[{width:320,height:640},{width:1440,height:900},{width:768,height:1024},{width:375,height:812}];

async function checkPage(page,label){
 const issues=await page.evaluate(()=>{
  const problems=[],root=document.documentElement;
  if(root.scrollWidth>root.clientWidth+2)problems.push("overflow "+root.scrollWidth+" / "+root.clientWidth);
  const ids=new Set();
  for(const el of document.querySelectorAll("[id]")){
   if(ids.has(el.id))problems.push("duplicate ID "+el.id);
   ids.add(el.id);
  }
  for(const el of document.querySelectorAll("[aria-labelledby],[aria-describedby]")){
   for(const attr of ["aria-labelledby","aria-describedby"]){
    for(const id of (el.getAttribute(attr)||"").split(/\s+/))if(id&&!ids.has(id))problems.push("missing label "+id);
   }
  }
  if(/\b(undefined|NaN)\b|\[object Object\]/.test(document.body.innerText))problems.push("broken text");
  // Hidden disclosures may have a layout box but no innerText. Check their
  // underlying labels too, and use accessible names for exposed controls below.
  for(const el of document.querySelectorAll("button,a,summary")){
   if(!el.getAttribute("aria-label")&&!el.getAttribute("aria-labelledby")&&!el.textContent.trim()&&!el.querySelector("img[alt]"))problems.push("missing label "+el.outerHTML.slice(0,150));
  }
  return problems;
 });
 const unnamed=page.getByRole("button",{name:/^$/}).or(page.getByRole("link",{name:/^$/}));
 issues.push(...await unnamed.evaluateAll(els=>els.map(el=>el.outerHTML.slice(0,150))));
 expect.soft(issues,label).toEqual([]);
}

async function early(page,grade,code){
 const m=MODULES.find(m=>m.grade===grade&&m.code===code);
 const next=()=>page.locator("[data-next]").click();
 await next();
 await expect(page.locator("[data-next]")).toBeDisabled();
 for(let i=0;i<m.lab.items.length;i++)await page.locator('[data-lab="'+i+'"]').click();
 await page.reload();
 await expect(page.locator(".explore-count")).toContainText("3 / 3");
 await next();
 await checkPage(page,"partner activity");
 await next();
 for(const [i,q] of m.questions.entries()){
  const choose=async val=>{
   await page.locator('[data-choice="'+val+'"]').click();
   await page.locator("[data-check]").click();
  };
  for(let n=1;n<q[1].length;n++){
   await choose((q[2]+n)%q[1].length);
   await expect(page.locator(".retry")).toBeVisible();
   await expect(page.locator("[data-next]")).toHaveCount(0);
  }
  await checkPage(page,"hint "+i);
  await choose(q[2]);
  await expect(page.locator(".feedback.correct")).toBeVisible();
  await next();
 }
}
async function task(page,data,apply){
 if(data.kind==="sort"){
  for(const [i,item] of data.items.entries())
   await page.locator('[data-'+(apply?'apply-':'')+'sort="'+i+'"]').selectOption(String(item[1]));
 }else if(data.kind==="multi"){
  for(const [i,opt] of data.options.entries())if(opt[1])await page.locator('[data-apply-multi="'+i+'"]').check();
 }else if(data.kind==="sequence"){
  for(const [i,step] of data.steps.entries()){
   let pos=(await page.locator(".sequence-text").allTextContents()).indexOf(step);
   expect(pos).toBeGreaterThanOrEqual(i);
   while(pos>i){
    await page.locator('[data-action="'+(apply?'apply-':'')+'move"][data-index="'+pos+'"][data-dir="-1"]').click();
    pos--;
   }
  }
 }else await radio(page,apply?"apply-choice":"activity-choice",apply?data.options.findIndex(x=>x[1]):data.correct);
 await click(page,apply?"check-application":"check");
 await expect(page.locator(apply?"#application-feedback":"#activity-feedback")).toContainText(/passed/i);
}
async function cases(page,round,part){
 for(const [pos,slot] of round.flow.entries()){
  const n=part*9+pos;
  const button=page.locator('[data-step="'+n+'"][data-action="case-check"]');
  await expect(button).toBeVisible();
  if(pos===0){
   await button.click();
   await expect(page.locator("#case-retry")).toBeVisible();
  }
  const i=slot<4?round.claims[slot]:round.edits[slot-4];
  const answers=slot<4?[part?round.edits.indexOf(i):i,round.notes[i].verdict]:
   slot<8?[round.notes[i].pick,round.reasons[i].indexOf(i)]:
    [3,1,round.claims.findIndex(j=>round.notes[j].verdict===2)];
  for(const [j,value] of answers.entries())await radio(page,"case-"+"abc"[j],value);
  await checkPage(page,"case "+n);
  await button.click();
  if(pos===4)await page.reload();
 }
}
async function secondary(page,id){
 const d=await page.evaluate(id=>({
  learn:KNOWLEDGE[id].check,replies:KNOWLEDGE[id].replies,practice:ACTIVITIES[id],apply:V21_APPLY[id],
  story:STUDENT_PROJECTS[id],transfer:V21_TRANSFER[id],synthesis:V21_SYNTHESIS[id]
 }),id);
 await click(page,"concept-next");
 await checkPage(page,"second idea");
 await click(page,"concept-next");
 for(let j=1;j<=d.learn[1].length;j++){
  const selection=(d.learn[2]+j)%d.learn[1].length;
  await radio(page,"knowledge-choice",selection);
  await click(page,"knowledge-check");
  await expect(page.locator("#knowledge-feedback")).toContainText(d.replies[selection]);
  if(selection!==d.learn[2])await expect(page.locator('[data-action="next"]')).toHaveCount(0);
  await checkPage(page,"knowledge feedback "+selection);
 }
 await click(page,"next");
 await click(page,"model-reveal");
 await checkPage(page,"model");
 await click(page,"next");
 const modes=await page.locator('[data-action="lab-mode"]').count();
 for(let i=0;i<modes;i++){
  await page.locator('[data-action="lab-mode"]').nth(i).click();
  await expect(page.locator("#lab-result")).toBeVisible();
  await checkPage(page,"investigation "+i);
 }
 await task(page,d.practice,false);
 await click(page,"next");
 await cases(page,d.story.rounds[0],0);
 await checkPage(page,"application");
 await task(page,d.apply,true);
 await click(page,"go-transfer");
 await cases(page,d.story.rounds[1],1);
 const answers=d.story.decision.items.map(i=>i.answer);
 await radio(page,"decision-0",(answers[0]+1)%3);
 await radio(page,"decision-1",answers[1]);
 await click(page,"check-decision");
 await page.reload();
 await expect(page.locator('[name="decision-2"]')).toHaveCount(3);
 for(const [i,n] of answers.entries())await radio(page,"decision-"+i,n);
 await click(page,"check-decision");
 for(const [key,question] of [["transfer",d.transfer],["synthesis",d.synthesis]]){
  if(!question)continue;
  await checkPage(page,key);
  await radio(page,key+"-choice",question.options.findIndex(o=>!o[1]));
  await click(page,"check-"+key);
  await expect(page.locator('[data-action="complete-module"]')).toHaveCount(0);
  await radio(page,key+"-choice",question.options.findIndex(o=>o[1]));
  await click(page,"check-"+key);
 }
}
test.describe.configure({mode:"parallel",timeout:100000});
for(let grade=4;grade<=12;grade++){
 const codes=grade<6?["A1","A2","B1","B2"]:["A1","A2","A3","B1","B2","B3"];
 for(const [index,code] of codes.entries()){
  const id=grade+"-"+code;
  test("from the teaching guide to a single completed assignment "+id,async({page})=>{
   const errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())});
   page.on("request",r=>{if(!r.url().startsWith("http://127.0.0.1:4173/")&&!/^(blob|data):/.test(r.url()))errors.push(r.url())});
   await page.setViewportSize(sizes[(index+grade)%sizes.length]);
   await page.goto("/#/curriculum");
   await page.locator('[data-cur-grade="'+grade+'"]').click();
   const moduleCard=page.locator(".catalogue-module").filter({hasText:id+" ·"});
   await expect(moduleCard).toHaveCount(1);
   await moduleCard.locator('a[href*="teacher-guides"]').click();
   await expect(page.locator(".tg-detail-head")).toContainText(id);
   await checkPage(page,id+" guide");
   const picker=page.locator("#student-preview-trigger");
   await picker.focus();
   await page.keyboard.press("Enter");
   await expect(page.locator("#student-preview-options")).toBeVisible();
   await checkPage(page,"grade picker");
   await page.keyboard.press("Escape");
   await expect(page.locator("#student-preview-options")).toBeHidden();
   await expect(picker).toBeFocused();
   const menu=page.locator(".mobile-menu summary");
   if(await menu.isVisible()){
    await menu.click();
    await checkPage(page,"navigation");
    await menu.click();
   }
   const link=page.locator('[data-action="copy-student"]');
   const path=await link.getAttribute("data-link");
   expect(path).toBe(grade<6?"./elementary.html?grade="+grade+"&module="+code:"./#/student/"+grade+"/"+code);
   const studentURL=new URL(path,page.url()).href;
   await page.locator(".tg-student-link").click();
   await expect(page.locator(".module-id")).toHaveText(id);
   await page.locator(grade<6?"[data-next]":'[data-action="concept-next"]').click();
   await page.getByText(/Exit preview/).click();
   await expect(page.locator(".tg-detail-head")).toContainText(id);
   expect(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("aicj-")))).toEqual([]);
   await page.goto(studentURL);
   await expect(page.locator(".module-id")).toHaveText(id);
   await page.locator(".reading-tools summary").click();
   const size=page.locator(".reading-tools button").first();
   await size.click();
   await expect(size).toHaveAttribute("aria-pressed","true");
   await checkPage(page,"large text");
   await size.click();
   await page.locator(".reading-tools summary").click();
   if(grade<6)await early(page,grade,code);else await secondary(page,id);
   const finish=page.getByRole("button",{name:"Complete module",exact:true});
   await expect(finish).toBeVisible();
   await page.reload();
   await checkPage(page,"resume at confirmation");
   await finish.focus();
   await page.keyboard.press("Enter");
   await expect(page.locator("#finished-title")).toBeFocused();
   await expect(page.locator("#finished-title")).toContainText(id);
   await expect(page.locator("#finished-note")).toContainText("Wait for your teacher");
   await expect(page.locator(".student-next-button,.next-panel,[data-lesson]:visible,[data-open]:visible,[data-certificate]")).toHaveCount(0);
   await checkPage(page,"returned home");
   const catalogue=page.locator(".assigned-modules > summary");
   await catalogue.click();
   await expect(page.locator(".assigned-modules button:visible")).toHaveCount(grade<6?3:5);
   await checkPage(page,"modules opened explicitly");
   await catalogue.click();
   await page.reload();
   await expect(page.locator("#finished-title")).toContainText(id);
   await page.locator(grade<6?".completed summary":".student-completed summary").click();
   await checkPage(page,"completed modules opened explicitly");
   await page.locator(grade<6?'[data-open="'+code+'"]':'[data-lesson="'+id+'"]').click();
   await expect(page.locator(".module-id")).toHaveText(id);
   await expect(finish).toHaveCount(0);
   expect(errors).toEqual([]);
  });
 }
}
