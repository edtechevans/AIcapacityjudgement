import {test,expect} from "@playwright/test";

test("teacher can preview a Grade 6 student-only My Learning page without changing faculty progress",async({page})=>{
  await page.goto("/#/welcome");
  await page.locator('[data-action="pick-grade"][data-pick="9"]').click();
  await expect(page.locator(".course-intro")).toBeVisible();
  const before=await page.evaluate(()=>localStorage.getItem("aicj-studio-v2"));
  await page.locator("#student-preview-trigger").hover();
  await expect(page.locator("#student-preview-options")).toBeVisible();
  await expect(page.locator(".student-preview-option")).toHaveCount(9);
  await page.locator('[data-action="student-preview"][data-student-grade="6"]').click();
  await expect(page).toHaveURL(/#\/preview\/6$/);
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".student-work-card")).toHaveCount(6);
  await expect(page.locator(".topbar")).toHaveCount(0);
  await expect(page.locator(".mobile-menu")).toHaveCount(0);
  await expect(page.locator(".student-grade-pill")).toContainText("Grade 6");

  await expect(page.locator(".student-next-button")).toHaveCount(0);
  await page.locator('.student-work-card[data-lesson="6-A1"]').click();
  await expect(page.locator(".lesson-panel")).toContainText("What is AI, really?");
  await expect(page).toHaveURL(/#\/preview\/6\/A1$/);
  await page.locator('.lesson-layout [data-action="courses"]').first().click();
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".student-work-card")).toHaveCount(6);
  await page.locator('[data-action="student-exit"]').click();
  await expect(page).toHaveURL(/#\/grade\/9$/);
  await expect(page.locator(".course-intro")).toBeVisible();
  const after=await page.evaluate(()=>localStorage.getItem("aicj-studio-v2"));
  expect(after).toBe(before);
});

test("direct student link has a single learning destination without other site navigation",async({page})=>{
  await page.goto("/#/student");
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".student-work-card")).toHaveCount(6);
  await expect(page.locator(".topbar")).toHaveCount(0);
  await expect(page.locator('[data-action="student-exit"]')).toHaveCount(0);
  await page.locator('.student-work-card[data-lesson="6-A1"]').click();
  await expect(page.locator(".lesson-panel")).toBeVisible();
  await expect(page).toHaveURL(/#\/student\/6\/A1$/);
  await page.locator('.lesson-layout [data-action="courses"]').first().click();
  await expect(page.locator("#main-title")).toHaveText("My Learning");
});


test("completed Grade 6 modules remain marked complete and are not suggested again",async({page})=>{
 const finished=id=>({attempts:1,knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,completed:true,lastStage:4});
 await page.addInitScript(({key})=>{
   localStorage.setItem(key,JSON.stringify({grade:6,recommendedGrade:6,gradeChosen:true,name:"Learner",records:{"6-A1":{attempts:1,knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,completed:true,lastStage:4},"6-B1":{attempts:1,knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,completed:true,lastStage:4}}}));
 },{key:"aicj-studio-v2"});
 await page.goto("/#/student");
 await expect(page.locator(".student-view-count")).toContainText("2 / 6");
 await expect(page.locator(".student-work-grid").first().locator(".student-work-card")).toHaveCount(4);
 await expect(page.locator(".student-completed")).toContainText("Completed");
 await expect(page.locator(".student-completed .student-work-card")).toHaveCount(2);
 await expect(page.locator(".student-next-button")).toHaveCount(0);
 await page.locator(".student-completed summary").click();
 await expect(page.locator('.student-work-complete[data-lesson="6-A1"]')).toContainText("Review only");
});

