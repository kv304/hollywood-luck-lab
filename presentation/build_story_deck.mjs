// Local continuation of the editable PowerPoint fallback after cloud save failures.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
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
const scripts=[
  {title:'Hollywood Luck Lab',time:'0:00-0:30',seconds:30,cue:'Open on the title. State the personal question before describing features.',
    text:'I have always been curious about the entertainment industry: why some films become hits, why certain people acquire reputations for success, and who gets the credit. Hollywood Luck Lab is one way of exploring that curiosity. I wanted to understand how data and communication theory can help examine the stories we hear about Hollywood. The demo follows three questions: would I back this film, what counts as success, and who deserves credit?',
    source:'Personal motivation supplied by Karan in this conversation. Project is a working USC COMM 502 prototype. Cover artwork: public/assets/avengers.jpg, original source and rights in public/assets/manifest.json.'},
  {title:'Would you back Inception?',time:'0:30-1:25',seconds:55,cue:'Demo: take the chair, make one forecast, reveal, then open “Why this forecast?” and “Rebuild this 39% estimate.” Use the slide as the offline fallback.',
    text:`Start with Inception. Recognizing the film immediately brings an opinion to mind. The game asks for a probability of clearing two and a half times production budget. Its historical outcome was about ${inception.multiple.toFixed(1)} times budget, but the model estimated ${estimate} percent. I can open the actual calculation: a synthetic reference, then learned associations for budget, genre, release information, and earlier credits. Those associations explain the number without explaining what caused the result. This sequence draws on intuitive and deliberate thinking: make an initial call, then inspect the evidence.`,
    source:'Default-target current model: richer logistic C=0.1 fitted through 2008. Source: public/data/model-audit.json, exact grouped intercept/coefficient/standardized-input reconstruction for Inception. Model reference is the training-mean feature vector, not a real movie or empirical base rate. Percentage steps depend on order. Original financial outcome: public/data/movies.json, FiveThirtyEight historical snapshot. Gross/budget is not profit. Course: COMM 502 Week 3 cognition slides and Kahneman (2011), chapter 1.'},
  {title:'What counts as a hit?',time:'1:25-2:15',seconds:50,cue:'Demo: Data room, Same question. Later films. Compare the 2.5× target, then change to 5×. The slide shows all three targets together.',
    text:`The model needs scrutiny too. I froze the existing choices and tested them on ${n} later films from 2014 and 2015. Read across each row: a higher probability score is better. At two and a half times budget, richer context scores slightly worse than giving every film the earlier overall chance. At five times budget, it scores better. Those are different questions, so their scores should not be compared directly. The evidence changes with the definition of a hit. This is a historical stress test using a different financial source, with uncertainty and incomplete coverage.`,
    source:'public/data/model-audit.json and research/later-period-protocol.md, recorded before this cohort’s first performance calculation. All models/thresholds reported in app. Original choices selected on 2005-08; main models fitted through 2008. Later cohort: 256 of 454 TMDB catalog records in 2014-15 with positive finances; 198 excluded for missing/nonpositive financial fields. Financial source changes from FiveThirtyEight to TMDB; the catalog was previously used in the career explorer. This is a later-period stress test, not a new independent source. Score=100*(1-Brier error), higher is better; yes/no cutoff=0.5. Paired richer-minus-constant score interval includes zero. No dated expert forecasts were collected and no model is promoted after this test.'},
  {title:'What makes a career look successful?',time:'2:15-3:00',seconds:45,cue:'Demo: People, Tom Cruise, switch “Chart metric” between reported gross and gross/budget. A five-film shuffle is optional if time remains.',
    text:'That raises a second question: what do we mean by success? In the selected Tom Cruise filmography, Ghost Protocol has the largest reported gross, while Top Gun has the largest gross-to-budget multiple. Changing the yardstick changes the standout. That is where framing becomes part of the interface. The five-film shuffle also makes selective evidence visible. A few familiar examples can shape a reputation. These views invite a broader look, while keeping clear that the catalog is incomplete and neither metric establishes profit or talent.',
    source:'Current TMDB career snapshot: 30 selected Tom Cruise credits, 1983-2015. Largest reported gross in this selection: Mission: Impossible - Ghost Protocol, $694.7M. Largest gross/budget: Top Gun, 23.8×. Source: public/data/people.json and research-catalog.json. Course: Week 3 availability/representativeness, confirmation bias; Kahneman (2011), assigned chapters. Tversky & Kahneman (1981), https://doi.org/10.1126/science.7455683. Different metrics are not equivalent descriptions in a framing-experiment replication. Screenshot: presentation/assets/career.png.'},
  {title:'Who gets the credit?',time:'3:00-3:55',seconds:55,cue:'Demo: use the pre-opened Rich Ross executive timeline. Point to 2011 planning, April 2012 departure, and May 2012 release.',
    text:'Then there is the story we tell about the person in charge. Rich Ross left Disney in April 2012 after John Carter. The Avengers reached theaters the following month. But Disney’s own investor presentation had discussed the Avengers production plan in February 2011. The timeline makes a simple credit-or-blame headline harder to sustain. It does not prove that an executive was unlucky or reveal what would have happened under different leadership. The design asks users to make a judgment and then inspect the chronology, distinguishing a convincing narrative from evidence of individual responsibility.',
    source:'Primary source: Disney 2011 Investor Conference transcript, February 17, 2011, pp.19-20 (Kevin Feige describes planned April production and May 2012 release): https://thewaltdisneycompany.com/app/uploads/ir/2011/events/ic/2011_Investor_Conference_Transcript_FINAL.pdf. Contemporary departure reporting with Ross/company statement, April 20, 2012: https://www.thewrap.com/rich-ross-out-walt-disney-studios-chairman-37166/. Disney May 8, 2012 earnings report discusses Avengers opening and the studio loss primarily reflecting John Carter: https://thewaltdisneycompany.com/press-releases/y12-q2-earnings/. These selected facts do not estimate Ross’s causal contribution. Portrait: public/assets/rich-ross.jpg, source D23/Disney, rights recorded in media manifest.'},
  {title:'Curiosity, with evidence',time:'3:55-4:35',seconds:40,cue:'Close with what exists and what you will learn from classmates after the presentation. Do not add a second live demonstration.',
    text:'The project brings me back to my original curiosity. Data can support an intuition, complicate it, or expose weaknesses in my own model. Communication theory helps me design how someone encounters and interprets that evidence. Familiar films invite engagement, interactive choices give the user control, and explanations make the limits visible. After this presentation, I will gather participant feedback and revise what remains confusing. A genuinely independent financial source and dated expert forecasts would let me ask stronger research questions. This is a working prototype developed with documented AI assistance.',
    source:'Implemented local prototype: v0.6.0-local on work/comm502-final. Public demo remains v0.4.0 until explicitly published. The volunteer protocol and reflection are prepared; no participant sessions or learning effect are claimed. AI assisted research, implementation, debugging, and tests; Karan shaped questions, use cases, and design iteration. Public source: https://github.com/kv304/hollywood-luck-lab. Public overview: https://kv304.github.io/hollywood-luck-lab/portfolio.html.'}
];
const deck=Presentation.create({slideSize:{width:1280,height:720}});
function text(s,value,x,y,w,h,size=30,color=palette.deep,bold=false){const sh=s.shapes.add({geometry:'textbox',name:value.split('\n')[0].slice(0,60),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});sh.text=value;sh.text.insets=0;sh.text.style={fontFamily:'Arial',fontSize:size,color,bold};return sh;}
function slide(bg=palette.cream){const s=deck.slides.add();s.background.fill=bg;return s;}
async function image(s,name,x,y,w,h){s.images.add({blob:new Uint8Array(await fs.readFile(path.join(root,name))),contentType:name.endsWith('.png')?'image/png':'image/jpeg',alt:path.basename(name),fit:'contain',position:{left:x,top:y,width:w,height:h}});}
function notes(s,i){s.speakerNotes.text=`${scripts[i].time}; target ${scripts[i].seconds} seconds\n\nDemo cue: ${scripts[i].cue}\n\n${scripts[i].text}\n\nSources and boundaries\n${scripts[i].source}`;}
function table(s,values,x,y,w,h,widths,dark=false){const t=s.tables.add({rows:values.length,columns:values[0].length,left:x,top:y,width:w,height:h,columnWidths:widths,values});t.borders.assign({fill:dark?'#70548a':'#d8c9e2',width:1});for(let r=0;r<values.length;r++)for(let c=0;c<values[0].length;c++){const cell=t.getCell(r,c);cell.fill=r===0?(dark?'#4a2d63':'#eadef4'):(dark?palette.deep:palette.cream);cell.text.style={fontFamily:'Arial',fontSize:26,color:dark?palette.cream:palette.deep,bold:r===0||c>0};}return t;}

