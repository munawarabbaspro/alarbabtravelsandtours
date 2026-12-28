var WAICON='<svg class="i" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var WA=(window.SITE&&SITE.wa)||'https://wa.me/923152323811';
function toast(t){var e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('show')},3200)}
function waFor(dest){var S=window.SITE||{},d=(dest||'').toLowerCase(),l=S.sch||[];for(var i=0;i<l.length;i++){if(d.indexOf(l[i])>-1)return S.waS||WA}return S.waA||WA}
function openWA(msg,dest){window.open((dest?waFor(dest):WA)+'?text='+encodeURIComponent(msg),'_blank','noopener')}
/* mobile menu */
var bg=$('.burger'),menu=$('#menu');
if(bg&&menu)bg.addEventListener('click',function(){var o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
/* Visas dropdown: close on outside click or Escape */
document.addEventListener('click',function(e){$$('details.dd[open]').forEach(function(d){if(!d.contains(e.target))d.removeAttribute('open')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')$$('details.dd[open]').forEach(function(d){d.removeAttribute('open');var s=$('summary',d);if(s)s.focus()})});
/* scroll reveal */
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
$$('.reveal').forEach(function(e){io.observe(e)});
}else{$$('.reveal').forEach(function(e){e.classList.add('in')})}
/* animated counters */
$$('[data-count]').forEach(function(el){
var end=+el.dataset.count,suf=el.dataset.suffix||'',t0=null;
function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('en-US')+suf;if(k<1)requestAnimationFrame(f)}
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){requestAnimationFrame(f);o.disconnect()}});o.observe(el)}else el.textContent=end.toLocaleString('en-US')+suf;
});
/* hero: destinations, flight route, live weather */
var DEST=window.DEST;
if(DEST&&$('#photoA')){
var idx=0,timer,photos=[$('#photoA'),$('#photoB')],pi=0;
var wxReady=false;/* live weather is fetched only after the page has loaded, so the hero paints without a third-party request */
function wxStart(){setTimeout(function(){wxReady=true;weather(DEST[idx])},1500)}
if(document.readyState==='complete')wxStart();else window.addEventListener('load',wxStart);/* this file is often added after the load event */
var 
mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var tabs=$('#dtabs');
DEST.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.textContent=d.n;b.setAttribute('aria-pressed',i===0);b.onclick=function(){show(i,true)};tabs.appendChild(b)});
/* live weather: Open-Meteo (current conditions for the destination's coordinates, local time of that place), refreshed every 10 minutes */
var WXI={
sun:'<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#ffd45e" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5"/></g><circle cx="32" cy="32" r="12" fill="#ffd45e"/></svg>',
moon:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M44 46A20 20 0 0 1 26 10a20 20 0 1 0 28 30 20 20 0 0 1-10 6z" fill="#e8ecff"/></svg>',
pcloud:'<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#ffd45e" stroke-width="3.5" stroke-linecap="round"><path d="M22 6v5M8 20H3M41 20h5M12 10l3.5 3.5M32 10l-3.5 3.5"/></g><circle cx="22" cy="24" r="9" fill="#ffd45e"/><path d="M20 52h26a11 11 0 0 0 1.5-21.9A15 15 0 0 0 19 34a9 9 0 0 0 1 18z" fill="#fff"/></svg>',
pmoon:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M28 24a10 10 0 1 1-8-16 8 8 0 0 0 8 16z" fill="#e8ecff"/><path d="M20 52h26a11 11 0 0 0 1.5-21.9A15 15 0 0 0 19 34a9 9 0 0 0 1 18z" fill="#fff"/></svg>',
cloud:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 50h29a12 12 0 0 0 1.6-23.9A16 16 0 0 0 16 30a10 10 0 0 0 1 20z" fill="#fff"/></svg>',
fog:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 38h29a12 12 0 0 0 1.6-23.9A16 16 0 0 0 16 18a10 10 0 0 0 1 20z" fill="#fff"/><g stroke="#dfe9ee" stroke-width="4" stroke-linecap="round"><path d="M14 46h36M20 54h30"/></g></svg>',
rain:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 38h29a12 12 0 0 0 1.6-23.9A16 16 0 0 0 16 18a10 10 0 0 0 1 20z" fill="#fff"/><g stroke="#7cc4ff" stroke-width="4" stroke-linecap="round"><path d="M22 46l-3 8M34 46l-3 8M46 46l-3 8"/></g></svg>',
snow:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 38h29a12 12 0 0 0 1.6-23.9A16 16 0 0 0 16 18a10 10 0 0 0 1 20z" fill="#fff"/><g fill="#cfe8ff"><circle cx="22" cy="48" r="3"/><circle cx="34" cy="53" r="3"/><circle cx="46" cy="48" r="3"/></g></svg>',
storm:'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 36h29a12 12 0 0 0 1.6-23.9A16 16 0 0 0 16 16a10 10 0 0 0 1 20z" fill="#e3e9ee"/><path d="M34 34l-9 14h7l-3 12 12-16h-8z" fill="#ffd45e"/></svg>'};
function wxInfo(c,day){
if(c===0)return day?['Clear sky','sun']:['Clear night','moon'];
if(c===1)return day?['Mostly clear','sun']:['Mostly clear','moon'];
if(c===2)return ['Partly cloudy',day?'pcloud':'pmoon'];
if(c===3)return ['Overcast','cloud'];
if(c===45||c===48)return ['Fog','fog'];
if(c>=51&&c<=57)return ['Drizzle','rain'];
if(c>=61&&c<=67)return ['Rain','rain'];
if(c>=71&&c<=77||c===85||c===86)return ['Snow','snow'];
if(c>=80&&c<=82)return ['Rain showers','rain'];
if(c>=95)return ['Thunderstorm','storm'];
return ['Cloudy','cloud'];
}
function clock(t){var m=/T(\d\d):(\d\d)/.exec(t||'');if(!m)return '';var h=+m[1],ap=h<12?'AM':'PM';h=h%12||12;return h+':'+m[2]+' '+ap}
function weather(d,quiet){
var w=$('.weather');$('#wplace').textContent=d.city.split(' (')[0];
if(!quiet){$('#wdesc').textContent='Loading live weather…';w.classList.add('wx-load')}
fetch('https://api.open-meteo.com/v1/forecast?latitude='+d.lat+'&longitude='+d.lon+'&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto')
.then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
if(DEST[idx]!==d)return;/* the visitor already moved to another destination */
var c=j.current,x=wxInfo(c.weather_code,c.is_day===1),dl=j.daily||{};
$('#temp').textContent=Math.round(c.temperature_2m);
$('#wico').innerHTML=WXI[x[1]];$('#wdesc').textContent=x[0];
$('#wfeel').textContent=Math.round(c.apparent_temperature)+'°';
$('#wwind').textContent=Math.round(c.wind_speed_10m)+' km/h';
$('#whum').textContent=c.relative_humidity_2m+'%';
$('#whl').textContent=dl.temperature_2m_max?Math.round(dl.temperature_2m_max[0])+'° / '+Math.round(dl.temperature_2m_min[0])+'°':'--';
$('#wtime').textContent=clock(c.time)+' local';
w.classList.remove('wx-load');w.classList.remove('wx-err')})
.catch(function(){$('#wdesc').textContent='Live weather unavailable';w.classList.remove('wx-load');w.classList.add('wx-err')});
}
setInterval(function(){if(wxReady&&!document.hidden)weather(DEST[idx],true)},600000);
function draw(){var w=$('#vvw');if(!w)return;w.classList.remove('go');void w.offsetWidth;w.classList.add('go')}
function show(i,user,first){
idx=i;var d=DEST[i];
$$('#dtabs button').forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
var nxt=photos[1-pi],cur=photos[pi];
if(!first&&!window.HERO_NOPHOTO){nxt.onload=function(){nxt.classList.add('on');cur.classList.remove('on');pi=1-pi};
// srcset would override src and keep showing the first photo, so drop it before swapping
nxt.removeAttribute('srcset');nxt.removeAttribute('sizes');
nxt.alt=d.n+' – '+d.city+' travel and visa packages from Islamabad';nxt.src=innerWidth>1000?d.img:d.img.replace('-2000.webp','-1000.webp').replace('w=2000','w=1100')}/* first call: the page already shows slide 1, do not download it a second time */
$('#f3t').textContent=d.visa;if($('#gfn')){$('#gfn').textContent=d.n;$('#gfn').nextElementSibling.textContent=d.visa}
var vk=$('#vvk');if(vk){vk.textContent=d.code;$('#vvy').textContent=d.city.split(' (')[0];var vl=$('#vvl');vl.setAttribute('href',d.url);vl.textContent=d.n+' guide →'}
$('#hlink').setAttribute('href',d.url);$('#hlink').textContent=d.n+' visa guide →';
draw(d);if(wxReady)weather(d);else $('#wplace').textContent=d.city.split(' (')[0];
sched(user?6500:(first?9000:4500));
if(!first&&wxReady){var nx=DEST[(i+1)%DEST.length];(new Image()).src=innerWidth>1000?nx.img:nx.img.replace('-2000.webp','-1000.webp').replace('w=2000','w=1100')}/* the next photo is fetched only after the page has settled, so it never competes with the first one */
}
/* auto-rotation: stops on a Pause button (WCAG 2.2.2), while the pointer or keyboard focus is in the hero, and on touch */
var paused=false,hov=false,pbtn=$('#dpause'),hero=$('.hero');
function sched(ms){clearInterval(timer);if(!mq&&!paused&&!hov)timer=setInterval(function(){show((idx+1)%DEST.length)},ms||4500)}
function hold(v){hov=v;if(v)clearInterval(timer);else sched()}
show(0,false,true);
/* no pause on hover: the photos keep changing while the pointer is over the hero (the Pause button stops them) */
hero.addEventListener('focusin',function(){hold(true)});hero.addEventListener('focusout',function(){hold(false)});
hero.addEventListener('touchstart',function(){clearInterval(timer);sched(8000)},{passive:true});
if(pbtn){
if(mq){pbtn.hidden=true}
var PI=pbtn.innerHTML,PLAY='<svg class="i" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 4.5v15l11-7.5z"/></svg>';
pbtn.addEventListener('click',function(){paused=!paused;pbtn.setAttribute('aria-pressed',paused);
pbtn.setAttribute('aria-label',paused?'Play the destination slideshow':'Pause the destination slideshow');
pbtn.innerHTML=paused?PLAY:PI;if(paused)clearInterval(timer);else sched()});
}
}
/* forms → WhatsApp / mailto (static site, no backend) */
var sf=$('#searchForm');
if(sf)sf.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(sf),q=String(f.get('to')||'').trim().toLowerCase();
var hit=(window.FIND||[]).filter(function(x){return x[0].toLowerCase()===q})[0]||((window.FIND||[]).filter(function(x){return q.length>2&&x[0].toLowerCase().indexOf(q)===0})[0]);
if(hit){location.href=hit[1];return}
openWA('Hi AL ARBAB TRAVEL AND TOURS, I want to plan a trip.\nDestination: '+(f.get('to')||'-')+'\nCheck-in: '+(f.get('in')||'-')+'\nCheck-out: '+(f.get('out')||'-')+'\nTravelers: '+f.get('pax'),f.get('to'));});
var cf=$('#contactForm');
if(cf)cf.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(cf);
openWA('New inquiry from website\nName: '+f.get('name')+'\nEmail: '+f.get('email')+'\nWhatsApp: '+f.get('phone')+'\nDestination: '+f.get('dest')+'\nDetails: '+(f.get('msg')||'-'),f.get('dest'));toast('Opening WhatsApp with your inquiry…')});
function lead(form,service){if(typeof window.gtag==='function')window.gtag('event','generate_lead',{form_name:form,service:service||'',page_path:location.pathname})}
if(cf)cf.addEventListener('submit',function(){lead('contact','')});
/* ticket / dummy ticket / hotel form */
var tk=$('#ticketForm');
if(tk){var el=tk.elements,NAMES={fare:'Air ticket',visa:'Dummy ticket for visa',hotel:'Hotel booking'};
var kindOf=function(){return (tk.querySelector('input[name=kind]:checked')||{}).value||'fare'};
var code=function(v){var m=/\(([A-Z]{3})\)/.exec(v||'');return m?m[1]:(v||'').trim()||'\u00b7\u00b7\u00b7'};
var day=function(v){if(!v)return'';var p=v.split('-');return (+p[2])+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][p[1]-1]+' '+p[0]};
var today=new Date();today=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
el.d1.min=el.d2.min=el.appt.min=today;
var sync=function(){var k=kindOf(),hotel=k==='hotel';
$$('[data-k]',tk).forEach(function(d){var on=d.getAttribute('data-k').split(' ').indexOf(k)>-1;d.hidden=!on;$$('input,select',d).forEach(function(i){i.disabled=!on})});
$$('[data-l]',tk).forEach(function(l){l.textContent=l.getAttribute('data-l').split('|')[hotel?1:0]});
var one=!hotel&&el.trip.value==='One way',rd=$('[data-ret]',tk);rd.hidden=one;el.d2.disabled=one;
el.d2.min=el.d1.value||today;
$('#tkA').textContent=hotel?'Stay':code(el.from.value);$('#tkB').textContent=code(hotel?el.city.value:el.to.value);
$('#tkS').textContent=NAMES[k];
$('#tkDt').textContent=el.d1.value?day(el.d1.value)+(!one&&el.d2.value?' to '+day(el.d2.value):''):'Choose dates';
var c=el.children.value;$('#tkPx').textContent=el.adults.value+(el.adults.value==='1'?' adult':' adults')+(c==='0'?'':', '+c+(c==='1'?' child':' children'))};
tk.addEventListener('input',sync);tk.addEventListener('change',sync);sync();
tk.addEventListener('submit',function(e){e.preventDefault();var k=kindOf(),m=[NAMES[k]+' request from the website'],add=function(n,v){if(v)m.push(n+': '+v)};
if(k==='visa'){add('Visa for',el.country.value);add('Needed',el.need.value);add('Appointment',day(el.appt.value))}
if(k==='hotel'){add('City / hotel',el.city.value);add('Check-in',day(el.d1.value));add('Check-out',day(el.d2.value));add('Rooms',el.rooms.value);add('Hotel type',el.star.value);add('For',el.use.value)}
else{add('From',el.from.value);add('To',el.to.value);add('Trip',el.trip.value);add('Departure',day(el.d1.value));if(!el.d2.disabled)add('Return',day(el.d2.value));if(k==='fare')add('Cabin',el.cabin.value)}
add('Adults',el.adults.value);if(el.children.value!=='0')add('Children',el.children.value);add('Name',el.name.value);add('Notes',el.note.value.trim());
lead('ticket',k);openWA(m.join('\n'),k==='visa'?el.country.value:'');toast('Opening WhatsApp with your request…')});}
/* Umrah departures: hide dates that have passed */
$$('[data-deps]').forEach(function(sc){var n=new Date(),t=new Date(n.getTime()-n.getTimezoneOffset()*60000).toISOString().slice(0,10);
$$('[data-dep]',sc).forEach(function(l){if(l.getAttribute('data-dep')<=t)l.hidden=true});
$$('.ud',sc).forEach(function(c){if(!$$('[data-dep]:not([hidden])',c).length)c.hidden=true});
if(!$$('.ud:not([hidden])',sc).length)sc.hidden=true});
/* Umrah flyers: hide passed ones; count shares (api.whatsapp.com, so not a whatsapp_click lead) */
(function(){var n=new Date(),t=new Date(n.getTime()-n.getTimezoneOffset()*60000).toISOString().slice(0,10);
$$('figure.fly[data-dep]').forEach(function(f){if(f.getAttribute('data-dep')<=t)f.hidden=true});
$$('#flyers').forEach(function(s){if(!$$('figure.fly:not([hidden])',s).length)s.hidden=true});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.fly-b');if(!a||typeof window.gtag!=='function')return;
window.gtag('event',a.classList.contains('fly-s')?'share':'file_download',{method:'flyer',link_url:a.href,page_path:location.pathname})})})();
/* Umrah form: next 8 months, 14 / 21 days */
var um=$('#umrahForm');
if(um){var u=um.elements,MN=['January','February','March','April','May','June','July','August','September','October','November','December'],nw=new Date();
for(var mi=0;mi<8;mi++){var md=new Date(nw.getFullYear(),nw.getMonth()+mi,1);u.month.add(new Option(MN[md.getMonth()]+' '+md.getFullYear()))}
var udays=function(){return (um.querySelector('input[name=days]:checked')||{}).value||''};
var usync=function(){var c=u.children.value;$('#umD').textContent=udays()==='Another length'?'Your dates':udays();$('#umM').textContent=u.month.value;$('#umH').textContent=u.hotel.value+', '+u.room.value;
$('#umP').textContent=u.adults.value+(u.adults.value==='1'?' adult':' adults')+(c==='0'?'':', '+c+(c==='1'?' child':' children'))};
um.addEventListener('input',usync);um.addEventListener('change',usync);usync();
um.addEventListener('submit',function(e){e.preventDefault();
var m=['Umrah package request from the website','Stay: '+udays(),'Month: '+u.month.value,'From: '+u.from.value,'Hotel: '+u.hotel.value,'People in a room: '+u.room.value,'Adults: '+u.adults.value];
if(u.children.value!=='0')m.push('Children: '+u.children.value);if(u.name.value)m.push('Name: '+u.name.value);if(u.note.value.trim())m.push('Notes: '+u.note.value.trim());
lead('umrah',udays());openWA(m.join('\n'),'');toast('Opening WhatsApp with your request…')});}
var nf=$('#nlForm');
if(nf)nf.addEventListener('submit',function(e){e.preventDefault();var m=$('input',nf).value;window.location.href='mailto:'+((window.SITE&&SITE.email)||'alarbabtravels@gmail.com')+'?subject='+encodeURIComponent('Newsletter subscription')+'&body='+encodeURIComponent('Please subscribe: '+m);toast('Thanks! Confirm the email to finish subscribing.')});
/* country finder */
var fi=$('#finder');
if(fi){var out=$('#finderCount'),tiles=$$('[data-name]'),groups=$$('[data-group]');
fi.addEventListener('input',function(){var q=fi.value.trim().toLowerCase(),n=0;
tiles.forEach(function(t){var ok=!q||t.dataset.name.indexOf(q)>-1;t.hidden=!ok;if(ok)n++});
groups.forEach(function(g){g.hidden=!$$('[data-name]:not([hidden])',g).length});
out.textContent=q?n+' destination'+(n===1?'':'s')+' found':''});}
/* airline filter */
var at=$('#airTabs');
if(at)at.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
$$('#airTabs button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
var r=b.dataset.r;$$('.air').forEach(function(a){a.hidden=!(r==='all'||a.dataset.region===r)})});
})();
/* office open/closed status (Pakistan time, Mon–Sat 9:00–20:00) */
(function(){var els=document.querySelectorAll('[data-open-status]');if(!els.length)return;
var now=new Date(),pk=new Date(now.getTime()+now.getTimezoneOffset()*60000+5*3600000),d=pk.getDay(),h=pk.getHours()+pk.getMinutes()/60;
var open=d>=1&&d<=6&&h>=9&&h<20,txt;
if(open)txt='Office open now · until 8 PM';
else{var nd=(d===6&&h>=20)||d===0?'Monday':(h<9?'today':'tomorrow');txt='Office closed · opens 9 AM '+nd+' · WhatsApp us and we reply during office hours'}
els.forEach(function(el){el.textContent=txt;el.classList.add(open?'is-open':'is-closed')});})();
/* free eligibility check */
(function(){var f=document.getElementById('eligForm'),out=document.getElementById('eligOut');if(!f||!window.ELIG)return;
var EX={emp:['Employment letter on company letterhead (with salary and leave approval)','Last 3 months salary slips'],
biz:['Chamber of Commerce / business registration certificate','NTN and last 2–3 years income tax returns','Business bank statement (last 6 months)'],
stu:['Student ID card or enrolment letter from your institute','Sponsor’s (parent’s) bank statement, income proof and CNIC'],
dep:['Sponsor’s (spouse/child) bank statement and income proof','Relationship proof: NADRA FRC or marriage certificate']};
var P={t:'Tourism / holiday',f:'Family / friends visit',b:'Business / conference'},S={emp:'Employed',biz:'Business owner',stu:'Student',dep:'Housewife / retired / dependant'},
Hs={none:'No previous foreign travel',some:'Gulf / Asia visas',strong:'UK / USA / Schengen visas'};
var q=new URLSearchParams(location.search).get('d');if(q&&ELIG[q])f.d.value=q;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
f.addEventListener('submit',function(e){e.preventDefault();var c=ELIG[f.d.value];if(!c){f.d.focus();return}
var docs=(f.p.value==='b'?c.b:c.t).slice(),extra=EX[f.s.value]||[];
if(f.p.value==='f')extra=extra.concat(['Invitation letter from your host abroad with their ID / residence copy']);
var tip=f.h.value==='none'?'First-time travellers: a strong cover letter and clear ties to Pakistan matter most. Our adviser helps you build both.':
f.h.value==='strong'?'Your previous UK / USA / Schengen visas strengthen the file — include copies of all of them.':'Include copies of your previous visas and travel stamps.';
var msg='Hi AL ARBAB TRAVEL AND TOURS, please check my file.\nDestination: '+c.n+'\nPurpose: '+P[f.p.value]+'\nSituation: '+S[f.s.value]+'\nTravel history: '+Hs[f.h.value];
out.innerHTML='<h2>Your '+esc(c.n)+' checklist</h2><ul class="out-docs">'+docs.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+extra.map(function(x){return'<li class="extra">'+esc(x)+' <small>(for your situation)</small></li>'}).join('')+'</ul>'+
'<p class="note">'+esc(tip)+'</p><p style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn wa" target="_blank" rel="noopener" href="'+waFor(c.n)+'?text='+encodeURIComponent(msg)+'">'+WAICON+' Send my file for a free check</a><a class="btn light" href="'+c.u+'">Full '+esc(c.n)+' visa guide</a></p>';
out.hidden=false;out.scrollIntoView({behavior:'smooth',block:'start'});});})();
/* analytics: count WhatsApp and call clicks when GA4 is configured */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href*="wa.me"]');if(!a||typeof window.gtag!=='function')return;
window.gtag('event',a.href.indexOf('tel:')===0?'phone_call_click':'whatsapp_click',{link_url:a.href,page_path:location.pathname});});
/* book cards: tap to open on touch screens (no hover) */
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.book .cover');if(c)c.parentNode.classList.add('open')});
/* click-to-load Google Map */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.map-facade button');if(!b)return;var box=b.parentNode,f=document.createElement('iframe');
f.className='map';f.title=box.dataset.title||'Map';f.src=box.dataset.src;f.setAttribute('loading','lazy');box.replaceWith(f)});
/* home: fill destination suggestions from window.FIND (keeps the HTML small) */
(function(){var dl=document.getElementById('destlist');if(!dl||!window.FIND)return;var done=false;
function fill(){if(done)return;done=true;var h='';window.FIND.forEach(function(x){h+='<option value="'+x[0].replace(/"/g,'&quot;')+'">'});dl.innerHTML=h}
var inp=document.getElementById('to');if(inp){inp.addEventListener('focus',fill);inp.addEventListener('input',fill)}})();
/* /umrah#departures: sections above change height as they render, so line the heading up again (stops if the visitor scrolls) */
(function(){var el=document.getElementById('departures'),q=0,stop=0;if(location.hash!=='#departures'||!el)return;['wheel','touchstart','keydown'].forEach(function(e){window.addEventListener(e,function(){stop=1},{passive:true,once:true})});var di=setInterval(function(){if(stop||++q>8)return clearInterval(di);el.scrollIntoView({behavior:'instant',block:'start'})},200)})();
/* Umrah offer popup (owner's design, 17-18 Dec 2026): one slide per month (December, Shabaan, Ramadan) that moves on by itself, like the hero.
Opens once per visit, then stays as a side tab. Data from build.py umrah_popup(). Each slide moves on when its progress bar fills (CSS),
so hover, keyboard focus, the Pause button and a closed popup all stop it the same way. No auto-rotation with reduced motion. */
(function(){var O={"up": 10000, "rows": [["December Umrah", "21 days, Fly Jinnah, SalamAir, PIA", "Assalam o Alaikum, December Umrah package details chahiye", [["2026-12-24", 259000], ["2026-12-28", 244000], ["2026-12-30", 243000], ["2026-12-30", 256000], ["2026-12-31", 268000]], "December 2026"], ["January Umrah", "14 or 21 days, AirSial, PIA, Qatar Airways, Saudia", "Assalam o Alaikum, January Umrah package details chahiye", [["2027-01-03", 253000], ["2027-01-06", 249000], ["2027-01-07", 246000], ["2027-01-11", 266000], ["2027-01-13", 276000]], "January 2027"], ["Shabaan Umrah", "21 days, Fly Jinnah from Islamabad", "Assalam o Alaikum, Shabaan Umrah package details chahiye", [["2027-01-11", 261000], ["2027-01-21", 279000], ["2027-01-30", 284000]], "January 2027"], ["Ramadan Umrah", "21 or 28 days, Fly Jinnah and Saudia", "Assalam o Alaikum, Ramadan Umrah package details chahiye", [["2027-02-03", 306000], ["2027-02-04", 298000], ["2027-02-08", 308000], ["2027-02-08", 366000], ["2027-02-15", 337000], ["2027-02-21", 339000], ["2027-02-26", 326000], ["2027-02-28", 313000]], "February to March 2027"]]},n=new Date(),t=new Date(n.getTime()-n.getTimezoneOffset()*60000).toISOString().slice(0,10),fmt=function(x){return x.toLocaleString('en-US')},S=[];
O.rows.forEach(function(r){var p=r[3].filter(function(x){return x[0]>t}).map(function(x){return x[1]});if(p.length)S.push([r[0],r[1],r[2],Math.min.apply(null,p),r[4]])});
if(!S.length)return;
var N=S.length,cur=0,paused=false,PL='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 4.5v15l11-7.5z"/></svg>',PA='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg>',
PLANE='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)"/></svg>',
sl='',dots='';
S.forEach(function(r,i){
sl+='<div class="sl" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' of '+N+'"'+(i?' hidden':'')+'><p class="ey">'+r[4]+'</p><p class="tt">'+r[0]+'</p><p class="sb">'+r[1]+'</p>'
+'<div class="rt" aria-hidden="true"><b>PAK</b><span><i>'+PLANE+'</i></span><b>JED</b></div>'
+'<p class="pr"><s><span class="sr">Open market rate </span>'+fmt(r[3]+O.up)+'</s><strong><span class="sr">Our rate, from </span>PKR '+fmt(r[3])+'</strong></p><p class="pp">From, per person, sharing room</p>'
+'<a class="bk" target="_blank" rel="noopener" href="https://wa.me/923152323811?text='+encodeURIComponent(r[2])+'">Book '+r[0]+'<span class="sr"> on WhatsApp</span></a></div>';
dots+='<button type="button" aria-label="Show '+r[0]+'"'+(i?'':' aria-current="true" class="on"')+'><i></i></button>'});
var w=document.createElement('aside'),b=document.createElement('button'),seen=null;try{seen=sessionStorage.getItem('aaUmrah')}catch(e){}
w.id='aa-umrah';w.setAttribute('aria-label','Umrah package offers');w.setAttribute('aria-roledescription','carousel');
w.innerHTML='<div class="hd"><p>Umrah packages</p><button class="x" type="button" aria-label="Skip Umrah offers">Skip <span aria-hidden="true">&#10005;</span></button></div>'
+(N>1?'<div class="dots">'+dots+'</div>':'')+'<div class="sls">'+sl+'</div>'
+'<div class="fb"><a class="vw" href="/umrah#departures">View all packages</a>'+(N>1?'<button class="pa" type="button" aria-label="Pause the offers">'+PA+'</button>':'')+'</div>';
b.id='aa-tab';b.type='button';b.textContent='Umrah offers';b.setAttribute('aria-controls','aa-umrah');
document.body.appendChild(w);document.body.appendChild(b);
var D=w.querySelectorAll('.dots button'),L=w.querySelectorAll('.sl'),pa=w.querySelector('.pa');
function go(i){cur=i;for(var k=0;k<N;k++){L[k].hidden=k!==i;if(D[k]){D[k].classList.remove('on');D[k].removeAttribute('aria-current')}}
void w.offsetWidth;L[i].classList.remove('in');void L[i].offsetWidth;L[i].classList.add('in');if(D[i]){D[i].classList.add('on');D[i].setAttribute('aria-current','true')}}
for(var k=0;k<D.length;k++)(function(k){D[k].addEventListener('click',function(){go(k)});D[k].querySelector('i').addEventListener('animationend',function(){if(cur===k)go((k+1)%N)})})(k);
if(pa)pa.addEventListener('click',function(){paused=!paused;w.classList.toggle('paused',paused);pa.innerHTML=paused?PL:PA;pa.setAttribute('aria-label',paused?'Play the offers':'Pause the offers')});
w.addEventListener('mouseenter',function(){w.classList.add('hold')});w.addEventListener('mouseleave',function(){w.classList.remove('hold')});
w.addEventListener('focusin',function(){w.classList.add('hold')});w.addEventListener('focusout',function(e){if(!w.contains(e.relatedTarget))w.classList.remove('hold')});
function set(o,f){w.classList.toggle('show',o);b.hidden=o;b.setAttribute('aria-expanded',o);document.body.classList.toggle('aa-open',o);if(o)go(cur);if(f)(o?w.querySelector('.x'):b).focus({preventScroll:true});if(o)try{sessionStorage.setItem('aaUmrah','1')}catch(e){}}
set(false);
b.addEventListener('click',function(){set(true,1)});w.querySelector('.x').addEventListener('click',function(){set(false,1)});w.querySelector('.vw').addEventListener('click',function(){set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('show'))set(false,1)});
if(!seen)setTimeout(function(){if(!w.classList.contains('show')&&!/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement||{}).tagName||''))set(true)},700);
})();
/* Chat assistant (MyChatBot, owner's account, 21 Dec 2026). Its script is ~570 KB, so it loads only when the visitor taps our button.
Its own bubble is hidden in style.css: it covered the WhatsApp button and the mobile contact bar, and has no keyboard access. */
(function(){var B='https://storage.googleapis.com/mychatbot-widget-assets/v1/',b=document.createElement('button'),h,st=0,LB='<span>Ask our assistant</span>',
IC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/><path d="M9 12h.01M13 12h.01M17 12h.01"/></svg>';
b.id='aa-chat';b.type='button';b.innerHTML=IC+LB;b.setAttribute('aria-label','Ask our assistant (automated chat)');document.body.appendChild(b);
h=document.createElement('i');h.className='mcb_widget_activator_button';h.hidden=true;document.body.appendChild(h);  /* MyChatBot opens and closes the chat when an element with this class is clicked */
function busy(o){b.classList.toggle('busy',o);b.setAttribute('aria-busy',o)}
function fail(){st=0;busy(false);var t=document.getElementById('toast');if(t){t.textContent='Chat could not open. Please use WhatsApp or call us.';t.classList.add('show');setTimeout(function(){t.classList.remove('show')},5000)}}
function open(){var n=0,i=setInterval(function(){if(document.querySelector('#mcb-widget-portal .use-tailwind')&&document.documentElement.style.getPropertyValue('--mcb-color-primary')){clearInterval(i);st=2;busy(false);h.click()}else if(++n>80){clearInterval(i);fail()}},100)}
b.addEventListener('click',function(){if(st===1)return;if(typeof window.gtag==='function')window.gtag('event','chat_open',{page_path:location.pathname});
if(st===2){h.click();return}
st=1;busy(true);if(window.MyChatBot){open();return}
var l=document.createElement('link');l.rel='stylesheet';l.href=B+'style.css';document.head.appendChild(l);
var d=document.createElement('div');d.id='my-chat-widget-container';document.body.appendChild(d);
var s=document.createElement('script');s.src=B+'widget.js';s.onerror=function(){s.remove();d.remove();l.remove();fail()};
s.onload=function(){try{window.MyChatBot.mount('#my-chat-widget-container',{account_id:'582016b7-9552-42b0-801d-65090d943d90',widget_id:'site-65566',api_url:'https://api.mychatbot.app',assistant_name:'Alarbabtravel Assistant',color:'#0e7c86',lang:'en',ad_widget_title:'',ad_widget_description:'',ad_popup_messages:[]});open()}catch(e){fail()}};
document.body.appendChild(s)});
})();
