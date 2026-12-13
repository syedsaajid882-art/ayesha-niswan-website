
"use strict";
const {brand,nav,pages,courses,ui}=SITE;
const langs=['en','ur','te'], labels=['English','اردو','తెలుగు'];
const key=document.body.dataset.page;
const root=new URL('../', document.currentScript.src).pathname;
const qs=new URLSearchParams(location.search);
let lang=langs.includes(qs.get('lang')) ? qs.get('lang') : 'en';
let i=langs.indexOf(lang);
const t=a=>a[i]||a[0];
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(p,l=lang)=>root+(p ? p+'/' : '')+(l==='en'?'':'?lang='+l);
const art=(n=0)=>'<svg aria-hidden="true" class="hero-art" viewBox="0 0 480 375" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="mesh'+n+'" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 0 28 14 14 28 0 14Z" fill="none" stroke="#8fd1a3" stroke-opacity=".22"/></pattern></defs><rect x="3" y="3" width="474" height="369" rx="24" fill="'+['#145545','#24443b','#356650','#234f42'][n%4]+'"/><rect x="17" y="17" width="446" height="341" rx="16" fill="url(#mesh'+n+')"/><path d="M104 320V172q0-77 136-137 136 60 136 137v148Z" fill="#103c34" stroke="#eac48a" stroke-width="2"/><path d="M121 308V173q0-70 119-121 119 51 119 121v135Z" fill="#265b48" stroke="#81ad8d"/><circle cx="240" cy="149" r="40" fill="#f0ca90"/><circle cx="254" cy="139" r="36" fill="#265b48"/><path d="M240 283q-40-38-96-23v-59q56-13 96 23 40-36 96-23v59q-56-15-96 23Z" fill="#f2e9c8" stroke="#d6b477" stroke-width="2"/><path d="M240 226v55m-77-62q36-3 62 15m-62 1q36-3 62 15m92-31q-36-3-62 15m62 1q-36-3-62 15" fill="none" stroke="#60836b" stroke-width="2"/><path d="M82 321h316" stroke="#edca8e" stroke-width="2"/><circle cx="74" cy="103" r="4" fill="#edca8e"/><circle cx="406" cy="103" r="4" fill="#edca8e"/></svg>';
const mark='<svg aria-hidden="true" viewBox="0 0 44 44"><rect width="44" height="44" rx="10" fill="#0e3b31"/><path d="M12 32V21q0-7 10-12 10 5 10 12v11Z" stroke="#ebc78c" stroke-width="2" fill="none"/><path d="M22 27q-4-3-7-1m7 1q4-3 7-1" stroke="#e4ecdd" fill="none"/></svg>';
const item=(id,label,classes='btn')=>'<a class="'+classes+'" href="'+link(id)+'">'+e(t(label))+'</a>';
const boxes=list=>'<div class="cards">'+list.map(([h,p])=>'<article class="card"><h3>'+e(t(h))+'</h3><p>'+e(t(p))+'</p></article>').join('')+'</div>';
function show(){
document.documentElement.lang=lang;
document.documentElement.dir=lang==='ur'?'rtl':'ltr';
const page=pages[key], isHome=!key;
const links=nav.map(([p,...n])=>'<a href="'+link(p)+'"'+(p===key?' aria-current="page"':'')+'>'+e(t(n))+'</a>').join('');
document.title=t(nav.find(a=>a[0]===key).slice(1))+' | '+t(brand);
document.querySelector('#header').innerHTML='<div class="notice">'+e(t(ui.preview))+'</div><div class="bar"><div class="wrap"><a class="brand" href="'+link('')+'">'+mark+'<span>'+e(t(brand))+'<br><small>'+e(t(ui.place))+'</small></span></a><div class="lang" aria-label="Language">'+langs.map((l,j)=>'<button type="button" lang="'+l+'" data-lang="'+l+'" aria-pressed="'+(lang===l)+'">'+labels[j]+'</button>').join('')+'</div><button type="button" class="menu" aria-expanded="false" aria-controls="navigation">'+e(t(ui.menu))+'</button></div><nav id="navigation" class="nav" aria-label="Main navigation"><div class="wrap">'+links+'</div></nav></div>';
document.querySelector('#footer').innerHTML='<div class="wrap"><strong>'+e(t(brand))+'</strong><span>'+e(t(ui.place))+' · <a href="'+link('contact')+'">'+e(t(nav[7].slice(1)))+'</a></span></div>';
let body='<section class="hero '+(isHome?'':'inner')+'"><div class="intro"><span class="kicker">'+e(t(page.k))+'</span><h1>'+e(t(page.h))+'</h1><p>'+e(t(page.p))+'</p>'+(isHome?'<div class="actions">'+item('courses',ui.find,'btn light')+item('admissions',ui.apply,'btn ghost')+'</div>':'')+'</div>'+(isHome?art():'')+'</section>';
if(isHome||key==='courses')body+='<section class="section"><h2>'+e(t(ui.find))+'</h2>'+boxes(courses)+'</section>';
if(page.cards)body+='<section class="section">'+boxes(page.cards)+'</section>';
if(key==='contact') body+='<section class="section card"><h2>'+e(t(ui.office))+'</h2><p>'+e(t(ui.officehold))+'</p><a class="btn" style="margin-top:1rem" href="https://www.google.com/maps/search/?api=1&amp;query=Madrasa%20Ayesha%20Niswan%20Trust%2C%20Ongole" target="_blank" rel="noopener noreferrer">'+e(t(ui.map))+'</a></section>';
if(key==='donate') body+='<section class="section card"><h2>'+e(t(ui.bank))+'</h2><p>'+e(t(ui.bankhold))+'</p></section>';
if(key==='gallery') body+='<section class="cards gallery">'+[ui.gallery,ui.arrival,ui.activities].map((n,j)=>'<button class="card gallery-item" type="button" data-photo="'+j+'">'+art(j+1)+'<strong>'+e(t(n))+'</strong></button>').join('')+'</section><dialog id="photo"><form method="dialog" style="padding:0;border:0"><button class="btn" type="submit" aria-label="Close" style="float:inline-end">×</button><h2></h2><div class="photo-art"></div></form></dialog>';
if(key==='admissions'){
 const field=(l,n,extra='')=>'<label>'+e(t(l))+'<input name="'+n+'" required maxlength="100" '+extra+'></label>';
 body+='<section class="section"><form id="admit" autocomplete="off"><div class="inputs">'+field(ui.names,'student')+field(ui.guardian,'guardian')+field(ui.phone,'phone','type="tel" inputmode="tel" pattern="\+?[0-9 ]{7,20}"')+'<label>'+e(t(ui.prog))+'<select name="programme" required><option value="">'+e(t(ui.choose))+'</option>'+courses.map(([name])=>'<option>'+e(t(name))+'</option>').join('')+'</select></label><label class="full">'+e(t(ui.notes))+'<textarea name="notes" rows="3" maxlength="500"></textarea></label></div><div class="actions"><button type="submit" class="btn">'+e(t(ui.draft))+'</button></div></form><div class="form-output" hidden><label>'+e(t(ui.ready))+'<textarea rows="5" readonly></textarea></label><button class="btn" type="button" data-copy>'+e(t(ui.copy))+'</button><span class="status" role="status"></span></div></section>';
}
if(isHome||key==='about'||key==='courses'||key==='achievements') body+='<section class="section"><h2>'+e(t(ui.next))+'</h2><div class="actions">'+item('admissions',ui.apply)+item('contact',nav[7].slice(1))+'</div></section>';
document.querySelector('#main').innerHTML=body;
document.querySelector('.lang').addEventListener('click',ev=>{if(langs.includes(ev.target.dataset.lang))location.href=link(key,ev.target.dataset.lang);});
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',document.querySelector('.nav').classList.toggle('shown'));});
document.querySelectorAll('[data-photo]').forEach((button,j)=>button.addEventListener('click',()=>{const d=document.querySelector('#photo');d.querySelector('h2').textContent=button.querySelector('strong').textContent;d.querySelector('.photo-art').innerHTML=art(j+6);d.showModal();}));
const form=document.querySelector('#admit');
if(form){
 const out=document.querySelector('.form-output'), draft=out.querySelector('textarea');
 form.addEventListener('submit',event=>{event.preventDefault();const f=new FormData(form);draft.value=[t(ui.apply),...[[ui.names,'student'],[ui.guardian,'guardian'],[ui.phone,'phone'],[ui.prog,'programme'],[ui.notes,'notes']].filter(([,id])=>String(f.get(id)||'').trim()).map(([label,id])=>t(label)+': '+f.get(id))].join('\n');out.hidden=false;out.querySelector('.status').textContent='';draft.focus();});
 out.querySelector('[data-copy]').addEventListener('click',async()=>{draft.select();try{await navigator.clipboard.writeText(draft.value);out.querySelector('.status').textContent=' '+t(ui.copied);}catch{}});
}
}
show();
