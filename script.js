(function(){
  // Open/closed status in IST (Mon-Sat 10-14, 16-18)
  try{
    var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
    var d=now.getDay(),h=now.getHours()+now.getMinutes()/60;
    var open=d!==0&&((h>=10&&h<14)||(h>=16&&h<18));
    var el=document.getElementById('openStatus');
    if(el)el.textContent=open?'Open Now':'Closed Now';
  }catch(e){}
  var date=document.getElementById('dateInput');
  if(date){var t=new Date();date.min=t.toISOString().slice(0,10);}
  var form=document.getElementById('bookForm');
  if(form)form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var f=new FormData(form);
    var msg='Hello Royal Dental Care, I want to book an appointment.\nName: '+f.get('name')+'\nPhone: '+f.get('phone')+'\nTreatment: '+f.get('treatment')+(f.get('date')?'\nDate: '+f.get('date'):'')+'\nTime: '+f.get('time');
    window.open('https://wa.me/919980686188?text='+encodeURIComponent(msg),'_blank');
  });
})();
// luxury: reveal + counters + carousel auto-scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.card').forEach(c=>io.observe(c));
document.querySelectorAll('.count').forEach(el=>{const to=+el.dataset.to,dec=+(el.dataset.dec||0);let s=null;const step=t=>{s??=t;const p=Math.min(1,(t-s)/1400);el.textContent=(to*p).toFixed(dec);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
const car=document.getElementById('carousel');if(car)setInterval(()=>{car.scrollBy({left:400,behavior:'smooth'});if(car.scrollLeft+car.clientWidth>=car.scrollWidth-10)setTimeout(()=>car.scrollTo({left:0,behavior:'smooth'}),600)},4200);

/* Royal Assistant — free rule-based chatbot, no diagnosis/prices */
(function(){
  var WA='https://wa.me/919980686188';
  var btn=document.createElement('button');
  btn.className='rdc-chat-btn';btn.type='button';btn.textContent='💬 Ask Royal Assistant';
  btn.setAttribute('aria-label','Open clinic assistant chat');
  var box=document.createElement('div');
  box.className='rdc-chat';box.setAttribute('role','dialog');box.setAttribute('aria-label','Royal Dental Care assistant');
  box.innerHTML='<div class="rdc-head"><div><b>Royal Assistant</b><small>Royal Dental Care, Raichur</small></div><button class="rdc-close" type="button" aria-label="Close chat">×</button></div>'
    +'<div class="rdc-msgs"></div><div class="rdc-quick"></div>'
    +'<form class="rdc-form"><input type="text" placeholder="Type karein… appointment, dard, implant" aria-label="Your question" autocomplete="off"><button type="submit">Send</button></form>'
    +'<div class="rdc-note">General information only — diagnosis ke liye clinic me examination zaroori hai.</div>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var msgs=box.querySelector('.rdc-msgs'),quick=box.querySelector('.rdc-quick'),input=box.querySelector('input');
  function add(text,who){
    var d=document.createElement('div');d.className='rdc-msg '+(who==='user'?'rdc-user':'rdc-bot');
    d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d;
  }
  function waLink(label,msg){
    var d=add('','bot');var a=document.createElement('a');
    a.href=WA+'?text='+encodeURIComponent(msg);a.target='_blank';a.rel='noopener';a.textContent=label;
    d.appendChild(a);msgs.scrollTop=msgs.scrollHeight;
  }
  var ANSWERS=[
    [/appointment|book|booking|visit|aana|ana hai|time lena|slot|milna/, 'Appointment ke liye WhatsApp par message karein ya call karein: 9980686188.\nClinic hours: Mon–Sat, subah 10–2 aur shaam 4–6. Sunday closed.', 'WhatsApp par appointment book karein →','Hello Royal Dental Care, I want to book an appointment'],
    [/hour|timing|open|close|kab khul|samay|time kya|sunday|ravivar/, 'Clinic hours: Monday–Saturday, subah 10:00–2:00 aur shaam 4:00–6:00.\nSunday closed hai.'],
    [/location|address|kahan|kaha|map|direction|petla|raichur/, 'Hum yahan hain: Shop 4-2-1/1, Petla Burz, Doctors Lane, Raichur 584101.\nPage ke neeche "Visit Us" me map aur Directions button hai.'],
    [/price|cost|charge|kitna|daam|fees|fee|paisa|rate/, 'Har case alag hota hai, isliye sahi cost examination aur X-ray ke baad hi bataya ja sakta hai — main yahan price nahi de sakta.\nWhatsApp par apni problem batayein, clinic guide karega.', 'WhatsApp par poochhein →','Hello, I want to know about treatment cost'],
    [/implant|missing tooth|daant nahi|tooth nahi|gum.*screw|screw/, 'Dental implant missing tooth ka fixed replacement hota hai. Pehle examination aur X-ray/CBCT se bone check hota hai, phir plan banta hai.\nAapke case me suitable hai ya nahi, ye doctor examination ke baad batayenge.', 'Implant ke baare me WhatsApp karein →','I want to know about dental implants'],
    [/crown|cap|bridge|zirconia|toota|broken|weak tooth/, 'Crown (cap) kamzor, toote ya root-canal-treated daant ko protect karta hai. Zirconia crown strong aur natural-looking hota hai.\nKaunsa option sahi hai, examination ke baad decide hota hai.', 'Crown ke baare me WhatsApp karein →','I want to know about crowns'],
    [/root canal|rct|dard|pain|toothache|sujan|swelling|fever|bukhar/, 'Daant dard ka exact karan examination/X-ray se pata chalta hai — main yahan diagnosis nahi de sakta.\nAgar sujan, bukhar, ya muh kholne/nigalne me takleef hai to turant call karein: 9980686188.\nRoot canal hamare MDS Endodontist (Dr Karthika) karti hain.', 'Dard ke liye WhatsApp karein →','I have tooth pain and want an appointment'],
    [/clean|scaling|tartar|whiten|yellow|peela|bad breath|muh.*badbu|gums|masood/, 'Cleaning (scaling) se tartar aur stains saaf hote hain, gums healthy rehte hain. Whitening ka option bhi hai.\nGums se khoon aata hai to examination zaroori hai.', 'Cleaning ke liye WhatsApp karein →','I want teeth cleaning'],
    [/brace|aligner|tedha|straight|gap/, 'Aligners aur braces se tedhe daant seedhe hote hain. Kaunsa option aur kitna time lagega, ye age aur case par depend karta hai — examination ke baad sahi guidance milegi.', 'Aligners/braces ke baare me poochhein →','I want to know about aligners or braces'],
    [/denture|nakli daant|batti|full set/, 'Dentures comfortable aur well-fitting banaye jate hain. Kuch cases me implant-supported denture bhi option hota hai.', 'Denture ke baare me WhatsApp karein →','I want to know about dentures'],
    [/doctor|wasim|karthika|qualification|mds|bds/, 'Dr Karthika Neerughanti — MDS Conservative Dentistry & Endodontics (root canal specialist).\nDr Wasim Ali — BDS, RGUHS 2016.\nDono 2018 se practice kar rahe hain. Hindi, Kannada, Telugu, English me baat ho sakti hai.'],
    [/child|kid|bach|milk tooth|doodh/, 'Bacchon ke daant ki bhi care hoti hai. Milk tooth me dard/sujan ho to clinic dikhayein — khud se dawai na dein.', 'Bacche ke liye WhatsApp karein →','I want an appointment for my child'],
    [/pregnan|garbh/, 'Pregnancy me dental check-up important hai. Koi bhi treatment se pehle doctor ko pregnancy ke baare me zaroor batayein.', 'WhatsApp par poochhein →','I have a question about dental care in pregnancy'],
    [/whatsapp|phone|number|call|contact/, 'Call/WhatsApp: 9980686188\nLandline: 08532 451345', 'WhatsApp kholein →','Hello Royal Dental Care'],
    [/hi|hello|namaste|salam|hey/, 'Namaste! Main Royal Assistant hu. Aap appointment, timings, location ya treatment ke baare me pooch sakte hain.']
  ];
  function reply(q){
    var s=q.toLowerCase();
    for(var i=0;i<ANSWERS.length;i++){
      if(ANSWERS[i][0].test(s)){
        add(ANSWERS[i][1],'bot');
        if(ANSWERS[i][2])waLink(ANSWERS[i][2],ANSWERS[i][3]);
        return;
      }
    }
    add('Ye sawal clinic team behtar batayegi. WhatsApp par message karein — 9980686188. Ya appointment, timings, implant, dard jaisa topic likhein.','bot');
    waLink('WhatsApp par poochhein →','Hello Royal Dental Care, '+q);
  }
  ['Appointment book karna hai','Clinic timings','Location kahan hai?','Implant ki jaankari','Daant me dard hai','Price kitna hai?'].forEach(function(t){
    var b=document.createElement('button');b.type='button';b.textContent=t;
    b.onclick=function(){add(t,'user');reply(t);};
    quick.appendChild(b);
  });
  var greeted=false;
  btn.onclick=function(){
    box.classList.toggle('open');
    if(box.classList.contains('open')){
      if(!greeted){greeted=true;add('Namaste! 🙏 Main Royal Assistant hu.\nAppointment, timings, location ya treatment — kya jaanna hai?','bot');}
      input.focus();
    }
  };
  box.querySelector('.rdc-close').onclick=function(){box.classList.remove('open');};
  box.querySelector('form').addEventListener('submit',function(ev){
    ev.preventDefault();var q=input.value.trim();if(!q)return;
    add(q,'user');input.value='';setTimeout(function(){reply(q);},250);
  });
})();
