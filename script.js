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


/* Royal Assistant — free rule-based chatbot, 4 languages, no diagnosis/prices */
(function(){
  var WA='https://wa.me/919980686188';
  var lang='hi';
  var UI={
    en:{btn:'💬 Ask Royal Assistant',greet:'Hello! 🙏 I am Royal Assistant.\nAsk about appointment, timings, location or treatments.',ph:'Type… appointment, pain, implant',note:'General information only — diagnosis needs a clinic examination.',fallback:'Our clinic team can answer this better. Message us on WhatsApp — 9980686188. Or ask about appointment, timings, implant, pain.',wa:'Ask on WhatsApp →',quick:['Book an appointment','Clinic timings','Where is the clinic?','Implant information','I have tooth pain','What is the price?']},
    hi:{btn:'💬 Royal Assistant se poochhein',greet:'Namaste! 🙏 Main Royal Assistant hu.\nAppointment, timings, location ya treatment — kya jaanna hai?',ph:'Type karein… appointment, dard, implant',note:'General information only — diagnosis ke liye clinic me examination zaroori hai.',fallback:'Ye sawal clinic team behtar batayegi. WhatsApp par message karein — 9980686188. Ya appointment, timings, implant, dard jaisa topic likhein.',wa:'WhatsApp par poochhein →',quick:['Appointment book karna hai','Clinic timings','Location kahan hai?','Implant ki jaankari','Daant me dard hai','Price kitna hai?']},
    kn:{btn:'💬 Royal Assistant ಕೇಳಿ',greet:'ನಮಸ್ಕಾರ! 🙏 ನಾನು Royal Assistant.\nAppointment, ಸಮಯ, ಸ್ಥಳ ಅಥವಾ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ಕೇಳಿ.',ph:'ಬರೆಯಿರಿ… appointment, ನೋವು, implant',note:'ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ — ರೋಗನಿರ್ಣಯಕ್ಕೆ ಕ್ಲಿನಿಕ್ ಪರೀಕ್ಷೆ ಬೇಕು.',fallback:'ಇದನ್ನು ನಮ್ಮ ಕ್ಲಿನಿಕ್ ತಂಡ ಉತ್ತಮವಾಗಿ ಹೇಳುತ್ತದೆ. WhatsApp ಮಾಡಿ — 9980686188. ಅಥವಾ appointment, ಸಮಯ, implant, ನೋವು ಬಗ್ಗೆ ಕೇಳಿ.',wa:'WhatsApp ನಲ್ಲಿ ಕೇಳಿ →',quick:['Appointment ಬುಕ್ ಮಾಡಬೇಕು','Clinic ಸಮಯ','Clinic ಎಲ್ಲಿದೆ?','Implant ಮಾಹಿತಿ','ಹಲ್ಲು ನೋವು ಇದೆ','ಬೆಲೆ ಎಷ್ಟು?']},
    te:{btn:'💬 Royal Assistant ని అడగండి',greet:'నమస్కారం! 🙏 నేను Royal Assistant.\nAppointment, సమయం, స్థలం లేదా చికిత్స గురించి అడగండి.',ph:'రాయండి… appointment, నొప్పి, implant',note:'సాధారణ సమాచారం మాత్రమే — నిర్ధారణకు క్లినిక్ పరీక్ష అవసరం.',fallback:'దీనిని మా క్లినిక్ టీమ్ బాగా చెబుతుంది. WhatsApp చేయండి — 9980686188. లేదా appointment, సమయం, implant, నొప్పి గురించి అడగండి.',wa:'WhatsApp లో అడగండి →',quick:['Appointment బుక్ చేయాలి','Clinic సమయం','Clinic ఎక్కడ ఉంది?','Implant సమాచారం','పంటి నొప్పి ఉంది','ధర ఎంత?']}
  };
  var T=[
   {re:/appointment|book|booking|slot|visit|aana|milna|अपॉइंटमेंट|ಬುಕ್|ಅಪಾಯಿಂಟ್ಮೆಂಟ್|బుక్|అపాయింట్మెంట్/i,wa:'Hello Royal Dental Care, I want to book an appointment',a:{
     en:'To book, message on WhatsApp or call 9980686188.\nHours: Mon–Sat, 10am–2pm and 4–6pm. Sunday closed.',
     hi:'Appointment ke liye WhatsApp karein ya call karein: 9980686188.\nHours: Mon–Sat, subah 10–2 aur shaam 4–6. Sunday closed.',
     kn:'Appointment ಗೆ WhatsApp ಮಾಡಿ ಅಥವಾ ಕರೆ ಮಾಡಿ: 9980686188.\nಸಮಯ: ಸೋಮ–ಶನಿ, ಬೆಳಿಗ್ಗೆ 10–2 ಮತ್ತು ಸಂಜೆ 4–6. ಭಾನುವಾರ ರಜೆ.',
     te:'Appointment కోసం WhatsApp చేయండి లేదా కాల్ చేయండి: 9980686188.\nసమయం: సోమ–శని, ఉదయం 10–2 మరియు సాయంత్రం 4–6. ఆదివారం సెలవు.'}},
   {re:/hour|timing|open|close|kab khul|samay|sunday|ravivar|समय|ತೆರೆ|ಸಮಯ|ಭಾನುವಾರ|సమయం|ఆదివారం/i,a:{
     en:'Clinic hours: Monday–Saturday, 10:00am–2:00pm and 4:00–6:00pm.\nSunday closed.',
     hi:'Clinic hours: Monday–Saturday, subah 10:00–2:00 aur shaam 4:00–6:00.\nSunday closed hai.',
     kn:'Clinic ಸಮಯ: ಸೋಮವಾರ–ಶನಿವಾರ, ಬೆಳಿಗ್ಗೆ 10:00–2:00 ಮತ್ತು ಸಂಜೆ 4:00–6:00.\nಭಾನುವಾರ ರಜೆ.',
     te:'Clinic సమయం: సోమవారం–శనివారం, ఉదయం 10:00–2:00 మరియు సాయంత్రం 4:00–6:00.\nఆదివారం సెలవు.'}},
   {re:/location|address|kahan|kaha|map|direction|petla|पता|ಎಲ್ಲಿ|ವಿಳಾಸ|ಎಲ್ಲಿದೆ|ఎక్కడ|చిరునామా/i,a:{
     en:'We are at: Shop 4-2-1/1, Petla Burz, Doctors Lane, Raichur 584101.\nSee the map and Directions button in "Visit Us" below.',
     hi:'Hum yahan hain: Shop 4-2-1/1, Petla Burz, Doctors Lane, Raichur 584101.\nNeeche "Visit Us" me map aur Directions button hai.',
     kn:'ನಾವು ಇಲ್ಲಿದ್ದೇವೆ: Shop 4-2-1/1, Petla Burz, Doctors Lane, Raichur 584101.\nಕೆಳಗೆ "Visit Us" ನಲ್ಲಿ map ಮತ್ತು Directions ಇದೆ.',
     te:'మేము ఇక్కడ ఉన్నాము: Shop 4-2-1/1, Petla Burz, Doctors Lane, Raichur 584101.\nకింద "Visit Us" లో map మరియు Directions ఉన్నాయి.'}},
   {re:/price|cost|charge|kitna|daam|fees|fee|paisa|rate|कीमत|ಬೆಲೆ|ಎಷ್ಟು|ధర|ఎంత/i,wa:'Hello, I want to know about treatment cost',a:{
     en:'Every case is different, so the correct cost can only be told after examination and X-ray — I cannot give prices here.\nMessage us on WhatsApp and the clinic will guide you.',
     hi:'Har case alag hota hai, sahi cost examination aur X-ray ke baad hi bataya ja sakta hai — main yahan price nahi de sakta.\nWhatsApp par batayein, clinic guide karega.',
     kn:'ಪ್ರತಿ case ಬೇರೆ, ಸರಿಯಾದ ವೆಚ್ಚ ಪರೀಕ್ಷೆ ಮತ್ತು X-ray ನಂತರವೇ ಹೇಳಬಹುದು — ನಾನು ಇಲ್ಲಿ ಬೆಲೆ ಹೇಳಲಾರೆ.\nWhatsApp ಮಾಡಿ, ಕ್ಲಿನಿಕ್ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.',
     te:'ప్రతి case వేరు, సరైన ఖర్చు పరీక్ష మరియు X-ray తర్వాతే చెప్పగలం — నేను ఇక్కడ ధర చెప్పలేను.\nWhatsApp చేయండి, క్లినిక్ మార్గదర్శనం చేస్తుంది.'}},
   {re:/implant|missing tooth|screw|इम्प्लांट|ಇಂಪ್ಲಾಂಟ್|ఇంప్లాంట్/i,wa:'I want to know about dental implants',a:{
     en:'A dental implant is a fixed replacement for a missing tooth. First we examine and check bone with X-ray/CBCT, then plan.\nWhether it suits your case, the doctor will tell after examination.',
     hi:'Dental implant missing tooth ka fixed replacement hota hai. Pehle examination aur X-ray/CBCT se bone check hota hai, phir plan banta hai.\nAapke case me suitable hai ya nahi, doctor examination ke baad batayenge.',
     kn:'Dental implant ಕಾಣೆಯಾದ ಹಲ್ಲಿನ ಸ್ಥಿರ ಬದಲಿ. ಮೊದಲು ಪರೀಕ್ಷೆ ಮತ್ತು X-ray/CBCT ಯಿಂದ ಮೂಳೆ ಪರಿಶೀಲಿಸಿ, ನಂತರ ಯೋಜನೆ ಮಾಡುತ್ತೇವೆ.\nನಿಮ್ಮ case ಗೆ ಸೂಕ್ತವೇ ಎಂದು ವೈದ್ಯರು ಪರೀಕ್ಷೆಯ ನಂತರ ಹೇಳುತ್ತಾರೆ.',
     te:'Dental implant లేని పంటికి స్థిరమైన ప్రత్యామ్నాయం. ముందు పరీక్ష మరియు X-ray/CBCT తో ఎముక చూసి, తర్వాత plan చేస్తాము.\nమీ case కి సరిపోతుందో లేదో డాక్టర్ పరీక్ష తర్వాత చెబుతారు.'}},
   {re:/crown|cap|bridge|zirconia|toota|broken|weak|क्राउन|ಕ್ಯಾಪ್|ಕ್ರೌನ್|క్యాప్|క్రౌన్/i,wa:'I want to know about crowns',a:{
     en:'A crown (cap) protects a weak, broken or root-canal-treated tooth. Zirconia crowns are strong and natural-looking.\nThe right option is decided after examination.',
     hi:'Crown (cap) kamzor, toote ya root-canal-treated daant ko protect karta hai. Zirconia crown strong aur natural-looking hota hai.\nSahi option examination ke baad decide hota hai.',
     kn:'Crown (cap) ದುರ್ಬಲ, ಮುರಿದ ಅಥವಾ root-canal ಮಾಡಿದ ಹಲ್ಲನ್ನು ರಕ್ಷಿಸುತ್ತದೆ. Zirconia crown ಬಲವಾದದ್ದು ಮತ್ತು ನೈಸರ್ಗಿಕವಾಗಿ ಕಾಣುತ್ತದೆ.\nಸರಿಯಾದ ಆಯ್ಕೆ ಪರೀಕ್ಷೆಯ ನಂತರ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ.',
     te:'Crown (cap) బలహీనమైన, విరిగిన లేదా root-canal చేసిన పంటిని రక్షిస్తుంది. Zirconia crown బలంగా, సహజంగా కనిపిస్తుంది.\nసరైన ఎంపిక పరీక్ష తర్వాత నిర్ణయిస్తారు.'}},
   {re:/root canal|rct|dard|pain|toothache|sujan|swelling|fever|bukhar|दर्द|ನೋವು|ಊತ|ಜ್ವರ|నొప్పి|వాపు|జ్వరం/i,wa:'I have tooth pain and want an appointment',a:{
     en:'The exact cause of tooth pain is found by examination/X-ray — I cannot diagnose here.\nIf there is swelling, fever, or trouble opening the mouth/swallowing, call immediately: 9980686188.\nRoot canal is done by our MDS Endodontist, Dr Karthika.',
     hi:'Daant dard ka exact karan examination/X-ray se pata chalta hai — main yahan diagnosis nahi de sakta.\nSujan, bukhar, ya muh kholne/nigalne me takleef ho to turant call karein: 9980686188.\nRoot canal hamare MDS Endodontist Dr Karthika karti hain.',
     kn:'ಹಲ್ಲು ನೋವಿನ ನಿಖರ ಕಾರಣ ಪರೀಕ್ಷೆ/X-ray ಯಿಂದ ತಿಳಿಯುತ್ತದೆ — ನಾನು ಇಲ್ಲಿ ರೋಗನಿರ್ಣಯ ಮಾಡಲಾರೆ.\nಊತ, ಜ್ವರ, ಅಥವಾ ಬಾಯಿ ತೆರೆಯಲು/ನುಂಗಲು ತೊಂದರೆ ಇದ್ದರೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ: 9980686188.\nRoot canal ನಮ್ಮ MDS Endodontist Dr Karthika ಮಾಡುತ್ತಾರೆ.',
     te:'పంటి నొప్పి ఖచ్చితమైన కారణం పరీక్ష/X-ray తో తెలుస్తుంది — నేను ఇక్కడ నిర్ధారణ చేయలేను.\nవాపు, జ్వరం, లేదా నోరు తెరవడానికి/మింగడానికి ఇబ్బంది ఉంటే వెంటనే కాల్ చేయండి: 9980686188.\nRoot canal మా MDS Endodontist Dr Karthika చేస్తారు.'}},
   {re:/clean|scaling|tartar|whiten|yellow|peela|bad breath|gums|masood|सफाई|ಶುಚಿ|ಸ್ಕೇಲಿಂಗ್|ಶುದ್ಧ|శుభ్ర|స్కేలింగ్/i,wa:'I want teeth cleaning',a:{
     en:'Cleaning (scaling) removes tartar and stains and keeps gums healthy. Whitening is also available.\nIf gums bleed, an examination is important.',
     hi:'Cleaning (scaling) se tartar aur stains saaf hote hain, gums healthy rehte hain. Whitening ka option bhi hai.\nGums se khoon aata hai to examination zaroori hai.',
     kn:'Cleaning (scaling) ನಿಂದ tartar ಮತ್ತು ಕಲೆಗಳು ಹೋಗುತ್ತವೆ, ಒಸಡುಗಳು ಆರೋಗ್ಯವಾಗಿರುತ್ತವೆ. Whitening ಕೂಡ ಇದೆ.\nಒಸಡಿನಿಂದ ರಕ್ತ ಬಂದರೆ ಪರೀಕ್ಷೆ ಮುಖ್ಯ.',
     te:'Cleaning (scaling) తో tartar మరియు మరకలు పోతాయి, చిగుళ్లు ఆరోగ్యంగా ఉంటాయి. Whitening కూడా ఉంది.\nచిగుళ్ల నుండి రక్తం వస్తే పరీక్ష ముఖ్యం.'}},
   {re:/brace|aligner|tedha|straight|gap|ब्रेस|ಬ್ರೇಸಸ್|ಅಲೈನರ್|బ్రేసెస్|అలైనర్/i,wa:'I want to know about aligners or braces',a:{
     en:'Aligners and braces straighten crooked teeth. Which option and how long it takes depends on age and case — correct guidance after examination.',
     hi:'Aligners aur braces se tedhe daant seedhe hote hain. Kaunsa option aur kitna time, age aur case par depend karta hai — examination ke baad sahi guidance milegi.',
     kn:'Aligners ಮತ್ತು braces ನಿಂದ ವಕ್ರ ಹಲ್ಲುಗಳು ನೇರವಾಗುತ್ತವೆ. ಯಾವ ಆಯ್ಕೆ ಮತ್ತು ಎಷ್ಟು ಸಮಯ ಎಂಬುದು ವಯಸ್ಸು ಮತ್ತು case ಮೇಲೆ ಅವಲಂಬಿತ — ಪರೀಕ್ಷೆಯ ನಂತರ ಸರಿಯಾದ ಮಾರ್ಗದರ್ಶನ.',
     te:'Aligners మరియు braces తో వంకర పళ్లు నిటారుగా అవుతాయి. ఏ ఎంపిక, ఎంత సమయం అనేది వయసు మరియు case పై ఆధారపడి ఉంటుంది — పరీక్ష తర్వాత సరైన మార్గదర్శనం.'}},
   {re:/denture|nakli daant|full set|दांत सेट|ಡೆಂಚರ್|ಡೆಂಟರ್|డెంచర్/i,wa:'I want to know about dentures',a:{
     en:'Dentures are made comfortable and well-fitting. In some cases implant-supported dentures are also an option.',
     hi:'Dentures comfortable aur well-fitting banaye jate hain. Kuch cases me implant-supported denture bhi option hota hai.',
     kn:'Dentures ಆರಾಮದಾಯಕವಾಗಿ ಮತ್ತು ಸರಿಯಾಗಿ ಹೊಂದುವಂತೆ ಮಾಡಲಾಗುತ್ತದೆ. ಕೆಲವು case ಗಳಲ್ಲಿ implant-supported denture ಕೂಡ ಆಯ್ಕೆ.',
     te:'Dentures సౌకర్యవంతంగా, సరిగ్గా సరిపోయేలా చేస్తాము. కొన్ని case లలో implant-supported denture కూడా ఎంపిక.'}},
   {re:/doctor|wasim|karthika|qualification|mds|bds|डॉक्टर|ವೈದ್ಯ|ಡಾಕ್ಟರ್|డాక్టర్/i,a:{
     en:'Dr Karthika Neerughanti — MDS Conservative Dentistry & Endodontics (root canal specialist).\nDr Wasim Ali — BDS, RGUHS 2016.\nBoth practising since 2018. We speak Hindi, Kannada, Telugu and English.',
     hi:'Dr Karthika Neerughanti — MDS Conservative Dentistry & Endodontics (root canal specialist).\nDr Wasim Ali — BDS, RGUHS 2016.\nDono 2018 se practice kar rahe hain. Hindi, Kannada, Telugu, English me baat ho sakti hai.',
     kn:'Dr Karthika Neerughanti — MDS Conservative Dentistry & Endodontics (root canal ತಜ್ಞೆ).\nDr Wasim Ali — BDS, RGUHS 2016.\nಇಬ್ಬರೂ 2018 ರಿಂದ practice ಮಾಡುತ್ತಿದ್ದಾರೆ. Hindi, Kannada, Telugu, English ಮಾತನಾಡಬಹುದು.',
     te:'Dr Karthika Neerughanti — MDS Conservative Dentistry & Endodontics (root canal నిపుణురాలు).\nDr Wasim Ali — BDS, RGUHS 2016.\nఇద్దరూ 2018 నుండి practice చేస్తున్నారు. Hindi, Kannada, Telugu, English మాట్లాడవచ్చు.'}},
   {re:/child|kid|bach|milk tooth|बच्च|ಮಗು|ಮಕ್ಕಳ|పిల్ల|బిడ్డ/i,wa:'I want an appointment for my child',a:{
     en:'We care for children\'s teeth too. If a milk tooth has pain/swelling, visit the clinic — do not give medicine on your own.',
     hi:'Bacchon ke daant ki bhi care hoti hai. Milk tooth me dard/sujan ho to clinic dikhayein — khud se dawai na dein.',
     kn:'ಮಕ್ಕಳ ಹಲ್ಲುಗಳ ಆರೈಕೆಯೂ ಮಾಡುತ್ತೇವೆ. ಹಾಲು ಹಲ್ಲಿನಲ್ಲಿ ನೋವು/ಊತ ಇದ್ದರೆ ಕ್ಲಿನಿಕ್‌ಗೆ ತೋರಿಸಿ — ಸ್ವಂತವಾಗಿ ಔಷಧಿ ಕೊಡಬೇಡಿ.',
     te:'పిల్లల పళ్ల సంరక్షణ కూడా చేస్తాము. పాల పంటిలో నొప్పి/వాపు ఉంటే క్లినిక్‌కు చూపించండి — స్వంతంగా మందు ఇవ్వకండి.'}},
   {re:/pregnan|garbh|गर्भ|ಗರ್ಭ|గర్భ/i,wa:'I have a question about dental care in pregnancy',a:{
     en:'Dental check-ups are important in pregnancy. Always tell the doctor about the pregnancy before any treatment.',
     hi:'Pregnancy me dental check-up important hai. Treatment se pehle doctor ko pregnancy ke baare me zaroor batayein.',
     kn:'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ dental check-up ಮುಖ್ಯ. ಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ವೈದ್ಯರಿಗೆ ಗರ್ಭಾವಸ್ಥೆಯ ಬಗ್ಗೆ ಖಂಡಿತ ತಿಳಿಸಿ.',
     te:'గర్భధారణలో dental check-up ముఖ్యం. చికిత్సకు ముందు డాక్టర్‌కు గర్భధారణ గురించి తప్పక చెప్పండి.'}},
   {re:/whatsapp|phone|number|call|contact|फोन|ಫೋನ್|ಫೋನ್|ఫోన్/i,wa:'Hello Royal Dental Care',a:{
     en:'Call/WhatsApp: 9980686188\nLandline: 08532 451345',
     hi:'Call/WhatsApp: 9980686188\nLandline: 08532 451345',
     kn:'Call/WhatsApp: 9980686188\nLandline: 08532 451345',
     te:'Call/WhatsApp: 9980686188\nLandline: 08532 451345'}},
   {re:/^(hi|hello|hey|namaste|salam)\b|नमस्ते|ನಮಸ್ಕಾರ|నమస్కారం/i,a:{
     en:'Hello! I am Royal Assistant. Ask about appointment, timings, location or treatments.',
     hi:'Namaste! Main Royal Assistant hu. Appointment, timings, location ya treatment ke baare me pooch sakte hain.',
     kn:'ನಮಸ್ಕಾರ! ನಾನು Royal Assistant. Appointment, ಸಮಯ, ಸ್ಥಳ ಅಥವಾ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ಕೇಳಬಹುದು.',
     te:'నమస్కారం! నేను Royal Assistant. Appointment, సమయం, స్థలం లేదా చికిత్స గురించి అడగవచ్చు.'}}
  ];
  function detect(s){
    if(/[\u0C80-\u0CFF]/.test(s))return 'kn';
    if(/[\u0C00-\u0C7F]/.test(s))return 'te';
    if(/[\u0900-\u097F]/.test(s))return 'hi';
    if(/\b(kya|hai|hain|kahan|kaha|kitna|karna|chahiye|dard|daant|meri|mera|mujhe|aap|kab|kaise|nahi|batao|pooch|jaankari)\b/i.test(s))return 'hi';
    if(/\b(enu|ide|illa|beku|yelli|eshtu|novu|hallu|nanna|nimma)\b/i.test(s))return 'kn';
    if(/\b(enti|undi|ledu|kavali|ekkada|entha|noppi|panti|naaku|meeru)\b/i.test(s))return 'te';
    if(/[a-z]/i.test(s))return 'en';
    return lang;
  }
  var btn=document.createElement('button');
  btn.className='rdc-chat-btn';btn.type='button';btn.setAttribute('aria-label','Open clinic assistant chat');
  var box=document.createElement('div');
  box.className='rdc-chat';box.setAttribute('role','dialog');box.setAttribute('aria-label','Royal Dental Care assistant');
  box.innerHTML='<div class="rdc-head"><div><b>Royal Assistant</b><small>Royal Dental Care, Raichur</small></div><button class="rdc-close" type="button" aria-label="Close chat">×</button></div>'
    +'<div class="rdc-langs"></div><div class="rdc-msgs"></div><div class="rdc-quick"></div>'
    +'<form class="rdc-form"><input type="text" aria-label="Your question" autocomplete="off"><button type="submit">Send</button></form>'
    +'<div class="rdc-note"></div>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var msgs=box.querySelector('.rdc-msgs'),quick=box.querySelector('.rdc-quick'),
      langs=box.querySelector('.rdc-langs'),input=box.querySelector('input'),note=box.querySelector('.rdc-note');
  function add(text,who){
    var d=document.createElement('div');d.className='rdc-msg '+(who==='user'?'rdc-user':'rdc-bot');
    d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d;
  }
  function waLink(msg){
    var d=add('','bot');var a=document.createElement('a');
    a.href=WA+'?text='+encodeURIComponent(msg);a.target='_blank';a.rel='noopener';a.textContent=UI[lang].wa;
    d.appendChild(a);msgs.scrollTop=msgs.scrollHeight;
  }
  function renderQuick(){
    quick.innerHTML='';
    UI[lang].quick.forEach(function(t){
      var b=document.createElement('button');b.type='button';b.textContent=t;
      b.onclick=function(){add(t,'user');reply(t);};
      quick.appendChild(b);
    });
  }
  function setLang(l,greet){
    lang=l;btn.textContent=UI[l].btn;input.placeholder=UI[l].ph;note.textContent=UI[l].note;
    langs.querySelectorAll('button').forEach(function(b){b.classList.toggle('active',b.dataset.lang===l);});
    renderQuick();
    if(greet)add(UI[l].greet,'bot');
  }
  [['en','English'],['hi','हिंदी'],['kn','ಕನ್ನಡ'],['te','తెలుగు']].forEach(function(p){
    var b=document.createElement('button');b.type='button';b.textContent=p[1];b.dataset.lang=p[0];
    b.onclick=function(){setLang(p[0],true);};
    langs.appendChild(b);
  });
  function reply(q){
    setLang(detect(q),false);
    for(var i=0;i<T.length;i++){
      if(T[i].re.test(q)){add(T[i].a[lang],'bot');if(T[i].wa)waLink(T[i].wa);return;}
    }
    add(UI[lang].fallback,'bot');waLink('Hello Royal Dental Care, '+q);
  }
  var greeted=false;
  setLang('hi',false);
  btn.onclick=function(){
    box.classList.toggle('open');
    if(box.classList.contains('open')){
      if(!greeted){greeted=true;add(UI[lang].greet,'bot');}
      input.focus();
    }
  };
  box.querySelector('.rdc-close').onclick=function(){box.classList.remove('open');};
  box.querySelector('form').addEventListener('submit',function(ev){
    ev.preventDefault();var q=input.value.trim();if(!q)return;
    add(q,'user');input.value='';setTimeout(function(){reply(q);},250);
  });
})();
