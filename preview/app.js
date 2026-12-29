/* Kareem Alaa — portfolio, direction 2 build (preview)
   Content comes from the existing Pages CMS files in ../content/*.json
   and media from ../assets/*, so the dashboard keeps working unchanged. */

const BASE = "../";            // content + assets root (this preview lives in /preview/)
const WA = "201207537436";     // business WhatsApp

/* ---- casual content protection: no right-click, no drag-save ---- */
(function(){
  const isMedia=t=>!!t&&(t.tagName==="IMG"||t.tagName==="VIDEO"||t.tagName==="CANVAS");
  const near=t=>!!t&&t.closest&&!!t.closest(".thumb,.ph,.reelcard,.panel,.filmcard,dialog");
  document.addEventListener("contextmenu",e=>{if(isMedia(e.target)||near(e.target))e.preventDefault()},true);
  document.addEventListener("dragstart",e=>{if(isMedia(e.target)||near(e.target))e.preventDefault()},true);
})();

/* ---- UI strings that are not in the CMS files ---- */
const EXTRA={
  ar:{
    avail:"متاح لمشاريع جديدة", stat_years:"سنين خبرة", stat_works:"عمل منشور", stat_fields:"تخصصات: مونتاج · موشن · AI · تصوير · كتابة محتوى",
    float_works:"عمل منشور", float_years:"سنين خبرة",
    film_watch:"شاهد الفيلم بالصوت", film_full:"الفيلم كامل، بالصوت",
    kicker_featured:"أعمال مختارة", featured_title:"شغل أفتخر بيه",
    kicker_archive:"الأرشيف", kicker_services:"الخدمات",
    all_work:"كل الأعمال", work_unit:"عمل", email:"البريد الإلكتروني",
    cert_open:"افتح الشهادة", menu:"القائمة", close:"إغلاق"
  },
  en:{
    avail:"Available for new projects", stat_years:"years of experience", stat_works:"published works", stat_fields:"specialisms: edit · motion · AI · filming · copywriting",
    float_works:"published works", float_years:"years of experience",
    film_watch:"watch the film with sound", film_full:"the full film, with sound",
    kicker_featured:"Selected work", featured_title:"Work I'm proud of",
    kicker_archive:"Archive", kicker_services:"Services",
    all_work:"All work", work_unit:"works", email:"Email",
    cert_open:"open the certificate", menu:"Menu", close:"Close"
  }
};

let T={ar:{},en:{}}, WORKS=[], FILM={}, ABOUT={}, REEL={};
let lang=localStorage.getItem("lang")||"ar", cat="all";
const qs=new URLSearchParams(location.search);
if(qs.get("lang")) lang=qs.get("lang");
if(qs.get("palette")) document.documentElement.dataset.palette=qs.get("palette");
document.body.dataset.film = qs.get("film")==="block" ? "block" : "hero";

