import {test,expect} from "@playwright/test";
import {mkdirSync} from "node:fs";
import AxeBuilder from "@axe-core/playwright";

async function tryProject(page,part){
 const round=await page.evaluate(i=>STUDENT_PROJECTS["6-A1"].rounds[i],part);
 for(let p=0;p<9;p++){
  await expect(page.locator(".case-work")).toBeVisible();
  const slot=round.flow[p],i=slot<4?round.claims[slot]:round.edits[slot-4];
  const values=slot<4?[part?round.edits.indexOf(i):i,round.notes[i].verdict]:
   slot<8?[round.notes[i].pick,round.reasons[i].indexOf(i)]:[2,0,round.claims.findIndex(n=>round.notes[n].verdict===2)];
  for(const [slot,n] of values.entries())await page.locator('input[name="case-'+"abc"[slot]+'"][value="'+n+'"]').check();
  if(p===0)await assertNoOverflow(page,"Project");
  await page.locator('[data-action="case-check"]').click();
 }
}
async function startGrade(page,grade=6){
  await page.goto("/#/welcome");
  await expect(page.locator("#main-title")).toContainText("Choose your grade");
  await page.locator('[data-action="pick-grade"][data-pick="'+grade+'"]').click();
  await expect(page.locator(".course-intro")).toBeVisible();
}
async function assertNoOverflow(page,label){
  const metrics=await page.evaluate(()=>({
    viewport:document.documentElement.clientWidth,
    scroll:document.documentElement.scrollWidth
  }));
  expect(metrics.scroll, "Horizontal overflow on "+label+" ("+JSON.stringify(metrics)+")").toBeLessThanOrEqual(metrics.viewport+2);
}
test("welcome, courses, home, learning, about, profile and lessons fit the screen",async({page},info)=>{
  mkdirSync("visual-review",{recursive:true});
  await startGrade(page);
  for(const [route,label] of [
    ["#/home","Home"],["#/grade/6","Courses"],["#/grade/6/snapshot","My learning"],
    ["#/about","About"],["#/profile","Profile"],["#/lesson/6-A1","Lesson"]
  ]){
    await page.goto("/"+route);
    await expect(page.locator("#main-title")).toBeVisible();
    await assertNoOverflow(page,label);
    await page.evaluate(()=>{document.activeElement?.blur?.();document.documentElement.style.scrollBehavior="auto";window.scrollTo(0,0)});
    const headerY=await page.locator(".topbar").evaluate(el=>el.getBoundingClientRect().top);
    expect(Math.abs(headerY),"Sticky header should start at the top on "+label).toBeLessThanOrEqual(3);
    if(label==="Home")await page.screenshot({path:"visual-review/"+info.project.name+"-first-screen.png",fullPage:false,animations:"disabled"});
    await page.screenshot({path:"visual-review/"+info.project.name+"-"+label.toLowerCase().replace(/\s+/g,"-")+".png",fullPage:true,animations:"disabled"});
  }
});
test("the first learning action and journey card both work",async({page})=>{
  await startGrade(page);
  await page.goto("/#/home");
  await expect(page.locator(".dashboard-hero")).toContainText("My Learning");
  await expect(page.locator(".dashboard-hero")).toContainText("Choose the module your teacher gave you");
  const journey=page.locator(".dashboard-meter--action");
  await expect(journey).toHaveAttribute("href",/#\/grade\/6$/);
  await expect(journey).toHaveAccessibleName(/Choose a module/);
  await journey.click();
  await expect(page).toHaveURL(/#\/grade\/6$/);
  await page.locator('.lesson-card[data-lesson="6-A1"]').click();
  await expect(page).toHaveURL(/#\/lesson\/6-A1/);
  await expect(page.locator(".lesson-panel")).toContainText("Stage 1 of 5");
});
test("shared lessons keep the intended destination through grade confirmation",async({page})=>{
  await page.goto("/#/lesson/8-A2");
  await expect(page.locator(".welcome-deeplink")).toBeVisible();
  await page.locator('[data-action="pick-grade"][data-pick="8"]').click();
  await expect(page).toHaveURL(/#\/lesson\/8-A2/);
  await expect(page.locator(".lesson-panel")).toBeVisible();
});
test("keyboard skip navigation does not damage the lesson route",async({page})=>{
  await startGrade(page);
  await page.goto("/#/lesson/6-A1");
  await page.locator('[data-action="skip-main"]').focus();
  await expect(page.locator('[data-action="skip-main"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(page).toHaveURL(/#\/lesson\/6-A1/);
});
test("navigation and reading comfort at native width and in the compact menu",async({page})=>{
  await startGrade(page);
  await page.goto("/#/home");
  const {width,height}=page.viewportSize();
  const menu=page.locator(".mobile-menu summary");
  if(width>1090){
    await expect(menu).toBeHidden();
    const toggle=page.locator(".top-actions .comfort-toggle");
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-reading","comfortable");
    await assertNoOverflow(page,"Comfortable reading at desktop width");
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-reading","standard");
    await page.setViewportSize({width:650,height});
  }
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(page.locator(".mobile-menu-links")).toBeVisible();
  await assertNoOverflow(page,"Open navigation menu");
  await page.locator(".mobile-menu-links [data-action='reading']").click();
  await expect(page.locator("html")).toHaveAttribute("data-reading","comfortable");
  await assertNoOverflow(page,"Comfortable reading with compact navigation");
  if(width>1090)await page.setViewportSize({width,height});
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-reading","comfortable");
  await assertNoOverflow(page,"Reading preference after reload");
});
test("complete a lesson including both project rounds and resume the completed stage",async({page})=>{
  test.setTimeout(90000);
  await startGrade(page);
  await page.goto("/#/lesson/6-A1");
  await page.locator('[data-action="concept-next"]').click();
  await page.locator('[data-action="concept-next"]').click();
  await page.locator('input[name="knowledge-choice"][value="0"]').check();
  await page.locator('[data-action="knowledge-check"]').click();
  await page.locator('[data-action="next"]').click();
  await page.locator('[data-action="model-reveal"]').click();
  await page.locator('[data-action="next"]').click();
  await page.locator('[data-action="lab-mode"][data-mode="timer"]').click();
  await page.locator('[data-action="lab-mode"][data-mode="classifier"]').click();
  for(const [i,value] of [0,1,0,1].entries())await page.locator("#sort-"+i).selectOption(String(value));
  await page.locator('[data-action="check"]').click();
  await expect(page.locator("#activity-feedback")).toContainText(/passed/i);
  await page.locator('[data-action="next"]').click();
  await expect(page.locator("textarea")).toHaveCount(0);
  await tryProject(page,0);
  for(const [i,value] of [0,1,0,1].entries())await page.locator('[data-apply-sort="'+i+'"]').selectOption(String(value));
  await page.locator('[data-action="check-application"]').click();
  await expect(page.locator("#application-feedback")).toContainText(/passed/i);
  await page.locator('[data-action="go-transfer"]').click();
  await expect(page.locator(".lesson-panel")).toContainText("Stage 5 of 5 · Transfer");
  await tryProject(page,1);
  const items=await page.evaluate(()=>STUDENT_PROJECTS["6-A1"].decision.items);
  for(const [i,q] of items.slice(0,2).entries())await page.locator('input[name="decision-'+i+'"][value="'+q.answer+'"]').check();
  await page.locator('[data-action="check-decision"]').click();
  await page.locator('input[name="transfer-choice"][value="1"]').check();
  await page.locator('[data-action="check-transfer"]').click();
  await expect(page.locator("#transfer-feedback")).toContainText("Which record stays linked to the object’s number even if someone moves a label?");
  await expect(page.locator('[data-action="complete-module"]')).toHaveCount(0);
  await page.locator('input[name="transfer-choice"][value="0"]').check();
  await page.locator('[data-action="check-transfer"]').click();
  await expect(page.locator("#stage-title")).toContainText("You’ve passed all the checks.");
  await expect(page.locator('.step-dot[aria-current="step"]')).toContainText("Transfer");
  await expect(page.locator(".completed-evidence")).toContainText("The guide links number 126 to the object itself. A loose label could have moved.");
  await expect(page.locator("textarea")).toHaveCount(0);
  const record=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("aicj-studio-v2")).records["6-A1"]);
  expect((await record()).completed).toBe(false);
  await page.reload();
  await page.getByRole("button",{name:"Complete module",exact:true}).click();
  await expect(page).toHaveURL(/#\/home$/);
  await expect(page.locator("#finished-title")).toBeFocused();
  await expect(page.locator(".module-receipt")).toContainText("6-A1");
  await expect(page.locator(".module-receipt")).toContainText("Wait for your teacher");
  const saved=await record();
  expect(saved.completed).toBe(true);
  await page.reload();
  await expect(page.locator("#main-title")).toHaveText("My Learning");
  await expect(page.locator(".student-next-button,[data-lesson]:visible")).toHaveCount(0);
  await page.locator(".student-completed summary").click();
  await page.locator('[data-lesson="6-A1"]').click();
  await expect(page.locator(".lesson-panel")).toContainText("Stage 5 of 5 · Transfer");
  await expect(page.locator('[data-action="complete-module"]')).toHaveCount(0);
  expect((await record()).completedAt).toBe(saved.completedAt);
});
test("automated WCAG 2.2 A and AA violations are caught on core student pages",async({page})=>{
  await startGrade(page);
  for(const route of ["#/home","#/grade/6","#/grade/6/snapshot","#/lesson/6-A1"]){
    await page.goto("/"+route);
    await expect(page.locator("#main-title")).toBeVisible();
    const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    const violations=result.violations;
    const readable=violations.map(v=>v.id+" ["+v.impact+"]: "+v.nodes.slice(0,2).map(n=>n.target.join(",")).join(";")).join("\n");
    expect(readable,"All automated WCAG A/AA findings must be resolved on "+route).toBe("");
  }
});


test("specific mistakes open learner-controlled support, model review and optional stretch",async({page})=>{
  await startGrade(page);
  await page.goto("/#/lesson/6-A1");
  await page.locator('[data-action="concept-next"]').click();
  await page.locator('[data-action="concept-next"]').click();
  await page.locator('input[name="knowledge-choice"][value="0"]').check();
  await page.locator('[data-action="knowledge-check"]').click();
  await page.locator('[data-action="next"]').click();
  await page.locator('[data-action="model-reveal"]').click();
  await page.locator('[data-action="next"]').click();
  await expect(page.getByRole("heading",{name:"Want a clue?",exact:true})).toBeVisible();
  await expect(page.locator('[data-action="coach-route"][data-route="support"]')).toBeEnabled();
  await page.locator('[data-action="lab-mode"][data-mode="timer"]').click();
  await page.locator('[data-action="lab-mode"][data-mode="classifier"]').click();
  for(const [i,answer] of [1,1,0,1].entries())await page.locator("#sort-"+i).selectOption(String(answer));
  await page.locator('[data-action="check"]').click();
  await expect(page.locator("#activity-feedback")).toContainText("Example 1:");
  await expect(page.locator("#coach-recommendation")).toContainText("smaller step");
  await page.locator('[data-action="coach-route"][data-route="support"]').click();
  await expect(page.locator("#coach-panel")).toContainText("Your goal");
  await page.locator('[data-action="coach-revisit"]').click();
  await expect(page.locator(".lesson-panel")).toContainText("Stage 2 of 5");
  await page.locator('[data-action="next"]').click();
  await page.locator("#sort-0").selectOption("0");
  await page.locator('[data-action="check"]').click();
  await expect(page.locator("#activity-feedback")).toContainText("Challenge passed");
  await expect(page.locator("#coach-recommendation")).toContainText("harder situation");
  await page.locator('[data-action="coach-route"][data-route="stretch"]').click();
  await expect(page.locator("#coach-panel")).toContainText("Try another example");
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("aicj-studio-v2")).records["6-A1"]);
  expect(saved.practicePassed).toBe(true);
  expect(saved.completed).toBe(false);
});


test("welcome lists all nine grades and supports exploration across stages",async({page})=>{
  await page.goto("/#/welcome");
  await expect(page.locator("#main-title")).toHaveText("Choose your grade");
  await expect(page.locator('[data-action="pick-grade"]')).toHaveCount(7);
  await expect(page.locator("#guest-name")).toHaveCount(0);
  await expect(page.locator('[data-action="guest"]')).toHaveCount(0);
  await page.locator('[data-action="pick-grade"][data-pick="8"]').click();
  await expect(page).toHaveURL(/#\/grade\/8$/);
  await expect(page.locator(".course-intro")).toContainText("Design & Decide");
  await expect(page.locator(".course-grade-nav")).toHaveCount(0);
  await page.goto("/#/home");
  await expect(page.locator("#dashboard-grade")).toHaveCount(0);
  await expect(page.locator(".dashboard-hero")).toContainText("Grade 8");
  await page.goto("/#/lesson/9-A1");
  await expect(page).toHaveURL(/#\/lesson\/9-A1$/);
  await expect(page.locator(".lesson-panel .breadcrumb")).toContainText("9-A1");
  await page.goto("/#/profile");
  await expect(page.locator(".grade-scope-profile")).toContainText("Grade 8");
  await expect(page.locator('[data-action="switch-grade"]')).toBeVisible();
  await page.locator('[data-action="switch-grade"]').click();
  await expect(page.locator("#main-title")).toHaveText("Choose your grade");
  await page.locator('[data-action="pick-grade"][data-pick="7"]').click();
  await expect(page).toHaveURL(/#\/grade\/7$/);
});


test("Grade 7 trains and compares two fictional datasets before formative checking",async({page})=>{
 await startGrade(page,7);
 await page.goto("/#/lesson/7-A1");
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('input[name="knowledge-choice"][value="0"]').check();
 await page.locator('[data-action="knowledge-check"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="model-reveal"]').click();
 await page.locator('[data-action="next"]').click();
 await expect(page.locator(".learning-lab")).toContainText("Test a leaf model");
 await expect(page.locator('[data-action="check"]')).toBeDisabled();
 await page.locator('[data-action="lab-mode"][data-mode="skewed"]').click();
 await expect(page.locator("#lab-result")).toContainText("2 of 4 test cases matched");
 await expect(page.locator('[data-action="check"]')).toBeDisabled();
 await page.locator('[data-action="lab-mode"][data-mode="balanced"]').click();
 await expect(page.locator("#lab-result")).toContainText("4 of 4 test cases matched");
 await expect(page.locator(".lab-comparison")).toContainText("Limited data: 2/4 correct");
 await expect(page.locator('[data-action="check"]')).toBeEnabled();
});

test("Grade 8 feed-ranking investigation changes visible voices with the objective",async({page})=>{
 await startGrade(page,8);
 await page.goto("/#/lesson/8-B2");
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('input[name="knowledge-choice"][value="1"]').check();
 await page.locator('[data-action="knowledge-check"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="model-reveal"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="lab-mode"][data-mode="attention"]').click();
 await expect(page.locator(".lab-feed-list li").first()).toContainText("Anonymous viral claim");
 await page.locator('[data-action="lab-mode"][data-mode="evidence"]').click();
 await expect(page.locator(".lab-feed-list li").first()).toContainText("Multilingual student contributors");
 await expect(page.locator(".lab-comparison")).toContainText("same five posts appear in a different order");
 await expect(page.locator('[data-action="check"]')).toBeEnabled();
});



test("Grade 6 visual AI-versus-rule lab changes output when learners change input",async({page})=>{
 await startGrade(page,6);
 await page.goto("/#/lesson/6-A1");
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('input[name="knowledge-choice"][value="0"]').check();
 await page.locator('[data-action="knowledge-check"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="model-reveal"]').click();
 await page.locator('[data-action="next"]').click();
 await expect(page.locator(".learning-lab")).toContainText("How does the tool work?");
 await expect(page.locator('[data-action="check"]')).toBeDisabled();
 await page.locator('[data-action="lab-mode"][data-mode="timer"]').click();
 await expect(page.locator("#lab-result")).toContainText("300 seconds");
 await page.locator('[data-action="lab-adjust"][data-setting="changed"][data-value="1"]').click();
 await expect(page.locator("#lab-result")).toContainText("120 seconds");
 await page.locator('[data-action="lab-mode"][data-mode="classifier"]').click();
 await expect(page.locator('[data-action="check"]')).toBeEnabled();
});

test("Grade 7 classroom lab supports user-changed data with no saved free text",async({page})=>{
 await startGrade(page,7);
 await page.goto("/#/lesson/7-A1");
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('[data-action="concept-next"]').click();
 await page.locator('input[name="knowledge-choice"][value="0"]').check();
 await page.locator('[data-action="knowledge-check"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="model-reveal"]').click();
 await page.locator('[data-action="next"]').click();
 await page.locator('[data-action="lab-mode"][data-mode="skewed"]').click();
 await expect(page.locator("#lab-result")).toContainText("2 training examples");
 await page.locator('[data-action="lab-adjust"][data-setting="oakShade"][data-value="1"]').click();
 await expect(page.locator("#lab-result")).toContainText("3 training examples");
 await page.locator('[data-action="lab-adjust"][data-setting="mapleBright"][data-value="1"]').click();
 await expect(page.locator("#lab-result")).toContainText("4 training examples");
 await expect(page.locator(".lab-observation-field")).toContainText("Compare the evidence");
 expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain("Adding examples changed predictions");
 await expect(page.locator('[data-action="check"]')).toBeDisabled();
 await page.locator('[data-action="lab-mode"][data-mode="balanced"]').click();
 await expect(page.locator('[data-action="check"]')).toBeEnabled();
});
