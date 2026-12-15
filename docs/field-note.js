import {orderFor,rng,clockTime} from './math-rules.mjs';
import {escapeText} from './icons.js';
import {notebook3D,keyboard} from './extra-3d.js';

const activities=['cookie','penguin','apple','pizza','boxes','shop','array','bridge','rocket','clock'];
function placeValue(draw){
  const h=draw(1,8),t=draw(0,9),o=draw(1,9);
  return {note:`The map code has ${h} hundreds, ${t} tens and ${o} ones. Enter the code.`,answer:h*100+t*10+o,
    why:`${h} hundreds + ${t} tens + ${o} ones = ${h*100+t*10+o}.`,hints:['Write the hundreds digit first.','The tens digit sits in the middle.']};
}
function comparison(draw) {
  const a=draw(2,9),b=a+draw(2,8);
  return {note:`Owl found ${b} shells. Pip found ${a}. How many more did Owl find?`,answer:b-a,
    why:`${b} − ${a} = ${b-a}. Owl found ${b-a} more shells.`,hints:['Think of the extra shells.','Count up from the smaller number to the larger one.']};
}
export function fieldProblem(context) {
  const draw=rng('field-note'+context.seed),grade=context.grade||2;
  if(!context.source && draw(0,4)===0) return grade>=3&&draw(0,1)?placeValue(draw):comparison(draw);
  const id=activities.includes(context.source)?context.source:activities[draw(0,activities.length-1)];
  const o=orderFor(id,context);
  if(id==='cookie'||id==='array'){
    if(o.level>=4 && draw(0,2)===0) {
      return {note:`Pip has ${o.total} stamps in equal rows. There are ${o.each} stamps in each row. How many rows did he make?`,
        answer:o.groups,why:`${o.groups} × ${o.each} = ${o.total}, so the missing factor is ${o.groups}.`,
        hints:['Imagine covering the stamps one full row at a time.',`Count in steps of ${o.each} until you reach ${o.total}.`]};
    }
    if(draw(0,1))return {note:`There ${o.groups===1?'is 1 tray':'are '+o.groups+' trays'} of seedlings. Each tray holds ${o.each}. How many seedlings go in the garden?`,
      answer:o.total,why:`${o.groups} × ${o.each} = ${o.total} seedlings.`,hints:['Every tray holds an equal group.',`Add ${o.each} once for each of the ${o.groups} trays.`]};
  }
  if(id==='penguin'&&draw(0,1))return {note:`Divide ${o.total} postcards equally among ${o.groups} explorers. How many does each explorer get?`,
    answer:o.each,why:`${o.total} ÷ ${o.groups} = ${o.each} postcards per explorer.`,hints:['Make one equal pile per explorer.',`What number times ${o.groups} makes ${o.total}?`]};
  if(id==='boxes'&&o.rest>0&&draw(0,1))return {note:`Pack ${o.stock} jars into boxes of ${o.each}. After all the full boxes are packed, how many jars are left over?`,
    answer:o.rest,why:`${o.groups} full boxes hold ${o.total} jars. ${o.stock} − ${o.total} = ${o.rest} left over.`,
    hints:['Only count the jars that do not fit in a full box.',`Count by ${o.each}s to find the nearest full group below ${o.stock}.`]};
  if(id==='clock') {
    const duration=o.elapsed||o.step*draw(1,2), end=(o.start+duration)%720;
    return {note:`The ferry leaves at ${clockTime(o.start)}. The next stop is at ${clockTime(end)}. How many minutes pass?`,
      answer:duration,why:`Count forward from ${clockTime(o.start)} to ${clockTime(end)}. The trip lasts ${duration} minutes.`,
      hints:['First count to the next hour if the trip crosses it.','Count minutes forward in groups of five.']};
  }
  if(id==='bridge'||id==='rocket')return {note:o.note,answer:o.noteGoal,
    why:`Start with the goal, then subtract what is already there. ${o.goal} − ${o.pieces[0]} = ${o.noteGoal}.`,hints:o.hints};
  return {note:o.note,answer:o.goal,why:o.explanation,hints:o.hints};
}
export function fieldCheck(ctx) {
  const q=fieldProblem(ctx);
  ctx.hint(n=>q.hints[Math.max(0,Math.min((n||1)-1,q.hints.length-1))]);
  ctx.root.innerHTML='<form class="fieldcheck"><h2>One for your notebook</h2><p>'+escapeText(q.note)+'</p><label class="sr-only" for="note-answer">Your answer</label><input class="check-input" id="note-answer" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" required><button class="primary-btn">Save answer</button></form>';
  const box=ctx.root.querySelector('input');
  box.value=ctx.draft.entry||'';
  box.oninput=()=>ctx.save({entry:box.value});
  ctx.root.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    if(!/^\d{1,6}$/.test(box.value.trim()))return;
    if(Number(box.value)===q.answer)ctx.complete(q.why);
    else{ctx.mistake('Take a second look at what the story asks you to find.');box.select();}
  };
  ctx.stage?.draw(s=>notebook3D(s,q,box));
  ctx.say(q.note);
  return keyboard(ctx);
}