const asset=p=>{p=String(p||"").trim(); if(!p) return ""; if(/^(https?:)?\/\//.test(p)) return p; return BASE+p.replace(/^\.?\//,"");};
const driveEmbed=u=>{u=String(u||"").trim();const m=u.match(/drive\.google\.com\/file\/d\/([-\w]{10,})/)||u.match(/[?&]id=([-\w]{10,})/);return (m&&/drive\.google/.test(u))?"https://drive.google.com/file/d/"+m[1]+"/preview":u};
const ytId=u=>{u=String(u||"").trim();const m=u.match(/shorts\/([-\w]{6,})/)||u.match(/[?&]v=([-\w]{6,})/)||u.match(/youtu\.be\/([-\w]{6,})/)||u.match(/embed\/([-\w]{6,})/);return m?m[1]:"";};

const dlg=document.getElementById("dlg");
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function cardHTML(w,i,n){
  const play=!!(w.video||w.youtube);
  const media=w.image
    ? `<img src="${asset(w.image)}" alt="" loading="lazy">${w.video?'<video class="pv" muted loop playsinline preload="none" aria-hidden="true"></video>':''}<span class="wm" aria-hidden="true">K.A</span>${play?'<span class="play" aria-hidden="true">▶</span>':''}`
    : `<div class="ph"><span>▶</span></div>`;
  const inner=`<div class="thumb">${media}${n?`<span class="n">${n}</span>`:""}</div>
    <div class="meta"><h3>${esc(w[lang].t)}</h3><span class="cat">${esc(T[lang][w.cat]||w.cat)}</span></div>`;
  if(play) return `<button class="card" type="button" data-i="${i}">${inner}</button>`;
  return w.link?`<a class="card" href="${esc(w.link)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="card">${inner}</div>`;
}

function panelHTML(w,i,cls,tall){
  return `<button class="panel ${cls}${tall?" tall":""}" type="button" data-i="${i}">
    <div class="shot"><img src="${asset(w.image)}" alt="" loading="lazy">${w.video?'<video class="pv" muted loop playsinline preload="none" aria-hidden="true"></video>':""}
      <span class="wm" aria-hidden="true">K.A</span><span class="play" aria-hidden="true">▶</span></div>
    <div><span class="cat">${esc(T[lang][w.cat]||w.cat)}</span>
      <h3 style="margin-top:8px">${esc(w[lang].t)}</h3>
      ${tall?`<p style="margin-top:8px">${esc(w[lang].d)}</p>`:""}
    </div></button>`;
}
function miniHTML(w,i){
  return `<button class="mini" type="button" data-i="${i}">
    <div class="shot"><img src="${asset(w.image)}" alt="" loading="lazy">${w.video?'<video class="pv" muted loop playsinline preload="none" aria-hidden="true"></video>':""}</div>
    <div><span class="cat">${esc(T[lang][w.cat]||w.cat)}</span><h3>${esc(w[lang].t)}</h3></div></button>`;
}

function render(){
  const t=T[lang], x=EXTRA[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-t]").forEach(e=>{const v=t[e.dataset.t]; if(v!=null) e.textContent=v;});
  document.querySelectorAll("[data-x]").forEach(e=>{const v=x[e.dataset.x]; if(v!=null) e.textContent=v;});
  document.getElementById("lang").textContent=lang==="ar"?"EN":"عربي";
  document.getElementById("menu").setAttribute("aria-label",x.menu);
  dlg.querySelector(".x").setAttribute("aria-label",x.close);
  document.querySelectorAll('[data-fill="works"]').forEach(e=>e.textContent=WORKS.length);
  document.title=lang==="ar"?"كريم علاء | Kareem Alaa":"Kareem Alaa | كريم علاء";

  /* film: hero card or its own block */
  const heroVideo=document.getElementById("reelvideo");
  const heroBtn=document.getElementById("reelbtn");
  if(document.body.dataset.film==="block"){
    const first=WORKS.find(w=>w.feat)||WORKS[0];
    heroVideo.removeAttribute("src"); heroVideo.style.display="none";
    let img=heroBtn.querySelector("img");
    if(!img){img=document.createElement("img"); heroBtn.insertBefore(img,heroBtn.firstChild);}
    img.style.display=""; img.src=asset(first.image); img.alt="";
    heroBtn.dataset.i=WORKS.indexOf(first);
    heroBtn.querySelector(".cap").innerHTML=`<span>${esc(first[lang].t)}</span>`;
    const fv=document.getElementById("filmvideo");
    if(!fv.getAttribute("src")){fv.poster=asset(FILM.hero_poster||""); fv.src=asset(FILM.hero_video||"");}
  }else{
    const img=heroBtn.querySelector("img"); if(img) img.remove();
    heroVideo.style.display="";
    if(!heroVideo.getAttribute("src")){heroVideo.poster=asset(FILM.hero_poster||""); heroVideo.src=asset(FILM.hero_video||"");}
    heroBtn.removeAttribute("data-i");
    heroBtn.querySelector(".cap").innerHTML=`<span>${esc(t.film_t)}</span> · <span>${esc(x.film_watch)}</span>`;
  }

  /* about */
  const ap=document.getElementById("aboutphoto");
  if(ABOUT.photo){ap.src=asset(ABOUT.photo);} ap.alt=t.alt_about||"";

  /* form types */
  const fs=document.getElementById("ftype"); const sel=fs.selectedIndex>=0?fs.selectedIndex:0;
  fs.innerHTML=(t.types||[]).map(v=>`<option>${esc(v)}</option>`).join(""); fs.selectedIndex=sel;

  /* filters */
  document.getElementById("filters").innerHTML=["all","edit","motion","ai"]
    .map(c=>`<button type="button" class="${c===cat?"on":""}" data-c="${c}">${esc(t[c])}</button>`).join("");

  /* featured panels */
  const feat=WORKS.map((w,i)=>({w,i})).filter(o=>o.w.feat&&(cat==="all"||o.w.cat===cat));
  const fe=document.getElementById("featured");
  if(!feat.length){fe.innerHTML="";fe.style.display="none";}
  else{
    fe.style.display="";
    const [a,b,c,...rest]=feat;
    let colA=a?panelHTML(a.w,a.i,"p1",true):"";
    let colB=[b?panelHTML(b.w,b.i,"p2"):"", c?panelHTML(c.w,c.i,"p3"):""].join("");
    let wide="";
    if(rest.length===1){ wide=panelHTML(rest[0].w,rest[0].i,"p3 wide",false); }
    else if(rest.length>1){ colA+=`<div class="panel p2"><div class="stack">${rest.map(o=>miniHTML(o.w,o.i)).join("")}</div></div>`; }
    fe.innerHTML=`<div class="stack">${colA}</div><div class="stack">${colB}</div>${wide}`;
  }

  /* work grid */
  const grid=WORKS.map((w,i)=>({w,i})).filter(o=>!o.w.feat&&(cat==="all"||o.w.cat===cat));
  document.getElementById("grid").innerHTML=grid.map((o,n)=>cardHTML(o.w,o.i,String(n+1).padStart(2,"0"))).join("");

  /* wire cards */
  document.querySelectorAll("#featured [data-i], #grid [data-i]").forEach(el=>{
    el.onclick=()=>openVideo(WORKS[Number(el.dataset.i)]);
  });
  if(matchMedia("(hover:hover) and (pointer:fine)").matches){
    document.querySelectorAll("[data-i]").forEach(el=>{
      const v=el.querySelector("video.pv"); if(!v) return;
      const w=WORKS[Number(el.dataset.i)];
      el.addEventListener("mouseenter",()=>{ if(!v.getAttribute("src")&&w.video) v.src=asset(w.video); v.classList.add("on"); v.play().catch(()=>{}); });
      el.addEventListener("mouseleave",()=>{ v.pause(); v.classList.remove("on"); try{v.currentTime=0}catch(e){} });
    });
  }
  document.querySelectorAll("#filters button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;render();setWorkHash();});
}

/* ---- dialogs ---- */
function openVideo(w){
  if(!w) return;
  dlg.classList.remove("vert");
  const box=dlg.querySelector(".box");
  if(w.video){
    box.innerHTML=`<div class="pwrap"><video src="${asset(w.video)}" controls controlsList="nodownload noplaybackrate" disablepictureinpicture autoplay playsinline preload="metadata"></video><span class="wm" aria-hidden="true">K.A</span></div><p>${esc(w[lang].t)}</p>`;
    dlg.showModal();
    const v=box.querySelector("video"); const pr=v&&v.play(); if(pr&&pr.catch)pr.catch(()=>{});
    return;
  }
  if(w.youtube){
    const id=ytId(w.youtube); if(!id) return;
    dlg.classList.add("vert");
    box.innerHTML=`<div class="pwrap"><iframe src="https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="${esc(w[lang].t)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe><span class="wm" aria-hidden="true">K.A</span></div><p>${esc(w[lang].t)}</p>`;
    dlg.showModal();
  }
}
function openFilm(){
  const box=dlg.querySelector(".box");
  dlg.classList.remove("vert");
  box.innerHTML=`<div class="pwrap"><iframe src="${REEL.embed||""}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${esc(T[lang].film_t)}"></iframe><span class="wm" aria-hidden="true">K.A</span></div><p>${esc(T[lang].film_t)}</p>`;
  dlg.showModal();
}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.classList.contains("x"))dlg.close()});
dlg.addEventListener("close",()=>{dlg.querySelector(".box").innerHTML="";dlg.classList.remove("vert")});
document.getElementById("reelbtn").onclick=e=>{
  const i=e.currentTarget.dataset.i;
  if(document.body.dataset.film==="block"&&i!==undefined&&i!==""){openVideo(WORKS[Number(i)]);return;}
  openFilm();
};
document.getElementById("filmbtn2").onclick=openFilm;