let s=slide(palette.deep);
text(s,'Hollywood\nLuck Lab',70,145,740,230,88,palette.cream,true);
text(s,'My curiosity about entertainment,\nexplored through data and communication',75,420,740,115,31,palette.coral);
text(s,'Karan Verma\nUSC COMM 502',75,600,650,65,24,palette.muted);
await image(s,'public/assets/avengers.jpg',900,100,290,440);notes(s,0);

s=slide();text(s,scripts[1].title,65,55,1150,85,54,palette.deep,true);
await image(s,'public/assets/inception.jpg',70,170,285,427);
text(s,`${estimate}%`,430,145,220,95,76,palette.purple,true);
text(s,'Model chance of clearing 2.5× budget',650,170,560,70,27);
const labels=['Synthetic model reference','Budget and release era','Genre and language','Release timing and coverage','Earlier credited-film history'];
const pathValues=[calculation.referenceProbability,...calculation.steps.map(x=>x.after)];
table(s,[['Calculation step','Probability'],...labels.map((label,i)=>[label,Math.round(pathValues[i]*100)+'%'])],430,265,780,315,[590,190]);
text(s,`Recorded outcome\n${inception.multiple.toFixed(1)}× budget`,70,615,310,70,25,palette.purple,true);
text(s,'Intuitive judgment, then deliberate inspection\nFitted associations. Percentage steps depend on order.',430,610,780,80,24);notes(s,1);

