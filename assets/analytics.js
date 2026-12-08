/* Separate opt-in for analytics and advertising; no tracking scripts before consent. */
(function(){
'use strict';
var ID='G-3GQJSBJ99S',KEY='marqe-analytics-consent-v1',choice=null,loaded=false,started=false;
var PIXEL='1820300659249910',MKEY='marqe-marketing-consent-v1',marketing=null,pixelLoaded=false;
var copy={"pl": ["Ustawienia prywatności", "Wybierz, na co się zgadzasz. Google Analytics mierzy ruch na stronie. Meta Pixel mierzy skuteczność reklam i pomaga dopasować reklamy. Nie przesyłamy treści formularza ani danych kontaktowych. Wybór możesz później zmienić.", "Zapisz wybór", "Odrzuć wszystkie", "Ustawienia prywatności", "Polityka prywatności", "Analityka — Google Analytics", "Reklama — Meta Pixel"], "en": ["Privacy settings", "Choose what you allow. Google Analytics measures website traffic. Meta Pixel measures advertising performance and helps personalise ads. We do not send form contents or contact details. You can change your choice later.", "Save choices", "Reject all", "Privacy settings", "Privacy policy", "Analytics — Google Analytics", "Advertising — Meta Pixel"], "uk": ["Налаштування приватності", "Обери, на що погоджуєшся. Google Analytics вимірює відвідування сайту. Meta Pixel вимірює ефективність реклами та допомагає персоналізувати її. Не передаємо текст форми чи контактні дані. Вибір можна змінити пізніше.", "Зберегти вибір", "Відхилити все", "Налаштування приватності", "Політика конфіденційності", "Аналітика — Google Analytics", "Реклама — Meta Pixel"], "ru": ["Настройки приватности", "Выбери, на что соглашаешься. Google Analytics измеряет посещения сайта. Meta Pixel измеряет эффективность рекламы и помогает персонализировать её. Не передаём текст формы и контактные данные. Выбор можно изменить позже.", "Сохранить выбор", "Отклонить всё", "Настройки приватности", "Политика конфиденциальности", "Аналитика — Google Analytics", "Реклама — Meta Pixel"]};
function language(){return document.documentElement.lang in copy?document.documentElement.lang:'pl'}
try{var saved=JSON.parse(localStorage.getItem(KEY));if(saved&&Date.now()-saved.at<180*86400000)choice=saved.value}catch(e){}
try{var m=JSON.parse(localStorage.getItem(MKEY));if(m&&Date.now()-m.at<180*86400000&&/^(granted|denied)$/.test(m.value))marketing=m.value}catch(e){}
window.dataLayer=window.dataLayer||[];
function tag(){window.dataLayer.push(arguments)}
tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
function page(){var u=new URL(location.href),clean=new URL(u.origin+u.pathname);clean.searchParams.set('lang',language());['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){var v=u.searchParams.get(k);if(v&&/^[a-zA-Z0-9_.-]{1,100}$/.test(v))clean.searchParams.set(k,v)});return clean.href}
function enable(){if(!/^G-[A-Z0-9]+$/.test(ID)||location.hostname!=='marqeagency.com')return;window['ga-disable-'+ID]=false;tag('consent','update',{analytics_storage:'granted'});if(!loaded){loaded=true;tag('js',new Date());tag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,page_location:page(),page_referrer:referrer()});var script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(script);tag('event','page_view',{page_location:page(),page_title:document.title,page_referrer:referrer(),site_language:language()})}}
function referrer(){try{var u=new URL(document.referrer);return u.origin+'/'}catch(e){return ''}}
function track(name,params){if(choice!=='granted'||!loaded)return;tag('event',name,Object.assign({site_language:language(),page_location:page()},params||{}))}
function enablePixel(){
 if(marketing!=='granted'||pixelLoaded||location.hostname!=='marqeagency.com')return;
 pixelLoaded=true;
 if(!window.fbq){var n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!window._fbq)window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];}
 window.fbq('consent','revoke');
 window.fbq('set','autoConfig',false,PIXEL);
 window.fbq('init',PIXEL);
 window.fbq('consent','grant');
 window.fbq('trackSingle',PIXEL,'PageView');
 var script=document.createElement('script');script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(script);
}
window.marqeTrack=function(name){if(name==='generate_lead'){track(name,{form_name:'contact_brief'});if(marketing==='granted'&&pixelLoaded)window.fbq('trackSingle',PIXEL,'Lead',{content_name:'contact_brief'});}};
function removeCookies(pattern){document.cookie.split(';').forEach(function(c){var name=c.split('=')[0].trim();if(!pattern.test(name))return;['',location.hostname,'.'+location.hostname].forEach(function(domain){document.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'')})})}
var panel=document.createElement('section');panel.className='analytics-consent';panel.setAttribute('aria-labelledby','analytics-title');panel.innerHTML='<h2 id="analytics-title"></h2><p></p><a class="analytics-policy" href="polityka-prywatnosci.html"></a><div class="consent-options"><label><input type="checkbox" id="consent-analytics"><span data-purpose="analytics"></span></label><label><input type="checkbox" id="consent-marketing"><span data-purpose="marketing"></span></label></div><div class="analytics-actions"><button type="button" data-choice="granted"></button><button type="button" data-choice="denied"></button></div>';document.body.appendChild(panel);
var settings=document.createElement('button');settings.type='button';settings.className='analytics-settings';(document.querySelector('.foot')||document.querySelector('main')||document.body).appendChild(settings);
function translate(){var c=copy[language()];panel.querySelector('h2').textContent=c[0];panel.querySelector('p').textContent=c[1];panel.querySelector('[data-choice="granted"]').textContent=c[2];panel.querySelector('[data-choice="denied"]').textContent=c[3];panel.querySelector('[data-purpose="analytics"]').textContent=c[6];panel.querySelector('[data-purpose="marketing"]').textContent=c[7];settings.textContent=c[4];panel.querySelector('a').textContent=c[5];panel.querySelector('a').href='polityka-prywatnosci.html?lang='+language()}
translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});panel.hidden=choice!==null&&marketing!==null;
panel.querySelector('#consent-analytics').checked=choice==='granted';panel.querySelector('#consent-marketing').checked=marketing==='granted';
settings.addEventListener('click',function(){panel.hidden=false;panel.querySelector('#consent-analytics').checked=choice==='granted';panel.querySelector('#consent-marketing').checked=marketing==='granted';panel.querySelector('button').focus()});
panel.addEventListener('click',function(e){
 var b=e.target.closest('[data-choice]');if(!b)return;
 var reject=b.dataset.choice==='denied';
 choice=!reject&&panel.querySelector('#consent-analytics').checked?'granted':'denied';
 marketing=!reject&&panel.querySelector('#consent-marketing').checked?'granted':'denied';
 try{localStorage.setItem(KEY,JSON.stringify({value:choice,at:Date.now()}));localStorage.setItem(MKEY,JSON.stringify({value:marketing,at:Date.now()}))}catch(e){}
 panel.hidden=true;
 if(choice==='denied'){window['ga-disable-'+ID]=true;tag('consent','update',{analytics_storage:'denied'});removeCookies(/^_ga(?:_|$)/);}
 if(marketing==='denied'){if(window.fbq)window.fbq('consent','revoke');removeCookies(/^_fb[pc]$/);}
 if((loaded&&choice==='denied')||(pixelLoaded&&marketing==='denied')){location.reload();return;}
 if(choice==='granted')enable();if(marketing==='granted')enablePixel();
 settings.focus({preventScroll:true});
});
if(choice==='granted')enable();if(marketing==='granted')enablePixel();
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var href=a.getAttribute('href')||'';if(href.startsWith('tel:'))track('click_phone');else if(href.startsWith('mailto:'))track('click_email');else if(a.hostname==='www.instagram.com'||a.hostname==='instagram.com')track('click_instagram',{link_group:a.closest('.work-row')?'case':'agency'})});
document.addEventListener('toggle',function(e){if(e.target.matches&&e.target.matches('.case-expanded')&&e.target.open)track('view_case_details',{case_name:e.target.closest('.work-row').dataset.title})},true);
var form=document.getElementById('leadForm');if(form)form.addEventListener('input',function(){if(!started&&choice==='granted'){started=true;track('form_start',{form_name:'contact_brief'})}});
var seen={};if('IntersectionObserver' in window){var observer=new IntersectionObserver(function(items){items.forEach(function(item){var id=item.target.id;if(item.isIntersecting&&!seen[id]&&choice==='granted'){seen[id]=true;track('view_section',{section_name:id})}})},{threshold:0});['work','services','contact'].forEach(function(id){var e=document.getElementById(id);if(e)observer.observe(e)})}
})();
