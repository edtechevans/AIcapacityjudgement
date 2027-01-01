// Scripted journeys through the production renderer, event handlers and local store.
// These exercise behaviour and persistence. They do not measure comprehension or time.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createContext, Script} from "node:vm";
const files=["reading-tools","certificate","educator-v4-data","educators"].map(name=>
 new Script(readFileSync(new URL("../content/"+name+".js",import.meta.url),"utf8"),{filename:name+".js"}));
const key="aicj-educator-progress-v41";
function start(store,blocked=false){
 const window={scrollTo(){},addEventListener(){}},hooks={};
 const document={documentElement:{dataset:{}},querySelector(){return null},addEventListener(k,f){hooks[k]=f}};
 const ctx=createContext({window,document,localStorage:{getItem:k=>store[k],setItem:(k,v)=>{
  if(blocked)throw Error("Storage unavailable");
  store[k]=v;
 }}});
 files.forEach(file=>file.runInContext(ctx));
 const html=()=>window.renderEducators();
 const click=dataset=>hooks.click({preventDefault(){},target:{closest:()=>({dataset})}});
 const change=target=>hooks.change({target});
 return {html,click,change,modules:window.EDUCATOR_V4.courses.flatMap(c=>c.modules),certificate:window.GradeCertificate};
}
const {modules,certificate}=start({});
assert.equal(modules.length,8);
const ids=modules.map(m=>m.id);
const stages=[["learn"],["model","look"],["p0","p1"],["apply","followup","trial"],["transfer","rethink"]];
const original=["learn","model","p0","p1","apply","followup","transfer"];
for(let mask=0;mask<256;mask++){
 const records=ids.map((_,i)=>({completed:!!(mask&(1<<i))}));
 assert.equal(!!certificate.panel("educator",records),mask===255);
}
for(let n=0;n<=7;n++){
 const store={[key]:JSON.stringify(Object.fromEntries(ids.map(id=>[id,{
  stage:[0,1,2,2,3,3,4,4][n],
  tasks:Object.fromEntries(original.slice(0,n).map(k=>[k,{passed:true,attempts:2}]))
 }])))};
 const app=start(store);
 assert.equal(app.html().includes("data-edu-certificate"),n===7);
 if(n===7)assert.match(app.html(),/Issued on/);
 for(const id of ids){
  app.click({educatorOpen:id});
  const r=JSON.parse(store[key])[id];
  assert.equal(r.confirmed,n===7);
  for(const k of original.slice(0,n)){assert.equal(r.tasks[k].passed,true);assert.equal(r.tasks[k].attempts,2)}
  for(const [k,limit] of [["look",2],["trial",6],["rethink",7]])assert.equal(!!r.tasks[k]?.carried,n>=limit);
  assert.ok(app.html().includes("Stage "+(r.stage+1)+" of 5"));
  app.click({educatorBack:""});
 }
}
const blocked=start({},true);
blocked.click({educatorOpen:ids[0]});
assert.match(blocked.html(),/cannot save your progress/);
const last=new Set();
let retries=0,checks=0,completed=0,resumes=0;
for(let profile=0;profile<90;profile++){
 const store={"other-course":"unchanged"};
 let app=start(store);
 const route=ids.map((_,i)=>modules[(profile+i*[1,3,5,7][Math.floor(profile/8)%4])%8]);
 last.add(route.at(-1).id);
 for(const [index,m] of route.entries()){
  const id=m.id,open={educatorOpen:id};
  const record=()=>JSON.parse(store[key])[id];
  const resume=()=>{
   const snapshot=record();
   app=start(store);
   assert.doesNotMatch(app.html(),/data-edu-certificate/);
   app.click(open);
   assert.deepEqual(record(),snapshot);
   resumes++;
  };
  assert.ok(app.html().includes('data-educator-open="'+id+'"'));
  app.click(open);
  app.click({eduStage:"4"});app.click({eduNext:"1"});app.click({eduFinish:""});
  assert.match(app.html(),/Stage 1 of 5/);
  const tasks={...m.tasks,p0:m.tasks.practice[0],p1:m.tasks.practice[1],...m.cases};
  for(const [stage,group] of stages.entries()){
   if(stage){
    app.click({eduNext:"1"});
    if((index+profile+stage)%4===0){
     app.click({eduPrevious:""});
     assert.ok(app.html().includes("Stage "+stage+" of 5"));
     app.click({eduStage:String(stage)});
    }
   }
   assert.ok(app.html().includes("Stage "+(stage+1)+" of 5"));
   for(const k of group){
    const task=tasks[k],base={eduTask:k};
    const before=app.html();
    assert.ok(before.includes('data-edu-check="'+k+'"'));
    assert.doesNotMatch(before,/data-edu-finish|data-edu-next/);
    const next=group[group.indexOf(k)+1];
    if(next)assert.ok(!before.includes('data-edu-check="'+next+'"'));
    function respond(right){
     if(task.kind==="single"){
      const choices=task.options.map((o,i)=>!!o[1]===right?i:-1).filter(i=>i>=0);
      app.click({...base,eduSingle:String(choices[(profile+index)%choices.length])});
     }else if(task.kind==="multi"){
      task.options.forEach((o,i)=>app.change({dataset:{...base,eduMulti:String(i)},checked:right?!!o[1]:true}));
     }else if(task.kind==="classify"){
      task.items.forEach((o,i)=>app.change({dataset:{...base,eduClassify:String(i)},value:String(!right&&!i?(o[1]+1)%task.categories.length:o[1])}));
     }else{
      assert.equal(task.kind,"order");
      const order=record().tasks[k]?.order??task.start.slice();
      if(right)for(let n=0;n<order.length;n++)for(let i=order.indexOf(n);i>n;i--){
       app.click({...base,eduMove:String(i),dir:"-1"});
       [order[i-1],order[i]]=[order[i],order[i-1]];
      }
     }
    }
    if((profile+index+stages.flat().indexOf(k))%5===0){
     respond(false);app.click({eduCheck:k});
     assert.match(app.html(),/Review and try again/);
     assert.equal(record().tasks[k].passed,false);
     retries++;
    }
    respond(true);
    if((profile+index)%10===stages.flat().indexOf(k))resume();
    app.click({eduCheck:k});
    assert.equal(record().tasks[k].passed,true);
    assert.match(app.html(),/Understanding checked/);
    checks++;
   }
  }
  assert.match(app.html(),/data-edu-finish>Complete module/);
  assert.ok(!record().confirmed);
  if(index===7)resume();
  app.click({eduFinish:""});
  assert.equal(record().confirmed,true);
  const date=record().completedAt;
  assert.ok(date>0);
  const home=app.html();
  assert.match(home,/id="edu-receipt"/);
  assert.doesNotMatch(home,/next module/i);
  assert.ok(home.includes((index+1)+" / 8 modules completed"));
  assert.equal(home.includes("data-edu-certificate"),index===7);
  if(index===7){
   app=start(store);
   assert.match(app.html(),/data-edu-certificate/);
   app.click(open);app.click({eduStage:"0"});
   app.click({eduTask:"learn",eduSingle:String(tasks.learn.options.findIndex(o=>!o[1]))});
   app.click({eduCheck:"learn"});
   assert.match(app.html(),/Review and try again/);
   app.click({eduHome:""});
   assert.match(app.html(),/data-edu-certificate/);
   assert.equal(record().completedAt,date);
  }
  completed++;
 }
 assert.equal(store["other-course"],"unchanged");
}
assert.equal(last.size,8);
assert.equal(checks,7200);
console.log({profiles:90,completed,checks,retries,resumes,finalModules:last.size,legacyStates:64,awardSubsets:256});
