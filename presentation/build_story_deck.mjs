// Local continuation of the editable PowerPoint fallback after cloud save failures.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {addTheoryReference} from './add_theory_reference.mjs';
const root=process.cwd(),runtime=process.env.LUCK_ARTIFACT_RUNTIME;
if(!runtime)throw new Error('Set LUCK_ARTIFACT_RUNTIME to the bundled @oai/artifact-tool package.');
const {Presentation,PresentationFile}=await import(pathToFileURL(path.join(runtime,'dist/artifact_tool.mjs')));
const output=path.join(root,'artifacts/story-presentation-build');await fs.mkdir(output,{recursive:true});
const audit=JSON.parse(await fs.readFile(path.join(root,'public/data/model-audit.json'),'utf8'));
const game=JSON.parse(await fs.readFile(path.join(root,'public/data/movies.json'),'utf8'));
const inception=game.find(r=>r.title==='Inception'),calculation=audit.explanations[inception.id];
const estimate=Math.round(100*calculation.displayedProbability),n=audit.cohort.n;
const result=audit.thresholds['2.5'].evaluation;
const scores=Object.fromEntries(Object.entries(result).map(([k,v])=>[k,(100*(1-v.brier)).toFixed(2)]));
const correct=Object.fromEntries(Object.entries(result).map(([k,v])=>[k,Math.round(v.accuracy*n)]));
const palette={deep:'#271245',cream:'#fff8ed',purple:'#7550e8',coral:'#ff9478',muted:'#dac5ed',lavender:'#ede4f6'};
const scripts=JSON.parse(await fs.readFile(path.join(root,'presentation/rehearsal-script.json'),'utf8'));
const deck=Presentation.create({slideSize:{width:1280,height:720}});
function text(s,value,x,y,w,h,size=30,color=palette.deep,bold=false){const sh=s.shapes.add({geometry:'textbox',name:value.split('\n')[0].slice(0,60),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});sh.text=value;sh.text.insets=0;sh.text.style={fontFamily:'Arial',fontSize:size,color,bold};return sh;}
function slide(bg=palette.cream){const s=deck.slides.add();s.background.fill=bg;return s;}
async function image(s,name,x,y,w,h){s.images.add({blob:new Uint8Array(await fs.readFile(path.join(root,name))),contentType:name.endsWith('.png')?'image/png':'image/jpeg',alt:path.basename(name),fit:'contain',position:{left:x,top:y,width:w,height:h}});}
function notes(s,i){s.speakerNotes.text=`${scripts[i].time}; target ${scripts[i].seconds} seconds\n\nDemo cue: ${scripts[i].cue}\n\n${scripts[i].text}\n\nSources and boundaries\n${scripts[i].source}${scripts[i].presenterNotes?`\n\nSupporting presenter notes — Q&A only\n${scripts[i].presenterNotes}`:``}`;}
function table(s,values,x,y,w,h,widths,dark=false){const t=s.tables.add({rows:values.length,columns:values[0].length,left:x,top:y,width:w,height:h,columnWidths:widths,values});t.borders.assign({fill:dark?'#70548a':'#d8c9e2',width:1});for(let r=0;r<values.length;r++)for(let c=0;c<values[0].length;c++){const cell=t.getCell(r,c);cell.fill=r===0?(dark?'#4a2d63':'#eadef4'):(dark?palette.deep:palette.cream);cell.text.style={fontFamily:'Arial',fontSize:26,color:dark?palette.cream:palette.deep,bold:r===0||c>0};}return t;}

let s=slide(palette.deep);
text(s,'HOLLYWOOD LUCK LAB',70,50,1140,55,30,palette.muted,true);
text(s,'Fired before\nthe hits arrived',65,145,565,170,60,palette.cream,true);
text(s,'Mark Canton · Sony\nDismissed in 1996',70,345,530,85,30,palette.coral);
text(s,'Over $1.1B',70,460,530,85,66,palette.cream,true);
text(s,'Combined worldwide gross of three films\nalready in the pipeline',75,555,550,75,25,palette.muted);
for (const [file,label,x] of [['jerry-maguire','Jerry Maguire\n1996',650],['men-in-black','Men in Black\n1997',845],['air-force-one','Air Force One\n1997',1040]]) {
  await image(s,`presentation/assets/${file}.jpg`,x,185,175,265);
  text(s,label,x,475,180,85,25,palette.cream,true);
}
text(s,'Karan Verma · USC COMM 502    |    Selected historical example; gross is not profit',75,660,1140,40,23,palette.muted);notes(s,0);

s=slide();text(s,scripts[1].title,65,55,1150,85,54,palette.deep,true);
await image(s,'public/assets/inception.jpg',70,170,285,427);
text(s,`${estimate}%`,430,145,220,95,76,palette.purple,true);
text(s,'Model chance of clearing 2.5× budget',650,170,560,70,27);
const labels=['Synthetic model reference','Budget and release era','Genre and language','Release timing and coverage','Earlier credited-film history'];
const pathValues=[calculation.referenceProbability,...calculation.steps.map(x=>x.after)];
table(s,[['Calculation step','Probability'],...labels.map((label,i)=>[label,Math.round(pathValues[i]*100)+'%'])],430,265,780,315,[590,190]);
text(s,`Recorded outcome\n${inception.multiple.toFixed(1)}× budget`,70,615,310,70,25,palette.purple,true);
text(s,'A. Engage: recognition and intuitive judgment\nFitted associations. Percentage steps depend on order.',430,610,780,80,24);notes(s,1);

