import {test,expect} from "@playwright/test";

for(const grade of [4,5,6,7,8,9,10,11,12])test("Grade "+grade+" certificate is private and downloadable on return",async({page})=>{
 const elementary=grade<6;
 await page.addInitScript(g=>{
  const all=g<6?["A1","A2","B1","B2"]:["A1","A2","A3","B1","B2","B3"];
  const records={};
  for(const code of all.reverse()){
   records[g<6?code:g+"-"+code]={completed:true,passed:[true,true,true],attempts:[1,1,1],lastStage:4,knowledgePassed:true,practicePassed:true,applied:true,modelSeen:true,completedAt:Date.parse(code==="A1"?"2025-09-06T17:30:00Z":"2025-09-01T09:00:00Z")};
  }
  const key=g<6?"aicj-elementary-v1-grade-"+g:"aicj-studio-v2";
  if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(g<6?records:{grade:g,gradeChosen:true,records}));
 },grade);
 await page.goto(elementary?"/elementary.html?grade="+grade:"/#/student/"+grade);
 const get=page.getByRole("button",{name:"Get certificate"});
 await get.click();
 const dialog=page.getByRole("dialog"),download=dialog.getByRole("button",{name:"Download PDF"});
 await expect(download).toBeDisabled();
 const name="陈小明 · María Evans";
 await dialog.getByRole("textbox").fill(name);
 await expect(dialog.locator("canvas")).toHaveAttribute("aria-label",/陈小明.*7 September 2025/);
 expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
 const result=page.waitForEvent("download");
 await download.click();
 const file=await result;
 expect(file.suggestedFilename()).toBe("AISG-AI-Capacity-Judgement-Grade-"+grade+".pdf");
 expect(await file.failure()).toBeNull();
 await dialog.getByRole("button",{name:"Close"}).click();
 expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain(name);
 await page.reload();await get.click();
 await expect(dialog.getByRole("textbox")).toHaveValue("");
});