s=slide(palette.deep);text(s,scripts[2].title,65,55,1150,90,54,palette.cream,true);
text(s,`${n} later films, 2014–2015`,70,170,1140,65,34,palette.coral,true);
table(s,[['Gross / budget mark','Same chance\nscore / 100','Richer context\nscore / 100'],...['1.0','2.5','5.0'].map(k=>[`${Number(k)}×`,(100*(1-audit.thresholds[k].evaluation.constant.brier)).toFixed(2),(100*(1-audit.thresholds[k].evaluation.richerContext.brier)).toFixed(2)])],70,255,1140,285,[600,250,290],true);
text(s,'Compare models within each row',70,570,1140,55,34,palette.coral,true);
text(s,'Higher is better. Targets and event rates differ between rows.\nSelected known finances and a different financial source limit the test.',70,640,1140,70,24,palette.muted);notes(s,2);

s=slide(palette.lavender);text(s,scripts[3].title,65,55,1150,90,54,palette.deep,true);
await image(s,'presentation/assets/career.png',60,185,755,425);
text(s,'Largest sampled gross',865,210,350,45,25);text(s,'Ghost Protocol',865,265,350,55,38,palette.purple,true);text(s,'$694.7M',865,325,350,65,48,palette.deep,true);
text(s,'Highest gross / budget',865,430,350,45,25);text(s,'Top Gun   23.8×',865,485,350,65,38,palette.purple,true);
text(s,'Framing and availability shape which evidence stands out',65,645,1140,65,26);notes(s,3);

s=slide();text(s,scripts[4].title,65,55,1150,85,56,palette.deep,true);
await image(s,'public/assets/rich-ross.jpg',65,245,285,185);
text(s,'Rich Ross',75,470,300,55,34,palette.purple,true);text(s,'Walt Disney Studios',75,530,310,60,25);
table(s,[['Date','The record'],['Feb 2011','Marvel discusses the Avengers production plan'],['Apr 2012','Ross steps down after John Carter'],['May 2012','The Avengers reaches theaters']],390,200,820,330,[190,630]);
text(s,'A release date leaves the development story out',390,575,820,80,32,palette.purple,true);
text(s,'Chronology provides context. Individual causal credit remains unresolved.',65,660,1150,45,24);notes(s,4);

s=slide(palette.deep);text(s,scripts[5].title,65,60,1150,90,58,palette.cream,true);
text(s,'What story does the\nevidence support?',70,200,1130,170,66,palette.coral,true);
text(s,'After the presentation: participant feedback and revisions\nNext research: an independent source and dated expert forecasts',75,420,1120,125,29,palette.cream);
const link=text(s,'Published demo: kv304.github.io/hollywood-luck-lab',75,605,1120,45,24,palette.muted);link.hyperlink={uri:'https://kv304.github.io/hollywood-luck-lab/portfolio.html',isExternal:true};
text(s,'Public v0.4.0. The current modeling and story iteration remains local.',75,663,1120,40,22,palette.muted);notes(s,5);

for(let i=0;i<deck.slides.items.length;i++){const png=await deck.export({slide:deck.slides.items[i],format:'png',scale:1});await fs.writeFile(path.join(output,`slide-${i+1}.png`),new Uint8Array(await png.arrayBuffer()));}
await (await PresentationFile.exportPptx(deck)).save(path.join(output,'candidate.pptx'));
const words=scripts.reduce((n,s)=>n+s.text.split(/\s+/).length,0);
await fs.writeFile(path.join(root,'presentation/story-talk-track.md'),`# Hollywood Luck Lab: curiosity, evidence, and interpretation\n\nSix slides. Target 4:35 including transitions, with a 25-second buffer. ${words} spoken words (about ${(words/125).toFixed(1)} minutes at 125 words/minute before pauses). Rehearse aloud with a timer. Each demo action replaces its screenshot walkthrough; do not narrate both. Participant feedback follows the presentation.\n\n${scripts.map((s,i)=>`## ${i+1}. ${s.title} (${s.time})\n\nDemo cue: ${s.cue}\n\n${s.text}\n\nSources and boundaries: ${s.source}`).join('\n\n')}\n`);
await fs.writeFile(path.join(output,'story-metadata.json'),JSON.stringify({slides:6,spokenWords:words,targetSeconds:275,tableSlides:[2,3,5],sourceAuditSha256:audit.protocolSha256},null,2));
console.log(JSON.stringify({slides:6,spokenWords:words,targetSeconds:275,candidate:path.join(output,'candidate.pptx')}));
