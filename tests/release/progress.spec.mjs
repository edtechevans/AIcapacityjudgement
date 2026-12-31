import {test,expect} from "@playwright/test";
import {readFile} from "node:fs/promises";

for(const grade of [5,6])test("two teacher links keep both checkpoints, Grade "+grade,async({context,page})=>{
 const early=grade===5, key=early?"aicj-elementary-v1-grade-5":"aicj-studio-v2";
 const url=code=>early?"/elementary.html?grade=5&module="+code:"/#/student/6/"+code;
 const next=early?"[data-next]":'[data-action="concept-next"]';
 await page.goto(url("A1"));
 const other=await context.newPage();
 await other.goto(url("B2"));
 await other.locator(next).click();
 await page.locator(next).click();
 await other.reload();
 await page.reload();
 for(const p of [page,other]){
  if(early)await expect(p.locator("[data-lab]")).toHaveCount(3);
  else await expect(p.locator(".lesson-subprogress")).toContainText("Idea 2 of 3");
 }
 const data=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 for(const code of ["A1","B2"])expect(early?data[code].phase:data.records["6-"+code].topicIndex).toBe(early?-2:1);
});
test("a refreshed teaching guide keeps its filters and a Grade 5 preview finds its way back",async({page})=>{
 await page.goto("/elementary.html?guide=1&grade=5");
 await expect(page.locator('[data-teacher-grade="5"]')).toHaveAttribute("aria-pressed","true");
 await page.locator('[data-teacher-track="B"]').click();
 await page.locator('[data-teacher-id="5-B2"]').click();
 await page.reload();
 await expect(page.locator(".tg-detail-head")).toContainText("5-B2");
 await page.locator(".tg-student-link").click();
 await page.locator("[data-home]").first().click();
 await page.reload();
 await page.getByRole("link",{name:"Exit preview"}).click();
 await expect(page.locator(".tg-detail-head")).toContainText("5-B2");
 await page.locator('[data-action="teacher-back"]').click();
 await page.reload();
 await expect(page.locator(".tg-module")).toHaveCount(2);
 expect(await page.evaluate(()=>Object.keys(localStorage))).toEqual([]);
});
test("a curriculum reload keeps the year and strand",async({page})=>{
 await page.goto("/#/curriculum");
 await page.locator('[data-action="curriculum-grade"][data-cur-grade="6"]').click();
 await page.locator('[data-cur-strand="B2"]').click();
 await page.reload();
 await expect(page.locator('[data-action="curriculum-open-grade"]')).toContainText("View Grade 6 modules");
 await expect(page.locator('[data-cur-strand="B2"]')).toHaveAttribute("aria-pressed","true");
});
test("backup, reject malformed file, cancel and restore without touching another grade",async({page})=>{
 const key="aicj-studio-v2";
 await page.goto("/#/welcome");
 await page.evaluate(key=>localStorage.setItem(key,JSON.stringify({grade:8,gradeChosen:true,name:"Private Alias",records:{"8-A2":{topicIndex:2,maxTopic:2},"9-B2":{topicIndex:1}},legacyDone:{"8-B3":true}})),key);
 await page.reload();
 await page.goto("/#/profile");
 const result=page.waitForEvent("download");
 await page.locator('[data-action="export-progress"]').click();
 const file=await result,bytes=await readFile(await file.path());
 expect(bytes.toString()).not.toMatch(/Private Alias|9-B2/);
 const upload=buffer=>page.locator("#import-progress").setInputFiles({name:"backup.json",mimeType:"application/json",buffer});
 const records=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 const before=await records();
 await upload(Buffer.from(JSON.stringify({...JSON.parse(bytes.toString()),records:[]})));
 await expect(page.locator(".profile-feedback")).toContainText("unchanged");
 expect(await records()).toEqual(before);
 await page.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key));delete s.records["8-A2"];s.legacyDone={};localStorage.setItem(key,JSON.stringify(s))},key);
 await page.reload();
 page.once("dialog",d=>d.dismiss());
 await upload(bytes);
 expect((await records()).records["8-A2"]).toBeUndefined();
 await page.reload();
 page.once("dialog",d=>d.accept());
 await upload(bytes);
 await expect(page.locator(".profile-feedback")).toContainText("imported");
 const imported=await records();
 expect(imported.records["8-A2"].topicIndex).toBe(2);
 expect(imported.legacyDone["8-B3"]).toBe(true);
 expect(imported.records["9-B2"].topicIndex).toBe(1);
});
test("educator practice warns when storage is blocked",async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error("Storage unavailable")}});
 await page.goto("/#/educators");
 await page.locator('[data-educator-open="c1"]').click();
 await expect(page.locator(".educator-page [role=alert]")).toContainText("cannot save");
});

