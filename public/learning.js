(function(root) {
  'use strict';
  const questions = [
    {id:'probability', title:'A forecast is 70%. The film misses the mark.', options:['The forecast was necessarily wrong.','One outcome cannot establish whether 70% estimates are reliable.','The model predicted a 70% profit.'], answer:1, explanation:'Check many comparable forecasts. Events assigned 70% should occur about seven times in ten over a sufficiently large, relevant set. One miss alone cannot establish calibration.'},
    {id:'gross', title:'A film grosses three times its production budget.', options:['Its studio earned three times its investment.','Its director generated a 200% profit.','Ticket sales exceeded the comparison mark, but profit remains unknown.'], answer:2, explanation:'Gross is ticket sales. Marketing, distribution shares, financing, and other revenue are missing. A gross/budget comparison cannot establish profit.'},
    {id:'credit', title:'A film becomes a hit just after a new studio chair arrives.', options:['Check development dates and the inherited slate before assigning credit.','The release date proves the new chair caused the hit.','The previous chair deserves all the credit.'], answer:0, explanation:'A timeline provides context, but neither timing nor a credit establishes a causal effect. Many teams, decisions, and market conditions contribute to a release.'}
  ];
  function grade(answers) {
    if(!Array.isArray(answers)||answers.length!==questions.length||answers.some(a=>!Number.isInteger(a)||a<0||a>2)) throw new RangeError('Answer all three questions with a listed choice.');
    const items=questions.map((q,i)=>({id:q.id,choice:answers[i],correct:answers[i]===q.answer}));
    return {schemaVersion:1,activity:'Hollywood Luck Lab comprehension check',purpose:'Formative reflection; not evidence of a learning effect',correct:items.filter(i=>i.correct).length,total:questions.length,items};
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={questions,grade};return;}
  root.LabLearning={questions,grade};
  const mount=document.getElementById('comprehension-check');
  let receipt=null;
  if(mount){
    mount.innerHTML=`<form id="learning-form">${questions.map((q,i)=>`<fieldset><legend>${i+1}. ${q.title}</legend>${q.options.map((o,j)=>`<label><input type="radio" name="learning-${q.id}" value="${j}" required> <span>${o}</span></label>`).join('')}</fieldset>`).join('')}<div class="learning-actions"><button class="button violet" type="submit">Check my understanding</button><button class="inline-button" type="reset">Clear my answers</button></div></form><div id="learning-result" tabindex="-1" aria-live="polite"></div><button class="button outline" id="export-learning" hidden>Download this reflection</button>`;
    const form=document.getElementById('learning-form'),result=document.getElementById('learning-result'),download=document.getElementById('export-learning');
    function clearResult(){receipt=null;result.replaceChildren();download.hidden=true;}
    form.addEventListener('change',clearResult);
    form.addEventListener('reset',clearResult);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      receipt=grade(questions.map(q=>Number(new FormData(form).get('learning-'+q.id))));
      result.innerHTML=`<h4>${receipt.correct} of ${receipt.total} distinctions identified</h4>${questions.map((q,i)=>`<p><strong>${receipt.items[i].correct?'You identified the distinction.':'Revisit this distinction.'}</strong> ${q.explanation}</p>`).join('')}<p class="small-note">This short check provides feedback. Prior knowledge and repeated attempts can affect the score. It does not establish that the lab improved learning.</p>`;
      download.hidden=false;result.focus({preventScroll:true});
    });
    download.addEventListener('click',()=>{
      if(!receipt)return;
      const url=URL.createObjectURL(new Blob([JSON.stringify(receipt,null,2)],{type:'application/json'}));
      const a=document.createElement('a');a.href=url;a.download='hollywood-luck-lab-reflection.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
  }
  const start=document.getElementById('start-tour'),tour=document.getElementById('guided-tour');
  if(start&&tour){
    const stops=[
      {target:'play',title:'Make one forecast',text:'Take the chair, choose a probability, and lock your call. Open the optional model explanation if you want more evidence.'},
      {target:'people',title:'Change the yardstick',text:'Choose a familiar name. Switch the chart between gross and gross/budget, then shuffle a five-film reel.'},
      {target:'case-files',title:'Follow the timeline',text:'Choose an executive, make an initial judgment, then reveal the next chapter. Separate appointment, development, and release.'},
      {target:'theory',title:'Name the distinction',text:'Connect the interactions to communication concepts. The optional three-question check gives feedback on probability, profit, and causal credit.'}
    ];
    let step=0;
    function show(){
      const s=stops[step];tour.hidden=false;
      tour.innerHTML=`<p class="mini-label">THE SHORT TOUR · ${step+1} OF ${stops.length}</p><h3>${s.title}</h3><p>${s.text}</p><div><button class="inline-button" id="tour-previous" ${step===0?'disabled':''}>Previous</button><button class="button violet" id="tour-next">${step===stops.length-1?'Finish tour':'Next stop →'}</button><button class="inline-button" id="tour-close">Close tour</button></div>`;
      document.getElementById('tour-previous').onclick=()=>{step--;show();};
      document.getElementById('tour-next').onclick=()=>{if(step===stops.length-1){tour.hidden=true;const heading=document.getElementById('theory-title');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}else{step++;show();}};
      document.getElementById('tour-close').onclick=()=>{tour.hidden=true;start.focus();};
      const target=document.getElementById(s.target);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      tour.querySelector('h3').setAttribute('tabindex','-1');tour.querySelector('h3').focus({preventScroll:true});
    }
    start.addEventListener('click',()=>{step=0;show();});
    tour.addEventListener('keydown',event=>{if(event.key==='Escape'){tour.hidden=true;start.focus();}});
  }
})(typeof window!=='undefined'?window:globalThis);