test("when all Grade 6 modules are complete there is no repeated next lesson",async({page})=>{
 await page.addInitScript(()=>{
  const records={};for(const strand of ["A1","A2","A3","B1","B2","B3"])records["6-"+strand]={knowledgePassed:true,practicePassed:true,modelSeen:true,applied:true,completed:true,lastStage:4};
  localStorage.setItem("aicj-studio-v2",JSON.stringify({grade:6,recommendedGrade:6,gradeChosen:true,name:"Learner",records}));
 });
 await page.goto("/#/student");
 await expect(page.locator(".student-view-count")).toContainText("6 / 6");
 await expect(page.locator(".student-next-button")).toHaveCount(0);
 await expect(page.locator(".student-finished")).toContainText("You have completed all six modules.");
 await expect(page.locator(".student-completed .student-work-card")).toHaveCount(6);
});

test("teacher can choose Grade 12 via the floating menu without modifying saved progress",async({page})=>{
 await page.goto("/#/welcome");
 await page.locator('[data-action="pick-grade"][data-pick="8"]').click();
 const saved=await page.evaluate(()=>localStorage.getItem("aicj-studio-v2"));
 const picker=page.locator("#student-preview-trigger");
 await picker.click();
 await expect(page.locator("#student-preview-options")).toBeVisible();
 await page.locator('[data-student-grade="12"]').click();
 await expect(page).toHaveURL(/#\/preview\/12$/);
 await expect(page.locator(".student-grade-pill")).toContainText("Grade 12");
 await expect(page.locator(".student-work-card")).toHaveCount(6);
 await expect(page.locator('[data-lesson="12-A1"].student-work-card')).toBeVisible();
 await expect(page.locator(".topbar")).toHaveCount(0);
 await page.locator('[data-lesson="12-A1"].student-work-card').click();
 await expect(page.locator(".lesson-panel")).toBeVisible();
 await expect(page).toHaveURL(/#\/preview\/12\/A1$/);
 await page.locator('.lesson-layout [data-action="courses"]').first().click();
 await expect(page.locator("#main-title")).toHaveText("My Learning");
 await page.locator('[data-action="student-exit"]').click();
 await expect(page).toHaveURL(/#\/grade\/8$/);
 expect(await page.evaluate(()=>localStorage.getItem("aicj-studio-v2"))).toBe(saved);
});

test("all Grade 6–12 direct student URLs show only their own six modules",async({page})=>{
 for(const grade of [6,7,8,9,10,11,12]){
  await page.goto("/#/student/"+grade);
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".student-grade-pill")).toContainText("Grade "+grade);
  await expect(page.locator(".student-work-card")).toHaveCount(6);
  await expect(page.locator(".student-pathway-capacity .student-pathway-heading h3")).toHaveText("AI Capacity");
  await expect(page.locator(".student-pathway-judgement .student-pathway-heading h3")).toHaveText("AI Judgement");
  await expect(page.locator(".student-pathway-capacity .student-work-card")).toHaveCount(3);
  await expect(page.locator(".student-pathway-judgement .student-work-card")).toHaveCount(3);
  for(const n of [1,2,3]){
    await expect(page.locator('.student-pathway-capacity .student-work-card[data-lesson="'+grade+'-A'+n+'"]')).toBeVisible();
    await expect(page.locator('.student-pathway-judgement .student-work-card[data-lesson="'+grade+'-B'+n+'"]')).toBeVisible();
  }
  await expect(page.locator(".topbar")).toHaveCount(0);
 }
});

test("Grade 6 distinguishes kinds from a total and can resume after a retry",async({page})=>{
 await page.addInitScript(()=>{
  const key="aicj-studio-v2";
  if(localStorage.getItem(key))return;
  const records={"6-B2":{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,project:{step:11,priorities:[[1,3]]}}};
  localStorage.setItem(key,JSON.stringify({grade:6,recommendedGrade:6,gradeChosen:true,name:"Learner",records}));
 });
 await page.goto("/#/student/6");
 const lesson=page.locator('.student-next-button[data-lesson="6-B2"]');
 await lesson.click();
 const work=page.locator(".case-work");
 await expect(work).toContainText("23 kinds of butterfly");
 await work.getByRole("radio",{name:/exactly 23 individual butterflies/}).check();
 await work.getByRole("radio",{name:"The note disagrees"}).check();
 await work.locator('[data-step="11"]').click();
 await expect(work.locator("#case-retry")).toContainText("What does 23 count?");
 await work.getByRole("radio",{name:"The note doesn’t say enough"}).check();
 await work.locator('[data-step="11"]').click();
 await expect(work.locator('[data-step="12"]')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
 await page.reload();
 await expect(page).toHaveURL(/#\/student\/6\/B2$/);
 await expect(work.locator('[data-step="12"]')).toBeVisible();
});

test("a teacher can copy 6-B2, preview it, reload and return to the same filtered guide",async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async value=>{window.copied=value}}});
 });
 await page.goto("/#/teacher-guides");
 await page.locator('[data-teacher-grade="6"]').click();
 await page.locator('[data-teacher-track="B"]').click();
 await page.locator('[data-teacher-id="6-B2"]').click();
 await page.getByRole("button",{name:"Copy student link"}).click();
 await expect(page.locator("#link-status")).toHaveText("Student link copied.");
 const link=await page.evaluate(()=>window.copied);
 expect(new URL(link).hash).toBe("#/student/6/B2");
 expect(new URL(link).search).toBe("");
 await page.getByRole("link",{name:/Preview as a student/}).click();
 await expect(page.locator(".module-id")).toHaveText("6-B2");
 await page.locator('[data-action="concept-next"]').click();
 await page.reload();
 await expect(page.locator(".student-grade-pill")).toContainText("Preview");
 await page.locator('[data-action="student-exit"]').click();
 await expect(page.locator(".tg-detail-head")).toContainText("6-B2");
 await page.locator('[data-action="teacher-back"]').click();
 await expect(page.locator(".tg-module")).toHaveCount(3);
 expect(await page.evaluate(()=>localStorage.getItem("aicj-studio-v2"))).toBeNull();
 await page.goto(link);
 await expect(page.locator(".module-id")).toHaveText("6-B2");
 await expect(page.locator(".lesson-subprogress")).toContainText("Idea 1 of 3");
 await page.locator('[data-action="concept-next"]').click();
 await page.locator(".reading-tools summary").click();
 await page.locator('.reading-tools [data-action="reading"]').click();
 await expect(page.locator(".reading-tools details")).toHaveAttribute("open","");
 await expect(page.locator("html")).toHaveAttribute("data-reading","comfortable");
 await page.locator(".back").click();
 await page.reload();
 await expect(page.locator(".student-next-button")).toHaveAttribute("data-lesson","6-B2");
 await page.locator(".student-next-button").click();
 await expect(page.locator("#stage-title")).toHaveText("How many different kinds?");
 await expect(page.locator(".knowledge-claim")).toContainText("only two species");
 await expect(page.locator('[data-stage="1"]')).toBeDisabled();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
});