const action=(p,a)=>p.locator('[data-action="'+a+'"]');
test("changing grades, optional check-in, review, changing an alias and clearing a shared device",async({page,context})=>{
 await page.goto("/#/welcome");
 await page.locator('[data-pick="8"]').click();
 await expect(page.locator(".course-intro")).toBeVisible();
 await page.goto("/#/stages");
 await page.locator('[data-action="open-stage"][data-stage-grade="7"]').click();
 await expect(page).toHaveURL(/#\/grade\/7$/);
 await page.goto("/#/grade/7/check-in");
 const first=page.locator('[name="diagnostic-choice"][value="0"]');
 await expect(action(page,"diag-next")).toBeDisabled();
 await first.check();
 await action(page,"diag-next").click();
 await action(page,"diag-prev").click();
 await expect(first).toBeChecked();
 for(let i=0;i<6;i++){
  await page.locator('[name="diagnostic-choice"][value="'+i%3+'"]').check();
  await action(page,"diag-next").click();
 }
 await expect(page).toHaveURL(/#\/grade\/7\/snapshot$/);
 await action(page,"retake").click();
 await expect(action(page,"diag-next")).toBeDisabled();
 await page.goto("/#/profile");
 await page.locator("#profile-name").fill("Learner 七");
 await action(page,"saveprofile").click();
 await page.reload();
 await expect(page.locator("#profile-name")).toHaveValue("Learner 七");
 const second=await context.newPage();
 await second.goto("/#/student/7/A2");
 await expect(second.locator(".module-id")).toHaveText("7-A2");
 await action(page,"logout").click();
 await expect(page.locator("#clear-warning")).toBeFocused();
 await action(page,"cancel-clear").click();
 await expect(action(page,"logout")).toBeFocused();
 await action(page,"logout").click();
 await action(page,"confirm-clear").click();
 for(const p of [page,second]){
  await expect(p.locator("#main-title")).toContainText("Choose your grade");
  expect(await p.evaluate(()=>localStorage.getItem("aicj-studio-v2"))).toBeNull();
 }
});
test("both curriculum shortcuts focus the explorer and the read-aloud controls start and stop a local voice",async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(window,"speechSynthesis",{value:{
   getVoices:()=>[{localService:true,lang:"en-GB"}],
   speak:s=>window.spoken=s.text,
   cancel:()=>window.spoken=null
  }});
  window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};
 });
 await page.goto("/#/curriculum");
 for(const shortcut of await action(page,"curriculum-jump").all()){
  await shortcut.click();
  await expect(page.locator("#curriculum-explorer-heading")).toBeFocused();
 }
 await page.goto("/#/student/8/A2");
 await action(page,"listen").click();
 await expect(action(page,"stop-listen")).toBeVisible();
 expect(await page.evaluate(()=>window.spoken)).toBeTruthy();
 await action(page,"stop-listen").click();
 expect(await page.evaluate(()=>window.spoken)).toBeNull();
 await expect(action(page,"stop-listen")).toBeHidden();
});