/* ---- language + menu ---- */
document.getElementById("lang").onclick=()=>{lang=lang==="ar"?"en":"ar";localStorage.setItem("lang",lang);render();};
const navEl=document.getElementById("nav"), menuBtn=document.getElementById("menu"), headerEl=document.querySelector(".nav");
function setMenu(open){headerEl.classList.toggle("open",open);menuBtn.setAttribute("aria-expanded",open?"true":"false");}
menuBtn.onclick=e=>{e.stopPropagation();setMenu(!headerEl.classList.contains("open"));};
navEl.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("click",e=>{if(!e.target.closest(".nav"))setMenu(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false);});

/* ---- section links: every section and every filter has its own hash ---- */
const SECTIONS=["work","about","services","contact","featured-sec","film"];
function hashTarget(h){
  const s=String(h||"").replace(/^#/,"");
  if(SECTIONS.indexOf(s)>-1) return {id:s,cat:s==="work"?"all":null};
  const m=s.match(/^work-(all|edit|motion|ai)$/);
  if(m) return {id:"work",cat:m[1]};
  return null;
}
const headerH=()=>{const h=document.querySelector(".nav");return h?Math.round(h.getBoundingClientRect().height):0;};
function sectionTop(id){const el=document.getElementById(id);if(!el)return null;return Math.max(0,Math.round(el.getBoundingClientRect().top+window.scrollY-headerH()-10));}
function scrollToSection(id,behavior){const y=sectionTop(id);if(y===null)return;window.scrollTo({top:y,behavior:behavior||"smooth"});}
function setWorkHash(){const want=cat&&cat!=="all"?"#work-"+cat:"#work";if(location.hash!==want)history.replaceState(null,"",want);}
function alignToHash(behavior){const t=hashTarget(location.hash);if(!t)return;if(t.cat&&t.cat!==cat){cat=t.cat;render();}scrollToSection(t.id,behavior);}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  const t=hashTarget(a.getAttribute("href")); if(!t) return;
  a.addEventListener("click",e=>{
    e.preventDefault();
    if(t.cat&&t.cat!==cat){cat=t.cat;render();}
    const want=t.cat&&t.cat!=="all"?"#work-"+t.cat:"#"+t.id;
    if(location.hash!==want) history.pushState(null,"",want);
    setMenu(false); scrollToSection(t.id,"smooth");
  });
});
window.addEventListener("hashchange",()=>alignToHash("smooth"));
window.addEventListener("popstate",()=>alignToHash("smooth"));