test("one teacher assignment ends on My Learning, even with another module in progress",async({page})=>{
 await page.addInitScript(()=>{
  const key="aicj-studio-v2";
  if(localStorage.getItem(key))return;
  const records={
   "9-A3":{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,project:{step:18,priorities:[[1,2],[2,3]]},decisionPassed:true,transferPassed:true},
   "9-B1":{topicIndex:1,lastOpenedAt:1}
  };
  localStorage.setItem(key,JSON.stringify({grade:9,gradeChosen:true,records}));
 });
 await page.goto("/#/student/9/A3");
 await page.getByRole("button",{name:"Complete module",exact:true}).click();
 await expect(page).toHaveURL(/#\/student\/9$/);
 await expect(page.locator("#finished-title")).toBeFocused();
 for(const reload of [false,true]){
  if(reload)await page.reload();
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".module-receipt")).toContainText("9-A3");
  await expect(page.locator(".module-receipt")).toContainText("Wait for your teacher");
  await expect(page.locator(".student-view-count")).toContainText("1 / 6");
  await expect(page.locator(".student-next-button,[data-lesson]:visible,[data-certificate]")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
 }
 await page.locator(".assigned-modules summary").click();
 await page.locator('[data-lesson="9-B1"]').click();
 await expect(page.locator(".lesson-subprogress")).toHaveText("Idea 2 of 3");
});
