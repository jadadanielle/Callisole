function m_(){document.documentElement.classList.add("js");const e=(()=>{const n=(te,ce=document)=>ce.querySelector(te),o=(te,ce=document)=>[...ce.querySelectorAll(te)],a=(te,ce=0,de=1)=>Math.min(de,Math.max(ce,te)),l=(te,ce,de)=>te+(ce-te)*de,d=te=>te<.5?4*te*te*te:1-Math.pow(-2*te+2,3)/2,p=matchMedia("(max-width:860px)"),h=p.matches,f=matchMedia("(pointer:fine)").matches,g=matchMedia("(prefers-reduced-motion:reduce)").matches,y=new AbortController,b=y.signal;let v=!0,S=null;p.addEventListener("change",()=>location.reload(),{signal:b});
const serviceTrack=n("#service-track");
const serviceButtons=o("[data-service-step]");
const serviceCards=o(".plan",serviceTrack);
function updateServiceControls(){
  const limit=serviceTrack.scrollWidth-serviceTrack.clientWidth;
  serviceButtons[0].disabled=serviceTrack.scrollLeft<=1;
  serviceButtons[1].disabled=serviceTrack.scrollLeft>=limit-1;
}
function showServiceCard(card,behavior){
  if(!serviceTrack.contains(card))return;
  serviceTrack.scrollTo({left:card.offsetLeft,behavior});
}
serviceTrack.addEventListener("scroll",updateServiceControls,{passive:true,signal:b});
addEventListener("resize",updateServiceControls,{passive:true,signal:b});
serviceButtons.forEach(button=>button.addEventListener("click",()=>{
  const step=Number(button.dataset.serviceStep);
  const current=serviceCards.reduce((closest,card)=>
    Math.abs(card.offsetLeft-serviceTrack.scrollLeft)<Math.abs(closest.offsetLeft-serviceTrack.scrollLeft)?card:closest);
  showServiceCard(serviceCards[Math.max(0,Math.min(serviceCards.length-1,serviceCards.indexOf(current)+step))],g?"instant":"smooth");
},{signal:b}));
updateServiceControls();
function animateCampaignCount(panel){
  const counter=panel?.querySelector("[data-campaign-count]");
  if(g||!counter||counter.dataset.animated)return;
  counter.dataset.animated="true";
  const target=Number(counter.dataset.campaignCount), started=performance.now();
  function drawCount(now){
    if(!v)return;
    const progress=Math.min((now-started)/1400,1);
    counter.textContent=String(Math.round(target*(1-Math.pow(1-progress,4))));
    if(progress<1)requestAnimationFrame(drawCount);
  }
  requestAnimationFrame(drawCount);
}
const T={ads:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 13V8M8 13V3M13 13V6"/></svg>',search:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7" cy="7" r="4"/><path d="M10.2 10.2 13.5 13.5"/></svg>',pound:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.6C10.4 3.4 9.4 2.8 8.2 2.8 6.6 2.8 5.6 4 5.6 5.6c0 2.2 1 3.2 0 7.4h6M4 8.6h5"/></svg>',up:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>',call:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3.5c0 5.2 4.3 9.5 9.5 9.5l.9-2.6-2.6-1.3-1.2 1.2C8 9.600 6.400 8 5.700 6.400l1.200-1.200L5.600 2.600z"/></svg>',cal:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M2.500 7h11M5.500 2v3M10.500 2v3"/></svg>',site:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="3" width="12" height="10" rx="2"/><path d="M2 6.500h12"/></svg>'},j=[{"id":"ads39","ic":"amber","icon":"site","k":"Website","t":"Photography","s":"Shots By Sten","col":0,"val":1,"cs":"shots-by-sten","href":"https://shotsbysten.com/"},{"id":"seo19","ic":"green","icon":"site","k":"Website","t":"Beauty","s":"Snob Beauty","col":1,"val":1,"cs":"snob-beauty","href":"https://snobbeauty.co/"},{"id":"ads12","ic":"amber","icon":"up","k":"Brand","t":"Identity","s":"Brand in Motion","col":0,"val":1,"cs":"brand-in-motion","href":"https://callisole.com/#work"},{"id":"site","ic":"ink","icon":"site","k":"Website","t":"Lead capture","s":"Forms and CRM","col":2,"val":1},{"id":"seo7","ic":"blue","icon":"up","k":"Editorial","t":"Direction","s":"Studio Editorial","col":1,"val":1,"cs":"studio-editorial","href":"https://callisole.com/#work"},{"id":"call","ic":"paper","icon":"call","k":"AI agent","t":"Conversations","s":"Around the clock","col":2,"val":1},{"id":"ads24","ic":"coral","icon":"site","k":"Website","t":"Hospitality","s":"Universal Grooming","col":0,"val":1,"cs":"universal-grooming","href":"https://universalgroominglounge.com/"},{"id":"book","ic":"green","icon":"cal","k":"Booking","t":"Follow up","s":"Connected calendar","col":2,"val":1}],w=Object.fromEntries(j.map(te=>[te.id,te]));
const workflowCards={"ads39":{"icon":"site","k":"Website","t":"First visit","s":"Find the business","href":"https://callisole.com/#services"},"ads24":{"icon":"site","k":"Website","t":"Service page","s":"Explore an offer","href":"https://callisole.com/#services"},"ads12":{"icon":"site","k":"Website","t":"Inquiry form","s":"Take the next step","href":"https://callisole.com/#services"},"seo19":{"icon":"call","k":"AI agent","t":"Conversation","s":"Ask a question","href":"https://callisole.com/services/ai-chatbots"},"seo7":{"icon":"call","k":"AI agent","t":"Qualification","s":"Share project details","href":"https://callisole.com/services/ai-chatbots"},"site":{"icon":"site","k":"Automation","t":"CRM handoff","s":"Save the inquiry","href":"https://callisole.com/services/business-automation"},"call":{"icon":"cal","k":"Automation","t":"Appointment","s":"Book a time","href":"https://callisole.com/services/business-automation"},"book":{"icon":"cal","k":"Automation","t":"Follow up","s":"Send a reminder","href":"https://callisole.com/services/business-automation"}}, digitalCards={"ads12":{"icon":"site","k":"Digital product","t":"Business profile","s":"One shareable link","href":"https://callisole.com/digital-business-profiles"},"seo7":{"icon":"up","k":"Digital product","t":"NFC card","s":"Tap to share","href":"https://callisole.com/nfc-business-cards"}};
function cardContent(card, mode) {
  const variant = mode === "workflow" ? workflowCards[card.id] : mode === "digital" ? digitalCards[card.id] : undefined;
  return variant ? {...card, ...variant} : card;
}
function z(te,ce){const de=document.createElement(te.href?"a":"div");return de.className="g"+(te.dk?" dk":"")+(ce?" "+ce:""),te.href&&(de.href=te.href,de.target="_blank",de.rel="noopener",de.title="Explore "+te.t),de.innerHTML='<div class="gi"><div class="gh"><span class="ic '+te.ic+'">'+T[te.icon]+'</span><span class="k">'+te.k+"</span></div>"+(te.dash?'<div class="dash">'+te.dash+"</div>":(te.big?'<div class="big">'+te.big+"</div>":'<div class="t">'+te.t+"</div>")+'<div class="s">'+te.s+"</div>")+"</div>",de}const k=[{"id":"ads39","k":"Website","who":"Shots By Sten","big":"Shots By Sten","d":"Creative photography","st":[["Client","Shots By Sten"],["Industry","Photography"],["Work","Web design"],["Focus","Creative portfolio"]]},{"id":"seo19","k":"Website","who":"Snob Beauty","big":"Snob Beauty","d":"Cosmetics and luxe glam","st":[["Client","Snob Beauty"],["Industry","Beauty"],["Work","Web design"],["Focus","Brand presentation"]]},{"id":"ads24","k":"Website","who":"Universal Grooming","big":"Universal Grooming","d":"Lifestyle and hospitality","st":[["Client","Universal Grooming Lounge"],["Industry","Hospitality"],["Work","Web design"],["Focus","Digital presence"]]},{"id":"seo7","k":"Studio concept","who":"Studio Editorial","big":"Studio Editorial","d":"Editorial direction","st":[["Collection","Studio Editorial"],["Work","Creative direction"],["Format","Editorial"],["Focus","Visual storytelling"]]},{"id":"ads12","k":"Studio concept","who":"Brand in Motion","big":"Brand in Motion","d":"Visual identity","st":[["Collection","Brand in Motion"],["Work","Brand identity"],["Format","Concept"],["Focus","Visual cohesion"]]},{"id":"campaign-extension","castId":"ads39","k":"Google Ads","who":"Extension company","big":"233 leads","d":"Azends Marketing reference","campaign":233,"screenshot":"/images/campaign-reference/ads-39k.webp","st":[["Leads","233"],["Industry","Home extensions"],["Channel","Google Ads"],["Source","Azends Marketing"]]},{"id":"campaign-construction","castId":"ads24","k":"Google Ads","who":"Construction company","big":"202 leads","d":"Azends Marketing reference","campaign":202,"screenshot":"/images/campaign-reference/ads-24k.webp","st":[["Leads","202"],["Industry","General construction"],["Channel","Google Ads"],["Source","Azends Marketing"]]}],R=n(".stephd"),M=n("#slot"),N=n(".segs");n("#step-total").textContent="of "+String(k.length).padStart(2,"0");
k.forEach((slide,index)=>{
  const card=w[slide.castId||slide.id];
  const image=slide.screenshot||"/images/work/"+card.cs+".webp";
  const href=slide.screenshot||card.href;
  const icon=slide.campaign?"ads":card.icon;
  const label=slide.k==="Studio concept"?"Studio work":slide.k;
  const badge=slide.k==="Studio concept"?'<span class="concept-tag">Concept</span>':"";
  const details=slide.st.map(([name,value])=>
    '<div><span class="mono">'+name+'</span><b'+
    (slide.campaign&&name==="Leads"?' data-campaign-count="'+slide.campaign+'"':"")+
    '>'+value+'</b></div>').join("");
  R.insertAdjacentHTML("beforeend",'<div class="sh'+(index?"":" on")+'"><b>'+slide.big+"</b><span>"+slide.d+"</span></div>");
  N.insertAdjacentHTML("beforeend","<i><b></b></i>");
  M.insertAdjacentHTML("beforeend",'<a class="panel p-res'+(slide.campaign?' campaign-panel':'')+'" href="'+href+'" target="_blank" rel="noopener">'+
    '<div class="gh"><span class="ic '+card.ic+'">'+T[icon]+'</span><span class="k">'+label+' · '+slide.who+'</span>'+badge+'</div>'+
    '<div class="phd"><b>'+slide.big+'</b><span>'+slide.d+'</span></div>'+
    '<div class="shot"><img src="'+image+'" alt="'+slide.who+(slide.campaign?' Google Ads dashboard':' design preview')+'"></div>'+
    '<div class="grid">'+details+'</div>'+
    '<div class="ok">'+(slide.campaign?'Azends Marketing reference<i>View screenshot</i>':'Callisole portfolio<i>Open →</i>')+'</div></a>');
});
o("[data-cards]").forEach(te=>te.dataset.cards.split(",").forEach(ce=>te.appendChild(z(cardContent(w[ce],te.closest("#channels")?"workflow":"work"),"st"))));const _=new IntersectionObserver(te=>te.forEach(ce=>{ce.isIntersecting&&(ce.target.classList.add("in"),_.unobserve(ce.target))}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});o(".rv,.wr").forEach(te=>_.observe(te)),o(".qa button").forEach((button,index,buttons)=>{
  const item=button.parentElement, answer=item.querySelector(".a");
  answer.id="callisole-faq-answer-"+(index+1);
  button.setAttribute("aria-controls",answer.id);
  button.setAttribute("aria-expanded",String(item.classList.contains("open")));
  button.addEventListener("click",()=>{
    const open=!item.classList.contains("open");
    buttons.forEach(other=>{
      const expanded=other===button&&open;
      other.parentElement.classList.toggle("open",expanded);
      other.setAttribute("aria-expanded",String(expanded));
    });
  });
});const I=[["shots-by-sten","Shots By Sten"],["snob-beauty","Snob Beauty"],["universal-grooming","Universal Grooming Lounge"],["studio-editorial","Studio Editorial"]],G=n("#reels");I.forEach(te=>{const ce=document.createElement("div");ce.className="reel",ce.innerHTML='<video muted loop playsinline preload="none" data-src="/images/work/'+te[0]+'.mp4"></video><span class="snd" aria-hidden="true">Ⅱ</span><span class="mono v">'+te[1]+"</span>",G.appendChild(ce)});const U=new IntersectionObserver(entries=>entries.forEach(entry=>{
  const video=entry.target;
  if(!entry.isIntersecting){video.pause();return}
  video.src ||= video.dataset.src;
  if(!g&&video.parentNode.dataset.paused!=="true")video.play().catch(()=>{});
}),{threshold:.5});
o(".reel video").forEach(video=>{
  const card=video.parentNode, button=card.querySelector(".snd");
  card.tabIndex=0;
  card.setAttribute("role","button");
  card.setAttribute("aria-label","Play or pause "+card.querySelector(".v").textContent);
  video.poster=video.dataset.src.replace(".mp4",".webp");
  const update=()=>{button.textContent=video.paused?"▶":"Ⅱ"};
  video.addEventListener("play",update);
  video.addEventListener("pause",update);
  const toggle=()=>{
    if(video.paused){card.dataset.paused="false";video.src ||= video.dataset.src;video.play().catch(()=>{})}
    else{card.dataset.paused="true";video.pause()}
  };
  card.addEventListener("click",toggle);
  card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();toggle()}});
  update();
  U.observe(video);
});const ie=[{"label":"New website","q":"I need a website that brings in inquiries.","a":"Start with a custom website. Typical timeline 4 to 8 weeks.","src":["ads39","seo19","ads24"]},{"label":"Faster follow up","q":"I want to follow up with leads faster.","a":"Start with an AI agent and automated follow up. Typical timeline 2 to 6 weeks.","src":["site","call","book"],"workflow":true},{"label":"Easy sharing","q":"I want an easier way to share my business.","a":"Start with a digital business profile and NFC card.","src":["ads12","seo7"],"digital":true},{"label":"Still deciding","q":"I’m not sure which service I need.","a":"Take the 2 minute assessment and we will point you to the right starting point.","src":["ads39","site"],"workflow":true,"assessment":true}];
const ae={on:!1,src:[],i:-1,mode:"work"};
let ee=0;
const ge=n("#chips"),Q=n("#askq"),$=n("#answer"),Z=n("#readfrom"),V=n("#m-src"),plannerCta=n("#planner-cta");
const projectUrl=plannerCta.getAttribute("href"), assessmentUrl="https://callisole.com/assessment";
const goalButtons=ie.map((goal,index)=>{
  const button=document.createElement("button");
  button.type="button";
  button.textContent=goal.label;
  button.setAttribute("aria-controls","answer");
  button.addEventListener("click",()=>H(index));
  ge.appendChild(button);
  return button;
});
n("#askgo").addEventListener("click",()=>H((ae.i+1)%ie.length));
function H(index,initial=false){
  const animation=++ee, goal=ie[index];
  ae.i=index;
  ae.src=goal.src;
  ae.mode=goal.digital?"digital":goal.workflow?"workflow":"work";
  ae.on=true;
  goalButtons.forEach((button,i)=>{
    button.classList.toggle("on",i===index);
    button.setAttribute("aria-pressed",String(i===index));
  });
  plannerCta.href=goal.assessment?assessmentUrl:projectUrl;
  plannerCta.textContent=goal.assessment?"Take the Assessment":"Start a Project";
  plannerCta.classList.toggle("solid",!goal.assessment);
  plannerCta.classList.toggle("line",!!goal.assessment);
  $.classList.remove("go");
  $.replaceChildren(...goal.a.split(/( +)/).map((part,i)=>{
    if(!part.trim())return document.createTextNode(part);
    const word=document.createElement("span");
    word.textContent=part;
    word.style.transitionDelay=(initial||g?0:i*18)+"ms";
    return word;
  }));
  if(initial||g)$.classList.add("go");
  else requestAnimationFrame(()=>{if(animation===ee)$.classList.add("go")});
  Z.classList.add("on");
  if(h)V.replaceChildren(...goal.src.map(id=>z(cardContent(w[id],ae.mode),"st")));
  if(initial||g){Q.textContent=goal.q;return}
  Q.textContent="";
  let length=0;
  function type(){
    if(!v||animation!==ee)return;
    Q.textContent=goal.q.slice(0,++length);
    if(length<goal.q.length)setTimeout(type,26);
  }
  type();
}
H(0,true);
const ye=n("#nav"),ve=o("[data-nav]"),ze=o("[data-dark]"),Se=o(".links a");function ue(){let te="";const ce=innerHeight;ve.forEach(de=>{const ke=de.getBoundingClientRect();ke.top<ce*.5&&ke.bottom>ce*.5&&(te=de.dataset.nav)}),Se.forEach(de=>de.classList.toggle("on",de.dataset.s===te)),ye.classList.toggle("dk",ze.some(de=>{const ke=de.getBoundingClientRect();return ke.top<32&&ke.bottom>32}))}const Re=n("#system"),qe=n("#results");
function sectionTop(section){
  if(section.id==="top")return 0;
  const pinned=!h&&["system","channels","results"].includes(section.id);
  return Math.max(0,section.getBoundingClientRect().top+scrollY-(pinned?0:h?56:64));
}
function jumpToHash(){
  const section=document.getElementById(location.hash.slice(1));
  if(section&&section.closest("#azh")){
    showServiceCard(section,"instant");
    scrollTo({top:sectionTop(section),behavior:"instant"});
  }
}
if(location.hash)requestAnimationFrame(()=>{if(v)jumpToHash()});
o('#azh a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
  const section=document.getElementById(link.hash.slice(1));
  if(!section)return;
  event.preventDefault();
  showServiceCard(section,g?"instant":"smooth");
  const top=sectionTop(section);
  S?S.scrollTo(top,{duration:1.4}):scrollTo({top,behavior:g?"instant":"smooth"});
},{signal:b}));function kt(){v=!1,y.abort(),_.disconnect(),U.disconnect(),S&&S.destroy(),o(".g").forEach(te=>te.remove()),["#reels","#chips",".stephd","#slot",".segs","#m-src","#answer","#askq"].forEach(te=>{const ce=n(te);ce&&(ce.innerHTML="")})}if(h){const te=n("#hero"), rail=n("#slot"), panels=o(".panel",rail), bars=o(".segs i");let ce=-1;
const syncPortfolio=()=>{
  const first=panels[0].offsetLeft;
  const closest=panels.reduce((best,panel,index)=>
    Math.abs(panel.offsetLeft-first-rail.scrollLeft)<Math.abs(panels[best].offsetLeft-first-rail.scrollLeft)?index:best,0);
  n("#stepno").textContent=String(closest+1).padStart(2,"0");
  animateCampaignCount(panels[closest]);
  bars.forEach((bar,index)=>bar.style.setProperty("--f",index<=closest?1:0));
};
rail.addEventListener("scroll",syncPortfolio,{passive:true,signal:b});
syncPortfolio();const de=()=>{const ke=Re.getBoundingClientRect();Re.style.setProperty("--sh",a((innerHeight-84-ke.top)/(innerHeight*.5)).toFixed(3));const Xe=g?0:+a(scrollY/(innerHeight*.82)).toFixed(3);Xe!==ce&&(ce=Xe,te.style.setProperty("--hp",Xe)),ue()};return addEventListener("scroll",de,{passive:!0,signal:b}),addEventListener("resize",de,{signal:b}),de(),kt}function Lt(){!v||S||!f||g||!window.Lenis||/nolenis/.test(location.search)||(S=new window.Lenis({lerp:.1}),window.__lenis=S)}Lt(),window.__azhLenis=Lt;const ft=n(".who"),bt=n("#fig2"),St=n("#slot"),It=n("#tray"),Bn=o(".pile"),Gt=n("#rowslot"),Y=n("#srcslot"),he=n("#channels"),xe=n("#end"),Be=o(".panel"),st=o(".sh"),ut=o(".segs i"),zt=n("#stepno"),Ot=o("[data-cnt]"),$e=944/1040;let Oe=innerWidth,Qe=innerHeight;const Rn=[-.47,-.67,-.77,-.5,.03,.47,.6,.5],pn=[-.42,-.12,.18,.43,.52,.24,-.11,-.45],tn=[-5,3,-4,5,-3,4,-5,6],vi=[0,1,6,5,4,2,3,7],eo=[0,0,2,1,1,0,1,2],bn=[3,2,3],wi=[-.06,.07,-.03],So=[-3,3,-2],jo=k.map(te=>te.castId||te.id),un=k.length,ts=n("#cast"),Pn=j.map((te,ce)=>({c:te,i:ce,el:ts.appendChild(z(te)),key:"hero",from:null,t0:0,done:!0,pose:null,mode:"work"}));let vn,js,qn=0,zo=!1;function L(te,ce,de){const ke=ce.width*.215*(de||1);return{x:ce.left+ce.width*(.5+Rn[te.i]),y:ce.top+ce.height*(.5+pn[te.i]),w:ke,h:ke*.8,r:tn[te.i],u:ke/10,o:1}}function ne(te){const ce=te.key,de=te.i;let ke,Xe,ot;if(ce==="hero"){const Et=vn.width*.16;return{x:vn.left+vn.width*(.5+Rn[de]*.35),y:vn.top+vn.height*(.5+pn[de]*.35),w:Et,h:Et*.8,r:0,u:Et/10,o:0}}if(ce==="away")return {...(te.pose||L(te,vn)),o:0};if(ce==="orbit")return L(te,vn);if(ce==="end")return L(te,js,1.02);if(ce==="dock")return ke=St.getBoundingClientRect(),{x:ke.left+ke.width/2,y:ke.top+ke.height/2,w:ke.width,h:ke.height,r:0,u:parseFloat(getComputedStyle(St).fontSize),o:1};if(ce==="tray"){ke=It.getBoundingClientRect(),Xe=Math.min(112,ke.width/4.4),ot=Xe*.8;const Et=vi[de];return{x:ke.left+Xe/2+Et*(ke.width-Xe)/7,y:ke.top+ke.height/2+(Et%2?7:-7),w:Xe,h:ot,r:(Et-3.5)*2.2,u:Xe/10,o:1}}if(ce==="board"){ke=Bn[te.c.col].getBoundingClientRect();const Et=eo[de],sn=bn[te.c.col];Xe=Math.min(ke.width*.76,140),ot=Xe*.8;const Me=Math.min((ke.height-ot)/Math.max(sn-1,1),ot*.66),Ln=ke.top+(ke.height-(ot+Me*(sn-1)))/2+ot/2;return{x:ke.left+ke.width/2+wi[Et]*ke.width,y:Ln+Me*Et,w:Xe,h:ot,r:So[Et],u:Xe/10,o:1}}if(ce==="src"){ke=Y.getBoundingClientRect();const Et=ae.src.length,sn=ae.src.indexOf(te.c.id);return Xe=Math.min(ke.width/(1+(Et-1)*.6),134),ot=Xe*.8,{x:ke.left+Xe/2+sn*Xe*.6,y:ke.top+ke.height/2+(sn%2?7:-5),w:Xe,h:ot,r:(sn-(Et-1)/2)*4,u:Xe/10,o:1}}ke=Gt.getBoundingClientRect();const Ct=ke.width/8;return Xe=Math.min(Ct*.8,134),ot=Xe*.8,{x:ke.left+Ct*(de+.5),y:ke.top+ke.height/2+(de%2?8:-8),w:Xe,h:ot,r:tn[de]*.5,u:Xe/10,o:ae.on?.3:1}}function me(scroll){
  const channels = he.getBoundingClientRect();
  const planner = qe.getBoundingClientRect();
  const closing = xe.getBoundingClientRect();
  const portfolio = Re.getBoundingClientRect();
  const inScene = (scene, offset) => scene.top < Qe * offset && scene.bottom > Qe * .2;
  if (inScene(closing, .85) && js.top < Qe * .9) return Pn.map(()=>"end");
  if (inScene(planner, .62)) return Pn.map(card=>ae.on&&ae.src.includes(card.c.id)?"src":"row");
  if (inScene(channels, .62)) {
    const progress = a(-channels.top / (channels.height-Qe));
    return Pn.map(card=>progress>.05+.8*vi[card.i]/8?"board":"tray");
  }
  if (portfolio.bottom <= Qe * .2) return Pn.map(()=>"away");
  if (scroll < 30) return Pn.map(()=>"hero");
  zo = St.getBoundingClientRect().top < Qe * .86;
  return Pn.map(card=>zo&&card.c.id===jo[qn]?"dock":"orbit");
}function we(te){const ce=d(a(te/(Qe*.85))),de=Math.min(Qe*.8,Oe*.39),ke=de*.62,Xe=l(ke,de,ce),ot=Oe*.5-ke*.52,Ct=Qe-ke*$e*.9,Et=Oe*.362-de/2,sn=(Qe-de*$e)/2+Qe*.04;ft.style.width=Xe.toFixed(1)+"px",ft.style.transform="translate3d("+l(ot,Et,ce).toFixed(1)+"px,"+l(Ct,sn,ce).toFixed(1)+"px,0)",ft.style.opacity=l(.3,1,a(te/(Qe*.4))).toFixed(3)}function Ye(te){if(!v)return;S&&S.raf(te);const ce=scrollY;Oe=innerWidth,Qe=innerHeight,we(ce),vn=ft.getBoundingClientRect(),js=bt.getBoundingClientRect();const de=Re.getBoundingClientRect(),ke=a(-de.top/(de.height-Qe));qn=Math.min(un-1,Math.floor(ke*un)),st.forEach((Me,Ln)=>Me.classList.toggle("on",Ln===qn)),ut.forEach((Me,Ln)=>Me.style.setProperty("--f",a(ke*un-Ln).toFixed(3))),zt.textContent="0"+(qn+1);const Xe=me(ce);let ot=-1;const Ct=[0,0,0];Pn.forEach((Me,Ln)=>{const cs=Xe[Ln];
const campaignSlide=cs==="dock"&&k[qn].campaign?k[qn]:null;
const mode=campaignSlide?campaignSlide.id:cs==="board"||cs==="tray"?"workflow":cs==="src"?ae.mode:cs==="row"?"workflow":cs==="away"?Me.mode:"work";
if(mode!==Me.mode){
  const card=z(campaignSlide?{...Me.c,icon:"ads",k:"Google Ads",t:campaignSlide.big,s:"Azends Marketing",href:campaignSlide.screenshot}:cardContent(Me.c,mode));
  card.style.cssText=Me.el.style.cssText;
  Me.el.replaceWith(card);
  Me.el=card;
  Me.mode=mode;
}
if(cs!==Me.key){Me.from=Me.pose||ne(Me);const ki=cs==="board"||cs==="dock"||Me.key==="dock"||cs==="src"?0:vi[Ln]*40;Me.key=cs,Me.t0=te+ki,Me.done=!1,Me.el.classList.remove("docked")}const ds=ne(Me);let Vt=ds;if(!Me.done&&Me.from){const ki=a((te-Me.t0)/(g?1:880)),$n=d(ki),on=Me.from;Vt={x:l(on.x,ds.x,$n),y:l(on.y,ds.y,$n)-Math.sin(Math.PI*$n)*18,w:l(on.w,ds.w,$n),h:l(on.h,ds.h,$n),r:l(on.r,ds.r,$n)+Math.sin(Math.PI*$n)*4,u:l(on.u,ds.u,$n),o:l(on.o,ds.o,$n)},ki>=1&&(Me.done=!0,Me.from=null,Vt=ds)}Me.pose=Vt;const to=Me.el.style;Vt.y<-260||Vt.y>Qe+260||Vt.o<.01?to.visibility="hidden":(to.visibility="",to.transform="translate3d("+(Vt.x-Vt.w/2).toFixed(1)+"px,"+(Vt.y-Vt.h/2).toFixed(1)+"px,0) rotate("+Vt.r.toFixed(2)+"deg)",to.width=Vt.w.toFixed(1)+"px",to.height=Vt.h.toFixed(1)+"px",to.fontSize=Vt.u.toFixed(2)+"px",to.opacity=Vt.o.toFixed(3)),Me.key==="dock"&&Me.done&&(Me.el.classList.add("docked"),ot=qn),Me.key==="board"&&(Me.done||te-Me.t0>520)&&(Ct[Me.c.col]+=Me.c.val)}),Be.forEach((Me,Ln)=>Me.classList.toggle("on",Ln===ot));animateCampaignCount(Be[ot]);const Et=he.getBoundingClientRect();if(Et.top<Qe&&Et.bottom>0){const Me=[String(Math.round(Ct[0])),String(Ct[1]),String(Ct[2])];Ot.forEach((Ln,cs)=>{Ln.textContent!==Me[cs]&&(Ln.textContent=Me[cs])})}ue(),nn(te),requestAnimationFrame(Ye)}const Pe=n("#ink"),Ke=Pe.getContext("2d"),gt=n("#ring");let mt=[],be=!1,nt=-99,at=-99,wn=0,Hn=0;const Mn=f&&!g;function zs(){Pe.width=innerWidth,Pe.height=innerHeight}zs(),addEventListener("resize",zs,{signal:b}),Mn&&(addEventListener("pointermove",te=>{nt=te.clientX,at=te.clientY;const ce=mt[mt.length-1];(!ce||Math.hypot(ce.x-nt,ce.y-at)>3)&&mt.push({x:nt,y:at,t:performance.now()}),mt.length>90&&mt.shift(),gt.classList.add("on")},{passive:!0,signal:b}),document.addEventListener("pointerover",te=>gt.classList.toggle("big",!!te.target.closest("a,button,.reel")),{signal:b}),document.addEventListener("pointerleave",()=>gt.classList.remove("on"),{signal:b}));function nn(te){if(!Mn)return;wn+=(nt-wn)*.22,Hn+=(at-Hn)*.22,gt.style.transform="translate3d("+wn.toFixed(1)+"px,"+Hn.toFixed(1)+"px,0)";const ce=760;for(;mt.length&&te-mt[0].t>ce;)mt.shift();if(mt.length<2){be&&(Ke.clearRect(0,0,Pe.width,Pe.height),be=!1);return}be=!0,Ke.clearRect(0,0,Pe.width,Pe.height),Ke.strokeStyle=Ke.fillStyle="#fff",Ke.lineCap="round",Ke.lineJoin="round";for(let de=1;de<mt.length;de++){const ke=mt[de-1],Xe=mt[de],ot=1-(te-Xe.t)/ce;Ke.lineWidth=Math.max(1,64*ot*ot),Ke.beginPath(),Ke.moveTo(ke.x,ke.y),Ke.lineTo(Xe.x,Xe.y),Ke.stroke()}}return requestAnimationFrame(Ye),kt})();if(!window.Lenis){var t=document.createElement("script");t.src="/home-v5/lenis.min.js",t.onload=function(){window.__azhLenis&&window.__azhLenis()},document.head.appendChild(t)}return function(){try{e()}catch{}document.documentElement.classList.remove("js")}}
m_();
const notice=document.querySelector(".cookie-notice");
try {
  if(!localStorage.getItem("cookie_consent"))notice.hidden=false;
} catch {
  notice.hidden=false;
}
notice.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>{
  try { localStorage.setItem("cookie_consent",button.value); } catch {}
  notice.hidden=true;
}));
