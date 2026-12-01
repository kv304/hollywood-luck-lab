// Optional presentation builder. Requires the Codex bundled @oai/artifact-tool runtime.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root=process.cwd();
const runtime=process.env.LUCK_ARTIFACT_RUNTIME;
if(!runtime)throw new Error('Set LUCK_ARTIFACT_RUNTIME to the bundled @oai/artifact-tool directory.');
const {Presentation,PresentationFile}=await import(pathToFileURL(path.join(runtime,'dist/artifact_tool.mjs')));
const out=path.join(root,'artifacts/presentation-build');
await fs.mkdir(out,{recursive:true});
const deck=Presentation.create({slideSize:{width:1280,height:720}});
const palette={deep:'#271245',cream:'#fff8ed',purple:'#7550e8',coral:'#ff9478',muted:'#dac5ed',lavender:'#ede4f6'};
const scripts=[
  {title:'Hollywood Luck Lab',time:'0:00-0:35',seconds:35,text:'I chose this project because I want to combine entertainment, data science, and communication. Film reputations often come down to a hit, a flop, or a famous name. I wanted to build an experience where people make that judgment, inspect evidence, and notice what the original impression leaves out. Hollywood Luck Lab grew from my learning blog proposal into an interactive product.',source:'Project direction and implementation: README.md and DESIGN_NOTES.md. Inception reference artwork: public/assets/inception.jpg; source and rights recorded in public/assets/manifest.json. Independent educational use, no studio endorsement.'},
  {title:'One forecast, then a second look',time:'0:35-1:20',seconds:45,text:'The first interaction asks one concrete question: what chance does this film have of grossing two and a half times its production budget? A user makes a call, can open model evidence, and then sees the historical result beside the original forecast. Familiar posters provide an entry point. The sequence draws on intuitive and deliberate thinking, while optional explanations let readers choose how much detail to inspect. The score rewards probabilities across outcomes. Five familiar films cannot establish forecasting skill.',source:'Screenshot: current local forecast game, captured December 1, 2026. Course source: COMM 502 Week 3 cognition slides; Kahneman (2011), Thinking, Fast and Slow, chapter 1. Target definition and scoring: public/studio.js and methodology.html. Poster rights remain with their owners.'},
  {title:'Framing in the career explorer',time:'1:20-2:05',seconds:45,text:'The career explorer asks what happens when we change the yardstick. In this historical Tom Cruise selection, Ghost Protocol has the largest reported gross, while Top Gun has the largest gross-to-budget multiple. The records stay the same, but the metric changes what stands out. A separate shuffle draws five real credits from the same career, making selective evidence visible. That connects to availability and confirmation bias. It demonstrates selection variability, without diagnosing a person or measuring their talent or luck.',source:'Screenshot and figures: current local career explorer, TMDB 5000 historical snapshot, 30 selected Tom Cruise credits from 1983-2015. Not a complete or current filmography. Career source: public/data/people.json and research-catalog.json. Framing reference: Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different financial metrics are not equivalent formulations in a replication of that study.'},
  {title:'Theory shapes the interaction',time:'2:05-3:10',seconds:65,text:'I have organized the design around Professor Morten’s three questions. For engagement, recognition and a short challenge invite someone to begin. For interaction, the metric switch and film reel put framing and selective evidence into something the user can manipulate. For understanding, forecasts remain beside outcomes and executive files unfold chronologically. An appointment, a development decision, and a release can happen years apart. The new theory guide explains these connections after the interaction, and a three-question reflection checks probability, profit, and causal credit. These are design hypotheses. I have prepared a volunteer review, but I have not yet collected evidence of a learning benefit.',source:'Professor Morten’s A/B/C feedback supplied by the user. Course: Week 3 cognition slides; Kahneman (2011), assigned chapters 1, 14-15. Design mapping and limitations: research/theory-design-map.md. Executive source reporting is linked in each public case. No completed participant review or causal effect is claimed.'},
  {title:'Evidence and remaining uncertainty',time:'3:10-3:50',seconds:40,text:'The prototype also lets users inspect the model’s limitations. I ran a separate chronological calibration experiment, comparing unchanged probabilities with two mapping methods. At the standard target, the selected method raises the probability score from about seventy-four point nine four to seventy-five point two six. Both arms use the same frozen base model. At the harder five-times target, the result gets slightly worse. These historical test films have already appeared in the project, so I still need an external sample. The game’s existing forecasts remain unchanged.',source:'public/data/calibration-experiment.json. Fixed richer logistic C=0.1. Mapping selection: base <=2000, mapping 2001-04, validation 2005-08. Final: base <=2004, mapping 2005-08, test 2009-13 (538 films). Equal-weight decreasing projection applied to both arms. Score = 100*(1-Brier error), higher is better. Default target 2.5x: 74.93544 vs 75.26075. Calibration reference: https://scikit-learn.org/stable/modules/calibration.html. Test reuse, retrospective records, sample size, shared teams/franchises, and incomplete coverage limit interpretation.'},
  {title:'What remains',time:'3:50-4:30',seconds:40,text:'My next step is to run the prepared volunteer tasks and identify where people get confused. Can they explain probability without turning it into certainty, distinguish gross from profit, and ask for evidence before assigning executive credit? I will revise the explanations from that feedback and seek a new dated sample for model evaluation. I developed the prototype with AI assistance and documented the source and checks. The main question I want feedback on is whether the interactions make the communication concepts clear enough.',source:'research/usability-protocol.md: prepared, not yet run. Source repository: https://github.com/kv304/hollywood-luck-lab. Published overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html. At preparation time, public v0.4.0 and local work/comm502-final differ. New work remains local, as requested. AI assisted research, implementation, debugging, and tests; Karan defined questions and iterated the experience.'}
];

