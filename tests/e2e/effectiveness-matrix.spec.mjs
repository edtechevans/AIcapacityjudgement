import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("one public matrix guide, seven shared explanations, both posters and PDF are available without starting a course",async({page,request})=>{
 await page.goto("/#/effectiveness-matrix");
 await expect(page.getByRole("heading",{name:"AI Effectiveness Matrix",exact:true})).toBeVisible();
 await expect(page.locator(".matrix-condition")).toHaveCount(7);
 await expect(page.locator(".matrix-page")).not.toContainText(/example|playground|East Gate/i);
 for(const img of await page.locator(".matrix-figure img").all()){
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);
 }
 await page.getByRole("button",{name:"Explore the seven conditions",exact:true}).click();
 await expect(page.locator("#matrix-conditions")).toBeFocused();
 await page.locator('.matrix-index [data-matrix-target="matrix-evaluation"]').click();
 await expect(page.locator("#matrix-evaluation")).toBeFocused();
 await expect(page.locator("#matrix-evaluation")).toContainText("False confidence");
 await expect(page.locator("#matrix-evaluation")).toContainText("If this condition is missing");
 await expect(page.locator(".matrix-page input,.matrix-page textarea,.student-preview-picker")).toHaveCount(0);
 await expect(page.locator("body")).not.toContainText("Tim Evans");
 await expect(page.locator(".matrix-index li")).toHaveCount(7);
 for(const item of await page.locator(".matrix-index li button").all()){
  const id=await item.getAttribute("data-matrix-target");
  await item.focus();await page.keyboard.press("Enter");
  const panel=page.locator("#"+id);
  await expect(panel).toBeFocused();
  await expect(panel.locator(".matrix-question")).toBeVisible();
  await expect(panel.locator(".matrix-risk")).toBeVisible();
  await expect(panel.getByRole("button",{name:/Listen to/})).toHaveAttribute("aria-controls",id+"-reading");
  await panel.getByRole("button",{name:/All seven conditions/}).click();
  await expect(page.locator("#matrix-conditions")).toBeFocused();
 }
 await page.getByRole("button",{name:"Student graphic",exact:true}).click();
 await expect(page.locator("#matrix-student")).toBeFocused();
 await page.getByRole("button",{name:"Back to the main matrix",exact:true}).click();
 await expect(page.locator("#main-title")).toBeFocused();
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