/* ---- contact form -> WhatsApp ---- */
const cf=document.getElementById("cform");
cf.addEventListener("submit",e=>{
  e.preventDefault();
  const t=T[lang], n=cf.name.value.trim(), d=cf.details.value.trim(), er=document.getElementById("ferr");
  if(!n||!d){er.textContent=t.f_err;er.hidden=false;return;}
  er.hidden=true;
  const msg=`${t.wa_hi}\n${t.wa_n}: ${n}\n${t.wa_t}: ${cf.type.value}\n${t.wa_d}: ${d}`;
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank","noopener");
});

/* ---- boot ---- */
async function boot(){
  const files=["hero","about","services","contact","works","film"];
  try{
    const data=await Promise.all(files.map(n=>fetch(BASE+"content/"+n+".json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error(n);return r.json();})));
    const [hero,about,services,contact,works,film]=data;
    ["ar","en"].forEach(l=>{T[l]=Object.assign({},hero[l],about[l],services[l],contact[l],works[l],film[l]);});
    WORKS=works.items||[]; ABOUT=about; FILM=film;
    /* preview only: «فيلم سياحي» / "Tourism film" sits at the end of the grid.
       Go-live: move that entry to the bottom of content/works.json (or keep this block). */
    const isTour=w=>!!w&&!!w.ar&&!!w.en&&(w.ar.t==="فيلم سياحي"||w.en.t==="Tourism film");
    const tour=WORKS.filter(isTour);
    if(tour.length) WORKS=WORKS.filter(w=>!isTour(w)).concat(tour);
    REEL={embed:driveEmbed(film.embed),video:film.hero_video||"",poster:film.hero_poster||""};
    const ht=hashTarget(location.hash); if(ht&&ht.cat) cat=ht.cat;
    render();
    if(location.hash) setTimeout(()=>alignToHash("instant"),60);
  }catch(err){
    console.error(err);
    document.getElementById("top").insertAdjacentHTML("afterbegin",'<p style="padding:28px;text-align:center">تعذر تحميل محتوى الموقع. / Could not load the site content.</p>');
  }
}
boot();
