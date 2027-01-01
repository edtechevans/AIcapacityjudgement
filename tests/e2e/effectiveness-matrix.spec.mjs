import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("one public matrix guide, seven shared explanations, both posters and PDF are available without starting a course",async({page,request})=>{
 await page.goto("/#/effectiveness-matrix");
 await expect(page.getByRole("heading",{name:"AI Effectiveness Matrix",exact:true})).toBeVisible();
 await expect(page.locator(".matrix-condition")).toHaveCount(7);
 await expect(page.locator(".matrix-page")).not.toContainText(/example|playground|East Gate/i);
 const poster=page.locator(".mx-poster img");
 await expect(page.locator(".matrix-page img")).toHaveCount(1);
 await expect(page.locator(".matrix-intro + .matrix-tools")).toBeVisible();
 await expect(page.locator(".matrix-end + .mx-poster + .matrix-credit")).toHaveCount(1);
 await poster.scrollIntoViewIfNeeded();
 await expect.poll(()=>poster.evaluate(i=>i.complete&&i.naturalWidth===2560)).toBe(true);
 await expect(page.locator(".mx-poster a")).toHaveAttribute("target","_blank");
 await expect(page.locator(".mx-poster a")).toHaveAttribute("href","./assets/matrix/effectiveness-matrix.webp");
 for(const poster of ["Main graphic","Student graphic"]){
  const link=page.getByRole("link",{name:new RegExp(poster)});
  const response=await request.get(new URL(await link.getAttribute("href"),page.url()).href);
  expect(response.ok()).toBeTruthy();
  expect((await response.body()).subarray(8,12).toString()).toBe("WEBP");
 }
 await page.getByRole("button",{name:"The seven conditions explained",exact:true}).click();
 await expect(page.locator("#matrix-conditions")).toBeFocused();
 await expect(page.locator(".matrix-page input,.matrix-page textarea,.student-preview-picker")).toHaveCount(0);
 await expect(page.locator("body")).not.toContainText("Tim Evans");
 const rows=page.locator(".matrix-trigger"), panels=page.locator(".matrix-panel:visible");
 await expect(rows).toHaveCount(7);
 await expect(panels).toHaveCount(0);
 await expect(page.locator(".matrix-subtitle")).toHaveText(["My goal","My role","Key details","My instructions","Choosing a tool","Checking the answer","My responsibility"]);
 for(const item of await rows.all()){
  const id=await item.getAttribute("aria-controls");
  const panel=page.locator("#"+id);
  await expect(item.locator(".matrix-subtitle")).toBeVisible();
  await item.press("Enter");
  await expect(item).toBeFocused();
  await expect(item).toHaveAttribute("aria-expanded","true");
  await expect(panel.locator(".matrix-question")).toBeVisible();
  await expect(panel.locator(".matrix-risk")).toBeVisible();
  await expect(panel.getByRole("button",{name:/Listen to/})).toHaveAttribute("aria-controls",id.replace(/-panel$/,"-reading"));
  await panel.getByRole("button",{name:/Close /}).click();
  await expect(item).toBeFocused();
  await expect(panel).toBeHidden();
 }
 await rows.first().click();
 await rows.nth(5).press("Space");
 await expect(panels).toHaveCount(2);
 await expect(page.locator("#matrix-evaluation-panel")).toContainText("False confidence");
 await expect(page.locator("#matrix-evaluation-panel")).toContainText("If this condition is missing");
 await page.getByRole("button",{name:"Expand all",exact:true}).click();
 await expect(panels).toHaveCount(7);
 await expect(page.locator(".matrix-trigger[aria-expanded=true]")).toHaveCount(7);
 await expect(page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();
 await page.getByRole("button",{name:"Collapse all",exact:true}).click();
 await expect(panels).toHaveCount(0);
 await page.emulateMedia({reducedMotion:"reduce"});
 await rows.first().click();
 await expect(panels.first()).toHaveCSS("animation-name","none");
 await rows.first().click();
 await page.emulateMedia({media:"print"});
 await expect(panels).toHaveCount(7);
 await page.emulateMedia({media:"screen"});
 await expect(panels).toHaveCount(0);
 await page.getByRole("button",{name:"Back to the matrix",exact:true}).click();
 await expect(page.locator("#matrix-live")).toBeFocused();
 const href=await page.getByRole("link",{name:"Download both matrices (PDF)"}).first().getAttribute("href");
 const response=await request.get(new URL(href,page.url()).href);
 expect(response.ok()).toBeTruthy();
 expect((await response.body()).subarray(0,4).toString()).toBe("%PDF");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();
 const desktop=page.locator('.top-actions [data-action="effectiveness-matrix"]');
 if(await desktop.isVisible())await expect(desktop).toHaveAttribute("aria-current","page");
 else{
  await page.locator(".mobile-menu summary").click();
  await expect(page.locator('.mobile-menu-links [data-action="effectiveness-matrix"]')).toBeVisible();
  await expect(page.locator('.mobile-menu-links [data-action="effectiveness-matrix"]')).toHaveAttribute("aria-current","page");
  await page.locator('.mobile-menu-links [data-action="curriculum"]').click();
  await expect(page).toHaveURL(/#\/curriculum$/);
  await page.locator(".mobile-menu summary").click();
  await page.locator('.mobile-menu-links [data-action="effectiveness-matrix"]').click();
 }
 await expect(page).toHaveURL(/#\/effectiveness-matrix$/);
 const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
 expect(result.violations).toEqual([]);
});

test("Matrix cells respond to touch and keyboard and return focus to the selected cell",async({page})=>{
 await page.goto("/#/effectiveness-matrix");
 await page.getByRole("button",{name:"Explore the matrix",exact:true}).click();
 const dialog=page.getByRole("dialog");
 const grid=page.getByRole("grid");
 const wide=await grid.isVisible();
 if(wide){
  await page.getByRole("button",{name:"View one row"}).click();
  await expect(grid).toBeHidden();
  await page.locator("#mx-select").selectOption("2");
  await expect(page.locator(".mx-compact .mx-missing")).toContainText("Delegation");
  await page.getByRole("button",{name:"View full matrix"}).click();
  const first=grid.locator("button").first();
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(dialog).toHaveAccessibleName("Purpose");
  await expect(dialog).toContainText("Wasted effort");
  await page.keyboard.press("Escape");
  await expect(grid.locator('.mx-missing').first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await expect(dialog).toHaveAccessibleName("Delegation");
  await expect(dialog).toContainText("Purpose missing");
  await dialog.getByRole("button",{name:/Close/}).click();
 }else{
  for(let i=0;i<8;i++){
   await page.locator("#mx-select").selectOption(String(i));
   await expect(page.locator(".mx-compact .mx-missing")).toHaveCount(i===0?0:1);
   await expect(page.locator(i?".mx-compact .mx-tile":".mx-compact .mx-plan")).toHaveCount(7);
   if(i){
    await page.locator("#mx-select").selectOption("risk-"+i);
    await expect(page.locator("#mx-help")).toContainText("Check "+names[i-1]);
    await expect(page.locator("#mx-single .mx-end")).toContainText(risks[i]);
   }
  }
  await page.locator("#mx-select").selectOption("6");
 }
 const active=wide?grid:page.locator(".mx-compact");
 const cell=active.locator('[data-mx-row="6"][data-mx-col="5"]');
 await cell.click();
 await expect(dialog).toHaveAccessibleName("Evaluation");
 await expect(dialog).toContainText("False confidence");
 await dialog.getByRole("button",{name:/Close/}).click();
 await expect(cell).toBeFocused();
 await active.locator('[data-mx-row="6"][data-mx-col="7"]').click();
 await expect(dialog).toHaveAccessibleName("False confidence");
 await dialog.getByRole("button",{name:"More on Evaluation"}).click();
 await expect(page.locator("#matrix-evaluation .matrix-trigger")).toBeFocused();
 await expect(page.locator("#matrix-evaluation-panel")).toBeVisible();
 await page.locator("[data-mx-return]").click();
 await expect(active.locator('[data-mx-row="6"][data-mx-col="7"]')).toBeFocused();
 await expect(page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

const names=["Purpose","Delegation","Context","Direction","Tool fit","Evaluation","Ownership"];
const risks=["Informed action","Wasted effort","Overreliance","Faulty assumptions","Misalignment","Unreliable results","False confidence","Lack of accountability"];
test("Every Matrix cell opens, explains the correct row and closes back to its control",async({page},testInfo)=>{
 test.setTimeout(155000);
 const touch=testInfo.project.use.hasTouch;
 const activate=control=>touch?control.tap():control.click();
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/#/effectiveness-matrix");
 await activate(page.getByRole("button",{name:"Explore the matrix",exact:true}));
 const wide=await page.getByRole("grid").isVisible();
 const active=wide?page.getByRole("grid"):page.locator(".mx-compact");
 const dialog=page.getByRole("dialog");
 let checked=0;
 for(let r=wide?-1:0;r<8;r++){
  if(!wide)await page.locator("#mx-select").selectOption(String(r));
  for(let k=0;k<8;k++){
   const cell=active.locator('[data-mx-row="'+r+'"][data-mx-col="'+k+'"]');
   const title=names[k]||(r===-1?"Possible outcome":risks[r]);
   const bounds=await cell.boundingBox();
   expect(bounds.width).toBeGreaterThanOrEqual(44);
   expect(bounds.height).toBeGreaterThanOrEqual(44);
   if(!wide){
    const visible=await cell.evaluate(el=>[...el.querySelectorAll("strong,.mx-label span,.mx-status,.mx-end > span:first-child")].map(s=>s.innerText).join(" "));
    await expect(cell).toHaveAccessibleName(visible);
   }
   await activate(cell);
   await expect(dialog).toHaveAccessibleName(title);
   if(!wide&&r===0&&k<7){
    await expect(dialog.locator("#mx-state")).toHaveText("Condition "+(k+1)+" of 7");
    await expect(dialog.locator(".matrix-question")).toHaveText(await cell.locator(".mx-label span").innerText());
   }else if(r>=0){
    await expect(dialog.locator("#mx-state")).toHaveText(r?names[r-1]+" missing":"All seven in place");
    await expect(dialog).toContainText(risks[r]);
   }
   const topic=names[k]||names[r-1];
   await expect(dialog.locator("[data-mx-more]")).toHaveText(topic?"More on "+topic:"About informed action");
   expect(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1&&d.getBoundingClientRect().height<=innerHeight)).toBe(true);
   await activate(dialog.locator("[data-mx-close]"));
   await expect(dialog).toBeHidden();
   await expect(cell).toBeFocused();
   checked++;
  }
 }
 expect(checked).toBe(wide?72:64);
 expect(errors).toEqual([]);
 console.log(testInfo.project.name+" checked "+checked+" Matrix cells");
});

test("Reading size preserves the chosen Matrix row and open guide, including at phone widths",async({page})=>{
 await page.goto("/#/effectiveness-matrix");
 await page.getByRole("button",{name:"Explore the matrix",exact:true}).click();
 if(await page.getByRole("grid").isVisible())await page.locator(".mx-mode").click();
 const select=page.locator("#mx-select");
 await select.selectOption("7");
 await page.locator("#matrix-ownership .matrix-trigger").click();
 if(await page.locator(".comfort-toggle").isVisible())await page.locator(".comfort-toggle").click();
 else{
  await page.locator(".mobile-menu summary").click();
  await page.locator('.mobile-menu-links [data-action="reading"]').click();
  if(await page.locator(".mobile-menu[open]").count())await page.locator(".mobile-menu summary").click();
 }
 await expect(page.locator("html")).toHaveAttribute("data-reading","comfortable");
 await expect(select).toHaveValue("7");
 await expect(page.locator("#matrix-ownership-panel")).toBeVisible();
 await page.locator(".mx-compact .mx-missing").click();
 const dialog=page.getByRole("dialog");
 await expect(dialog).toHaveAccessibleName("Ownership");
 await dialog.locator("[data-mx-more]").scrollIntoViewIfNeeded();
 await expect(dialog.locator("[data-mx-close]")).toBeInViewport();
 expect(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1)).toBe(true);
 await dialog.locator("[data-mx-close]").click();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
