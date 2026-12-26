setTimeout(()=>$('#splash')?.remove(),3100);const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const N=[["ISO 9001","Calidad","Implementación de su sistema de gestión de la calidad."],["ISO 22000","Inocuidad","Análisis de peligros, PPR, plan y documentación."],["ISO/IEC 17025","Laboratorios","Sistema de gestión y preparación para acreditación ante INACAL."],["HACCP","Base sanitaria","BPM, PHS y expediente de Validación Técnica Oficial ante DIGESA."],["BRCGS","Exportación","Preparación de planta, cultura de inocuidad y auditoría interna."],["FSSC 22000","Esquema GFSI","Diagnóstico de brechas y requisitos adicionales."],["ISO 14001","Ambiente","Matriz de aspectos e impactos y controles operacionales."],["ISO 45001","Seguridad y salud","IPERC, controles e integración con su sistema."]];
N.forEach(([a,b,c])=>{const x=document.createElement('button');const L={'HACCP':"assets/digesa.png",'ISO/IEC 17025':"assets/inacal.png"};x.innerHTML=`<span class="seal"><i${L[a]?' class="lg"':''}>${L[a]?`<img src="${L[a]}" alt="${a=='HACCP'?'DIGESA':'INACAL'}">`:a.replace(' ','<br>')}</i></span><b>${b}</b>`;x.onclick=()=>{$$('.norms button').forEach(y=>y.classList.toggle('on',y==x));$('#info').textContent=a+': '+c};$('.norms').append(x)});$('.norms button').click();
$('#band').innerHTML=['¡Inscríbete ya!','Consulta ya por tu empresa','Vacantes limitadas','Clases online','Agenda tu diagnóstico','Automatiza tu operación','Paga con tarjeta'].map(t=>`<a href="https://wa.me/51966510562?text=${encodeURIComponent('Hola, quiero información: '+t)}" target="_blank" rel="noopener">${t} ✦</a>`).join('').repeat(2);
const S=$$('.slide');let i=0,t;const go=k=>{i=k;S.forEach((s,j)=>s.classList.toggle('on',j==k));$$('.dots button').forEach((d,j)=>d.classList.toggle('on',j==k));clearTimeout(t);t=setTimeout(()=>go((k+1)%S.length),6000)};
S.forEach((s,k)=>{const d=document.createElement('button');d.setAttribute('aria-label','Imagen '+(k+1));d.onclick=()=>go(k);$('.dots').append(d)});go(0);
const VW={'#sobre-nosotros':'about','#webinar-iot':'webinar-iot','#webinar-sig':'webinar-sig','#webinar-kpi':'webinar-kpi'};
const route=()=>{const v=VW[location.hash];$('#home').hidden=!!v;$$('.view').forEach(e=>e.hidden=e.id!==v);if(v)scrollTo(0,0);else if(location.hash){try{const e=document.querySelector(location.hash);e&&e.scrollIntoView()}catch(_){}}};addEventListener('hashchange',route);route();
$$('[data-d]').forEach(b=>b.onclick=()=>$('#'+b.dataset.d).showModal());
$('#menu').onclick=()=>$('.links').classList.toggle('open');$$('.links a').forEach(a=>a.onclick=()=>$('.links').classList.remove('open'));
document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('v');o.unobserve(e.target)}),{threshold:.12});$$('.r').forEach(e=>o.observe(e));
const c=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;c.unobserve(e.target);let v=0,n=+e.target.dataset.n,h=setInterval(()=>{e.target.textContent=++v;if(v>=n)clearInterval(h)},120)}));$$('[data-n]').forEach(e=>c.observe(e));
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);window.open('https://wa.me/51966510562?text='+encodeURIComponent(`Hola, soy ${d.get('n')} (${d.get('e')}). Me interesa: ${d.get('s')}. ${d.get('m')}`),'_blank')};
const WA='<a href="https://wa.me/51966510562" target="_blank" rel="noopener">WhatsApp +51 966 510 562</a>',MAIL='<a href="mailto:hsfconsultores@gmail.com">hsfconsultores@gmail.com</a>',CT='<br><br>Para atención personalizada escríbanos por '+WA+' o al correo '+MAIL+'.';
const R=[
['Servicios',/servicio|ofrec|hacen|pilar|soluci/i,'Trabajamos en tres frentes: <b>calidad y cumplimiento</b> (buenas prácticas, planes de control, procedimientos, laboratorio), <b>eficiencia operativa</b> (mermas en kilos y soles, balance de materia, OEE, 5S, SMED, Lean y Six Sigma) y <b>sostenibilidad</b> (agua y energía por tonelada, limpiezas CIP, subproductos y residuos). También implementamos tecnología: telecomunicaciones, ciberseguridad, videovigilancia, sector ferroviario, automatización e IoT.'],
['Próximos inicios',/webinar|pr[oó]xim|inicio|fecha|gratis|gratuito|cupo|agente|sistemas integrados|kpi|power bi/i,'Próximos inicios (webinars gratuitos, online y en vivo, 7:30 PM hora Perú): <b>martes 29 de diciembre</b>, «IoT + Agentes IA para la industria» (Ing. Erick Aybar); <b>lunes 4 de enero</b>, «Sistemas Integrados de Gestión» (Ing. Juliana Ortiz); y <b>miércoles 6 de enero</b>, «KPIs con Power BI» (Ing. Harold Aybar). Los cupos son limitados y las inscripciones son por WhatsApp. Más detalles en <a href="#webinar-iot">IoT + Agentes IA</a> y <a href="#webinar-sig">Sistemas Integrados</a> y <a href="#webinar-kpi">KPIs con Power BI</a>.'],
['Tecnología',/tecnolog|telecom|ciber|c[aá]mara|cctv|videovigil|ferrovi|tren|metro|iot|automat|python|sql|power ?bi|redes|itil/i,'Además de calidad y procesos, implementamos tecnología: <b>telecomunicaciones</b> (procesos, SLA e indicadores), <b>ciberseguridad</b> (accesos, respaldos y Ley 29733), <b>videovigilancia</b> (CCTV), <b>sector ferroviario</b> (mantenimiento y control de operación) y <b>automatización e IoT</b> (reportes con Python y SQL, tableros en Power BI y monitoreo en tiempo real), con la experiencia del Ing. Erick Aybar.'],
['Capacitación',/capacit|taller|curso|clase|online|virtual|zoom|inscri|vacante/i,'Dictamos capacitación in-company para operarios, supervisores, jefaturas, gerentes y dueños de negocio, además de cursos y talleres 100% online en vivo. Las vacantes son limitadas y le acompañamos en todo el proceso sin costos adicionales. Además, cursos de Python, SQL, Power BI, IoT, ITIL 4 y ciberseguridad.'],
['Normas y sistemas',/iso|haccp|brc|fssc|norma|sistema|certifica|9001|22000|17025|14001|45001|bpm|sellos?/i,'Asesoramos en ISO 9001, ISO 22000, FSSC 22000, BRCGS, ISO/IEC 17025, ISO 14001, ISO 45001 y en BPM, PHS y HACCP. Hacemos diagnóstico de brechas, documentación, capacitación, auditoría interna y acompañamiento en la evaluación externa. Las certificaciones las otorgan organismos acreditados.'],
['DIGESA e INACAL',/digesa|inacal|sanitari|registro|acredita|laboratorio|exporta/i,'Le acompañamos en la Validación Técnica Oficial del Plan HACCP, el registro sanitario y los certificados de exportación ante DIGESA, y en la preparación para la acreditación de laboratorios ante INACAL. Los requisitos finales los define el país de destino.'],
['Cómo trabajamos',/c[oó]mo|paso|metodolog|proceso|diagn[oó]stico|modalidad|asesor[ií]a/i,'Trabajamos en cinco pasos: diagnóstico, medición, estrategia, implementación y mejora continua. Modalidades: diagnóstico de tu operación, proyecto de mejora, asesoría mensual y capacitación in-company.'],
['Pagos',/pag|tarjeta|visa|master|cr[eé]dito|d[eé]bito|efectivo|cip|dep[oó]sito|banco|agente/i,'Puedes pagar con tarjeta de crédito (Visa, Mastercard, American Express y Diners Club) o con PagoEfectivo. Coordinamos los detalles al contratar.'],
['Precios',/preci|cost|cu[aá]nto|cotiza|tarifa|presupuesto/i,'El valor depende del alcance y del tamaño de su empresa. Primero conversamos para conocer su proceso y luego le enviamos una propuesta.'+CT],
['Equipo',/equipo|qui[eé]n|ingenier|juliana|harold|erick|profesional|nosotros|misi[oó]n|visi[oó]n/i,'Somos HSF Consultoría & Capacitación SAC, con profesionales con experiencia: la Ing. Juliana Ortiz (Agroindustrial, más de 9 años en industria y agroindustria) el Ing. Harold Aybar (de Alimentos, especialista en mermas, balance de materia, Lean y Six Sigma) y el Ing. Erick Aybar (Electrónico, telecomunicaciones, IoT y gestión de servicios TI). Atendemos a empresas privadas y públicas, a nivel nacional e internacional.'],
['Contacto',/contact|whats|tel[eé]f|n[uú]mero|correo|mail|escrib|llamar|reuni[oó]n|cita/i,'Puede escribirnos por '+WA+' o al correo '+MAIL+'. El primer paso es una reunión para conocer su proceso y sus objetivos.']];
let nm='';const ch=$('.chips'),log=$('#log');
const LOGO=$('#tip img').src;
const say=(t,me,html)=>{const p=document.createElement('p');p[html?'innerHTML':'textContent']=t;if(me){p.className='me';log.append(p)}else{$$('#log .row img').forEach(i=>i.style.visibility='hidden');const r=document.createElement('div');r.className='row';r.innerHTML='<img class="av" alt="" src="'+LOGO+'">';r.append(p);log.append(r)}log.scrollTop=1e6;return p};
const reply=(t,after)=>{const w=document.createElement('p');w.className='typing';w.innerHTML='<i></i><i></i><i></i>';const r=document.createElement('div');r.className='row';r.append(w);log.append(r);log.scrollTop=1e6;setTimeout(()=>{r.remove();say(t,0,1);after&&after()},800)};
const find=q=>R.find(x=>x[0]==q)||R.find(x=>x[1].test(q));
const GR=/^\s*(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches|hi|hey|ola)[\s!.,]*$/i;
const TH=/gracias|thank|te agradezco|muy amable/i;
let idle,talked=0;
const arm=()=>{clearTimeout(idle);if(!talked)return;idle=setTimeout(()=>{if(!$('#chat').classList.contains('open'))return;reply('Gracias por escribirnos'+(nm?', '+nm:'')+' 💙. ¿Hay algo más en lo que pueda ayudarte? Elige un tema o escribe tu consulta.')},10000)};
const answer=q=>{say(q,1);ch.hidden=false;talked=1;if(TH.test(q)&&!find(q)){reply('¡Muchas gracias a ti'+(nm?', '+nm:'')+'! 😊 Fue un gusto ayudarte. Si necesitas algo más, aquí estaré.',arm);return}if(GR.test(q))return reply('¡Hola'+(nm?', '+nm:'')+'! ¿En qué puedo ayudarte? Elige un tema o escribe tu consulta.',arm);const r=find(q);reply(r?r[2]:'Gracias por tu consulta'+(nm?', '+nm:'')+'. No tengo ese dato a la mano, pero nuestro equipo te puede ayudar directamente:'+CT,arm)};
const nameOf=v=>{const m=v.match(/^(?:hola[,!. ]*)?(?:me llamo|mi nombre es|soy)\s+(.{2,30})$/i);if(m)return m[1];return(v.split(/\s+/).length<=3&&!GR.test(v)&&!find(v)&&!/[?¿]/.test(v))?v:''};
R.forEach(r=>{const b=document.createElement('button');b.textContent=r[0];b.onclick=()=>answer(r[0]);ch.append(b)});
const hb=document.createElement('button');hb.textContent='💬 Hablar con una persona';hb.className='hp';hb.onclick=()=>window.open('https://wa.me/51966510562?text='+encodeURIComponent('Hola, quiero hablar con una persona del equipo HSF'),'_blank');ch.append(hb);
say('Hola, soy el asistente virtual de HSF Consultoría & Capacitación 💙');setTimeout(()=>reply('Antes de empezar, ¿con quién tengo el gusto? Dime tu nombre y te guío por servicios, normas, capacitaciones o webinars gratuitos 🚀'),500);
const tip=$('#tip');let seen=0;try{seen=sessionStorage.getItem('tip')}catch(_){}
const hideTip=()=>{tip.hidden=true;seen=1;try{sessionStorage.setItem('tip',1)}catch(_){}};
setTimeout(()=>{const w=setInterval(()=>{if(seen||$('#chat').classList.contains('open'))return clearInterval(w);if($('#ad').hidden){tip.hidden=false;clearInterval(w)}},1000)},5000);
tip.onclick=e=>{if(e.target.closest('.tx'))hideTip();else $('#bt').click()};
$('#bt').onclick=()=>{const o=$('#chat').classList.toggle('open');$('#bt').setAttribute('aria-expanded',o);hideTip();if(o)$('#ask input').focus();if(!o)clearTimeout(idle)};
$('#cx').onclick=()=>{$('#chat').classList.remove('open');$('#bt').setAttribute('aria-expanded','false')};
$('#ask').onsubmit=e=>{e.preventDefault();clearTimeout(idle);const i=e.target.querySelector('input'),v=i.value.trim();i.value='';if(!v)return;
if(!nm){const n=nameOf(v);if(n){nm=n.replace(/\b\w/g,c=>c.toUpperCase()).slice(0,30);say(v,1);reply('Mucho gusto, <b>'+nm+'</b>. ¿Sobre qué tema quieres consultar? Elige una opción o escribe tu pregunta con tus propias palabras.',()=>{ch.hidden=false;talked=1;log.scrollTop=1e6;arm()});i.placeholder='Escribe tu consulta…';return}}
answer(v)};

const closeChat=()=>{$('#chat').classList.remove('open');$('#bt').setAttribute('aria-expanded','false')};
document.addEventListener('click',e=>{if($('#chat').classList.contains('open')&&!e.target.closest('#chat,#bt,#tip'))closeChat()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeChat()});

const ad=$('#ad'),closeAd=()=>{ad.hidden=true};
setTimeout(()=>{ad.hidden=false},3400);
$('.ad-x').onclick=closeAd;ad.addEventListener('click',e=>{if(e.target===ad||e.target.closest('.ad-more,.ad-hot'))closeAd()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAd()});

$('#ask input').addEventListener('input',()=>clearTimeout(idle));

$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setTimeout(route,0)));

$('nav .logo').addEventListener('click',e=>{e.preventDefault();try{history.pushState(null,'',location.pathname+location.search)}catch(_){location.hash=''}route();scrollTo({top:0,behavior:'smooth'});$('.links').classList.remove('open')});
