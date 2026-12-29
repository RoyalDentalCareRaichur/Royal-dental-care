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