function text(slide,value,x,y,w,h,size=30,color=palette.deep,bold=false){
  const shape=slide.shapes.add({geometry:'textbox',name:value.split('\n')[0].slice(0,60),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
  shape.text=value;shape.text.insets=0;shape.text.style={fontFamily:'Arial',fontSize:size,color,bold};return shape;
}
function slide(bg=palette.cream){const s=deck.slides.add();s.background.fill=bg;return s;}
async function image(s,name,x,y,w,h){const bytes=await fs.readFile(path.join(root,name));s.images.add({blob:new Uint8Array(bytes),contentType:name.endsWith('.png')?'image/png':'image/jpeg',alt:path.basename(name),fit:'contain',position:{left:x,top:y,width:w,height:h}});}
function notes(s,i){s.speakerNotes.text=`${scripts[i].time} (target ${scripts[i].seconds} seconds)\n\n${scripts[i].text}\n\nSources and boundaries\n${scripts[i].source}`;}

let s=slide(palette.deep);
text(s,'Hollywood\nLuck Lab',70,155,740,230,88,palette.cream,true);
text(s,'Film judgment, evidence,\nand uncertainty',75,420,720,100,34,palette.coral);
text(s,'Karan Verma\nUSC COMM 502',75,595,630,70,24,palette.muted);
await image(s,'public/assets/inception.jpg',890,90,320,480);notes(s,0);

s=slide();text(s,scripts[1].title,65,60,1150,85,54,palette.deep,true);
await image(s,'presentation/assets/forecast.png',60,180,820,462);
text(s,'Optional evidence\nbefore the reveal',920,225,300,110,32,palette.purple,true);
text(s,'The original call\nstays beside\nthe outcome',920,400,300,150,30);
text(s,'Intuitive judgment and deliberate inspection',65,655,1140,45,26,palette.purple);notes(s,1);

s=slide(palette.lavender);text(s,scripts[2].title,65,60,1150,80,54,palette.deep,true);
await image(s,'presentation/assets/career.png',60,185,755,425);
text(s,'Largest sampled gross',865,210,350,45,25);
text(s,'Ghost Protocol',865,265,350,55,38,palette.purple,true);
text(s,'$694.7M',865,325,350,65,48,palette.deep,true);
text(s,'Highest gross / budget',865,430,350,45,25);
text(s,'Top Gun   23.8×',865,485,350,65,38,palette.purple,true);
text(s,'Selected historical credits. Gross and gross/budget emphasize different aspects.',65,645,1140,65,24);notes(s,2);

s=slide(palette.deep);text(s,scripts[3].title,65,60,1150,85,54,palette.cream,true);
const rows=[['A. Engagement','Recognition and a short challenge','An intuitive judgment opens a route to evidence'],['B. Interaction','Metric switching and selective film reels','Framing, availability, and confirmation bias'],['C. Understanding','Forecast receipts and executive year chapters','Probability, profit, and causal credit stay distinct']];
rows.forEach((r,i)=>{const y=205+i*140;text(s,r[0],70,y,320,55,34,palette.coral,true);text(s,r[1],430,y,780,55,29,palette.cream,true);text(s,r[2],430,y+58,780,70,26,palette.muted);});
text(s,'Design hypotheses. Volunteer review remains pending.',70,650,1140,45,24,palette.cream);notes(s,3);

s=slide();text(s,scripts[4].title,65,60,1150,85,54,palette.deep,true);
text(s,'Probability score out of 100 at the 2.5× mark',70,170,1140,55,31);
text(s,'Unchanged estimate',70,265,470,50,28);
text(s,'74.94',65,320,520,145,106,palette.deep,true);
text(s,'Selected sigmoid mapping',680,265,530,50,28);
text(s,'75.26',675,320,530,145,106,palette.purple,true);
text(s,'Same frozen base model. 538 historical films from 2009–2013.',70,480,1140,60,27);
text(s,'The 5× result gets slightly worse.\nThe game’s existing forecasts stay unchanged.',70,570,1140,90,29,palette.purple);notes(s,4);

s=slide(palette.deep);text(s,'What remains',65,65,1150,90,60,palette.cream,true);
[['Volunteer review','Observe where readers struggle with the prepared tasks.'],['Revisions from feedback','Use actual confusion to improve the explanations.'],['External validation','Evaluate on a new dated sample before stronger claims.']].forEach((r,i)=>{const y=205+i*135;text(s,r[0],70,y,1130,55,36,palette.coral,true);text(s,r[1],70,y+58,1130,55,29,palette.cream);});
const link=text(s,'Published demo: kv304.github.io/hollywood-luck-lab',70,630,1140,45,24,palette.muted);link.hyperlink={uri:'https://kv304.github.io/hollywood-luck-lab/portfolio.html',isExternal:true};
text(s,'Public v0.4.0. This iteration remains local.',70,679,1140,30,20,palette.muted);notes(s,5);

for(let i=0;i<deck.slides.items.length;i++){
  const preview=await deck.export({slide:deck.slides.items[i],format:'png',scale:1});
  await fs.writeFile(path.join(out,`slide-${i+1}.png`),new Uint8Array(await preview.arrayBuffer()));
}
await (await PresentationFile.exportPptx(deck)).save(path.join(out,'candidate.pptx'));
await fs.writeFile(path.join(out,'deck.json'),JSON.stringify(deck.toProto()));
const words=scripts.reduce((n,s)=>n+s.text.split(/\s+/).length,0);
await fs.writeFile(path.join(root,'presentation/talk-track.md'),`# Hollywood Luck Lab: 4 minute 30 second talk\n\nPrepared December 1, 2026. Six slides. Target 4:30 with a 30-second buffer before the professor’s five-minute maximum. ${words} spoken words. At 125 words/minute the script takes about ${(words/125).toFixed(1)} minutes before pauses. Rehearse with a timer; timing is a plan, not a measured rehearsal. Use screenshots for the main run. If you choose a live action, replace the corresponding narration rather than adding another demo.\n\n${scripts.map((s,i)=>`## ${i+1}. ${s.title} (${s.time})\n\n${s.text}\n\nSources and boundaries: ${s.source}`).join('\n\n')}\n`);
console.log(JSON.stringify({slides:deck.slides.items.length,spokenWords:words,targetSeconds:270,candidate:path.join(out,'candidate.pptx')}));