s=slide(palette.deep);text(s,scripts[2].title,65,55,1150,90,54,palette.cream,true);
text(s,`${n} later films, 2014–2015`,70,170,1140,65,34,palette.coral,true);
table(s,[['Gross / budget mark','Same chance\nscore / 100','Richer context\nscore / 100'],...['1.0','2.5','5.0'].map(k=>[`${Number(k)}×`,(100*(1-audit.thresholds[k].evaluation.constant.brier)).toFixed(2),(100*(1-audit.thresholds[k].evaluation.richerContext.brier)).toFixed(2)])],70,255,1140,285,[600,250,290],true);
text(s,'Compare models within each row',70,570,1140,55,34,palette.coral,true);
text(s,'Higher is better. Targets and event rates differ between rows.\nSelected known finances and a different financial source limit the test.',70,640,1140,70,24,palette.muted);notes(s,2);

s=slide(palette.lavender);text(s,scripts[3].title,65,55,1150,90,54,palette.deep,true);
await image(s,'presentation/assets/career.png',60,185,755,425);
text(s,'Largest sampled gross',865,210,350,45,25);text(s,'Ghost Protocol',865,265,350,55,38,palette.purple,true);text(s,'$694.7M',865,325,350,65,48,palette.deep,true);
text(s,'Highest gross / budget',865,430,350,45,25);text(s,'Top Gun   23.8×',865,485,350,65,38,palette.purple,true);
text(s,'B. Interact: framing, availability, and selective evidence',65,645,1140,65,26);notes(s,3);

s=slide();text(s,scripts[4].title,65,55,1150,85,56,palette.deep,true);
await image(s,'public/assets/rich-ross.jpg',65,245,285,185);
text(s,'Rich Ross',75,470,300,55,34,palette.purple,true);text(s,'Walt Disney Studios',75,530,310,60,25);
table(s,[['Date','The record'],['Feb 2011','Marvel discusses the Avengers production plan'],['Apr 2012','Ross steps down after John Carter'],['May 2012','The Avengers reaches theaters']],390,200,820,330,[190,630]);
text(s,'A release date leaves the development story out',390,575,820,80,32,palette.purple,true);
text(s,'C. Understand: separate timing from causal responsibility',65,660,1150,45,24);notes(s,4);

s=slide(palette.deep);text(s,scripts[5].title,65,60,1150,90,58,palette.cream,true);
text(s,'What story does the\nevidence support?',70,200,1130,170,66,palette.coral,true);
text(s,'After class: participant feedback and revisions\nNext: newer, independently sourced data\nLater: lock forecasts before release for fair comparisons',75,420,1120,125,29,palette.cream);
const link=text(s,'Published demo: kv304.github.io/hollywood-luck-lab',75,605,1120,45,24,palette.muted);link.hyperlink={uri:'https://kv304.github.io/hollywood-luck-lab/portfolio.html',isExternal:true};
text(s,'Public v0.4.0. The current modeling and story iteration remains local.',75,663,1120,40,22,palette.muted);notes(s,5);

const theoryReference=JSON.parse(await fs.readFile(path.join(root,'presentation/theory-reference-slide.json'),'utf8'));
addTheoryReference(deck,theoryReference);

for(let i=0;i<deck.slides.items.length;i++){const png=await deck.export({slide:deck.slides.items[i],format:'png',scale:1});await fs.writeFile(path.join(output,`slide-${i+1}.png`),new Uint8Array(await png.arrayBuffer()));}
await (await PresentationFile.exportPptx(deck)).save(path.join(output,'candidate.pptx'));
const words=scripts.reduce((n,s)=>n+s.text.split(/\s+/).length,0);
await fs.writeFile(path.join(root,'presentation/story-talk-track.md'),`# Hollywood Luck Lab: curiosity, evidence, and interpretation\n\nSix timed scenes plus a Q&A reference slide. Target 4:40 including transitions, with a 20-second buffer. ${words} spoken words (about ${(words/125).toFixed(1)} minutes at 125 words/minute before pauses). Rehearse aloud with a timer. Each demo action replaces its screenshot walkthrough; do not narrate both. Participant feedback follows the presentation.\n\n${scripts.map((s,i)=>`## ${i+1}. ${s.title} (${s.time})\n\nDemo cue: ${s.cue}\n\n${s.text}\n\nSources and boundaries: ${s.source}${s.presenterNotes?`\n\n### Supporting presenter notes — Q&A only\n\n${s.presenterNotes}`:``}`).join('\n\n')}\n`);
await fs.writeFile(path.join(root,'presentation/rehearsal-script.md'),`# Hollywood Luck Lab: speaking script\n\n${words} spoken words. Six scenes, led by the live demo with slides as a fallback. Target 4:40 including actions and short laugh pauses. Rehearse with a timer. Only the paragraphs below are spoken; bracketed cues are stage directions. Use one prepared action per scene or its slide fallback.\n\n${scripts.map((s,i)=>`## ${i+1}. ${s.title} (${s.time})\n\n[${s.cue}]\n\n${s.text}`).join('\n\n')}\n`);
await fs.writeFile(path.join(output,'story-metadata.json'),JSON.stringify({slides:deck.slides.items.length,timedSlides:6,spokenWords:words,targetSeconds:280,tableSlides:[2,3,5,7],sourceAuditSha256:audit.protocolSha256},null,2));
console.log(JSON.stringify({slides:deck.slides.items.length,timedSlides:6,spokenWords:words,targetSeconds:280,candidate:path.join(output,'candidate.pptx')}));
