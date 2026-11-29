import test from 'node:test';
import assert from 'node:assert/strict';
import {getDaily,getWeekly,dayKey,weekKey,dailySlot,weeklySlot,completeDailyStop,dailyReport,updateDailySettings,dailySettings,resetToday,resetCalendarLearning} from '../docs/daily4.js';
import {missions} from '../docs/catalog.js';

const noon=(day=23,h=12)=>new Date(2026,10,day,h);
const make=()=>({uid:'river',stars:0,lifetimeStars:0,grades:{math:2,english:2,science:2},records:{},paused:{},recentIds:[],independent:true,adaptive:true,wordWeight:40,arithmeticWeight:40,lastSkills:[]});
let serial=0;
function complete(p,s,now=noon()) {
  assert.ok(s);
  const r={...s,completed:true,uid:'round-'+ ++serial};
  p.round=r;p.recentIds.push(r.uid);
  return {r,fun:completeDailyStop(p,r,now)};
}
const settings=(p,x)=>assert.equal(updateDailySettings(p,{...dailySettings(p),...x},noon()),true);
const finishDaily=(p,now=noon())=>{
  const events=[];
  for(let i=0;i<30;i++){
    const item=dailySlot(p,getDaily(p,now).next,now);
    if(!item)break;
    events.push(complete(p,item,now));
  }
  return events;
};
test('local days, Monday project boundary, date stability and a new host tomorrow',()=>{
  assert.equal(dayKey(noon(29,23)),'2026-11-29');assert.equal(weekKey(noon(29,23)),'2026-11-23');
  assert.equal(weekKey(noon(30,0)),'2026-11-30');
  const p=make(),a=getDaily(p,noon());
  const restored=JSON.parse(JSON.stringify(p));
  assert.deepEqual(getDaily(restored,noon(23,23)),a);
  const b=getDaily(restored,noon(24,0));
  assert.notEqual(b.title,a.title);
  assert.deepEqual(dailyReport(restored,noon(24)).days.map(s=>s.date),['2026-11-24','2026-11-23']);
});
test('every scheduled minute belongs to an enabled subject and a real themed task',()=>{
  const weights=[{math:40,science:25,english:25,logic:10},{math:0,science:0,english:100,logic:0},{math:100,science:0,english:0,logic:0},{math:0,science:50,english:0,logic:50}];
  for(const weight of weights)for(const duration of [10,15,20,30,45])for(let day=0;day<12;day++)for(const option of [true,false]){
    const p=make();p.uid='explorer-'+day;
    settings(p,{duration,weights:weight,factors:option,wordProblems:option,stories:option});
    const plan=getDaily(p,noon(1+day));
    assert.equal(plan.stops.reduce((n,s)=>n+s.minutes,0),duration);
    const ids=new Set(plan.stops.map(s=>s.id));assert.equal(ids.size,plan.stops.length);
    for(const stop of plan.stops){
      assert.ok(Object.hasOwn(missions,stop.id));assert.ok(stop.line);assert.ok(stop.minutes>=1);
      assert.ok(weight[stop.subject]>0);
      if(!option){
        assert.ok(!['cookie','penguin','array','boxes','check'].includes(stop.id));
        assert.ok(!['story','nonfiction','gardenbook','marsbook','reefbook','bakerybook'].includes(stop.id));
        if(stop.subject==='math')assert.notEqual(missions[stop.id].type,'story');
      }
    }
    for(const [sub,pct] of Object.entries(weight)){
      const actual=plan.stops.filter(s=>s.subject===sub).reduce((n,s)=>n+s.minutes,0);
      assert.ok(Math.abs(actual-duration*pct/100)<=1);
    }
  }
});
test('completion uses the seeded slot, persists between sessions and credits each reward once',()=>{
  const p=make(),d=getDaily(p,noon()),start=dailySlot(p,0,noon());
  assert.ok(start);assert.equal(dailySlot(p,1,noon()),null);
  assert.equal(completeDailyStop(p,{...start,completed:true,uid:'other'},noon()).dailyProgress,false);
  const {r}=complete(p,start);
  assert.equal(completeDailyStop(p,r,noon()).dailyProgress,false);
  const p2=JSON.parse(JSON.stringify(p));assert.equal(getDaily(p2,noon()).next,1);
  const events=finishDaily(p2);assert.equal(events.at(-1).fun.completedDaily,true);
  assert.equal(events.at(-1).fun.bonus>=100,true);assert.ok(p2.projectItems.includes(d.item));
  assert.equal(dailyReport(p2,noon()).days[0].bonus,100);
  const stars=p2.stars;
  assert.equal(completeDailyStop(p2,events.at(-1).r,noon()).bonus,0);assert.equal(p2.stars,stars);
  resetToday(p2,noon());assert.equal(getDaily(p2,noon()).done,0);finishDaily(p2);
  assert.equal(p2.stars,stars);assert.equal(p2.lifetimeStars,stars);
});
test('late completion cannot claim yesterday; rest and vacation preserve rewards and partial work',()=>{
  const p=make(),s=dailySlot(p,0,noon());p.stars=78;p.lifetimeStars=78;complete(p,s);
  const late=dailySlot(p,1,noon());assert.equal(complete(p,late,noon(24)).fun.dailyProgress,false);
  assert.equal(p.stars,78);assert.equal(dailyReport(p,noon(24)).days.find(x=>x.date===dayKey(noon())).done,1);
  settings(p,{vacation:true});assert.equal(dailySlot(p,0,noon(24)),null);
  settings(p,{vacation:false,restDays:[noon(24).getDay()]});assert.equal(dailySlot(p,0,noon(24)),null);
  settings(p,{restDays:[]});assert.ok(dailySlot(p,0,noon(24)));assert.equal(p.stars,78);
});
test('parents can tune a new plan, protect an unfinished round and disable the day bonus',()=>{
  const p=make();let d=getDaily(p,noon());
  settings(p,{duration:15,weights:{math:0,science:100,english:0,logic:0}});d=getDaily(p,noon());assert.equal(d.duration,15);
  p.round={...dailySlot(p,0,noon()),uid:'in-progress',draft:{stage:2}};
  settings(p,{duration:45,bonus:false});assert.deepEqual(getDaily(p,noon()).stops,d.stops);
  const events=finishDaily(p);assert.equal(events.at(-1).fun.completedDaily,true);assert.equal(calendarClaim(p),0);
  assert.equal(p.projectItems?.includes(d.item)||false,false);
  assert.equal(updateDailySettings(p,{...dailySettings(p),weights:{math:60,science:60,english:0,logic:0}}),false);
  function calendarClaim(player){return player.learningCalendar.dayClaims[d.date];}
});
test('weekly project allows makeup in any order and survives ordinary rest days and learning resets',()=>{
  const p=make();settings(p,{goal:4,restDays:[0,6]});
  const w=getWeekly(p,noon());assert.equal(w.stops.length,4);
  for(const i of [3,1,2,0])assert.equal(complete(p,weeklySlot(p,i,noon(28)),noon(28)).fun.completedWeekly,i===0);
  assert.equal(p.stars,250);assert.equal(p.lifetimeStars,250);assert.ok(p.projectItems.includes(w.item));
  assert.equal(weeklySlot(p,0,noon(28)),null);assert.equal(dailyReport(p,noon(28)).weeks[0].done,4);
  resetCalendarLearning(p);
  for(const i of [0,1,2,3])complete(p,weeklySlot(p,i,noon(29)),noon(29));
  assert.equal(p.stars,250);assert.equal(getWeekly(p,noon(30)).done,0);
});
test('one matching daily stop can advance the current project; a stale slot and unrelated practice cannot',()=>{
  const p=make(),w=getWeekly(p,noon());
  let matched=false;
  for(let day=23;day<30&&!matched;day++){
    const now=noon(day),d=getDaily(p,now);
    for(let i=0;i<d.stops.length;i++){
      const s=dailySlot(p,i,now);
      const {fun}=complete(p,s,now);
      if(w.stops.some(task=>task.id===s.id)){assert.equal(fun.weeklyProgress,true);matched=true;break;}
    }
  }
  assert.ok(matched);
  const unrelated=make(),id=getWeekly(unrelated,noon()).stops[0].id;
  assert.equal(complete(unrelated,{id,slot:'solo:'+id}).fun.weeklyProgress,false);
});
