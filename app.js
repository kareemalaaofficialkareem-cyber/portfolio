/* ---- media guard: no right-click, no drag-to-save, no selection on the work ----
   Casual friction only. Screenshots cannot be blocked, the watermark is the real cover. */
(function(){
  const isMedia=t=>!!t&&(t.tagName==="IMG"||t.tagName==="VIDEO"||t.tagName==="CANVAS");
  const near=t=>!!t&&t.closest&&!!t.closest(".thumb,.portrait,.reel,video");
  document.addEventListener("contextmenu",e=>{if(isMedia(e.target)||near(e.target))e.preventDefault()},true);
  document.addEventListener("dragstart",e=>{if(isMedia(e.target)||near(e.target))e.preventDefault()},true);
  document.addEventListener("selectstart",e=>{if(near(e.target))e.preventDefault()},true);
})();

let T={ar:{},en:{}}, REEL={}, WORKS=[], FILM={}, ABOUT={};
const driveEmbed=u=>{u=String(u||"").trim();const m=u.match(/drive\.google\.com\/file\/d\/([-\w]{10,})/)||u.match(/[?&]id=([-\w]{10,})/);return (m&&/drive\.google/.test(u))?"https://drive.google.com/file/d/"+m[1]+"/preview":u};
const asset=(p,dir)=>{p=String(p||"").trim();if(!p)return "";if(/^(https?:)?\/\//.test(p))return p;if(p.charAt(0)==="/")p=p.slice(1);return p.indexOf("assets/")===0?p:dir+p};
let lang = localStorage.getItem("lang") || "ar", cat = "all";
const TH=new URLSearchParams(location.search).get("theme");if(TH)document.documentElement.dataset.theme=TH;
const LG=new URLSearchParams(location.search).get("lang");if(LG)lang=LG;
function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.getElementById("lang").textContent = lang==="ar" ? "EN" : "عربي";
  const mb=document.getElementById("menu");if(mb)mb.setAttribute("aria-label",lang==="ar"?"القائمة":"Menu");
  const abImg=document.querySelector("[data-alt]");if(abImg)abImg.alt=t.alt_about;
  const pImg=document.querySelector(".about-grid .portrait img");if(pImg&&ABOUT.photo)pImg.src=asset(ABOUT.photo,"assets/");
  const fImg=document.querySelector("#filmbtn .thumb img");if(fImg&&FILM.film_poster)fImg.src=asset(FILM.film_poster,"assets/reel/");
  document.title = lang==="ar" ? "كريم علاء | Kareem Alaa" : "Kareem Alaa | كريم علاء";
  document.getElementById("reel").innerHTML = REEL.video ? `<video src="${asset(REEL.video,"assets/reel/")}" poster="${asset(REEL.poster,"assets/reel/")}" autoplay muted loop playsinline disablepictureinpicture aria-hidden="true"></video>` : (REEL.embed ? `<iframe src="${REEL.embed}" allowfullscreen title="showreel"></iframe>` : `<div class="ph big"><span>▶</span><small>${t.reelph}</small></div>`);
  const fs=document.getElementById("ftype"), sel=fs.selectedIndex>=0?fs.selectedIndex:0;
  fs.innerHTML=t.types.map(x=>`<option>${x}</option>`).join(""); fs.selectedIndex=sel;
  document.getElementById("filters").innerHTML = ["all","edit","motion","ai"]
    .map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${t[c]}</button>`).join("");
  const cardHTML=(w,i)=>{
    const play = !!(w.video||w.youtube);
    const media = w.image ? `<img src="${asset(w.image,"assets/works/")}" alt="" loading="lazy">${w.video?'<video class="pv" muted loop playsinline preload="none" aria-hidden="true"></video>':''}<span class="wm" aria-hidden="true">K.A</span>${play?'<b class="play">▶</b>':''}` : `<div class="ph"><span>▶</span><small>${t.ph}</small></div>`;
    const inner = `<div class="thumb${play?' vid':''}">${media}</div><div class="meta"><em>${t[w.cat]}</em><h3>${w[lang].t}</h3><p>${w[lang].d}</p></div>`;
    if(play) return `<button class="card${w.feat?" feat":""}" data-i="${i}">${inner}</button>`;
    return w.link ? `<a class="card" href="${w.link}" target="_blank" rel="noopener">${inner}</a>` : `<div class="card">${inner}</div>`;
  };
  const featList = WORKS.map((w,i)=>({w,i})).filter(o=>o.w.feat&&(cat==="all"||o.w.cat===cat));
  const featHTML = featList.map(({w,i})=>cardHTML(w,i)).join("");
  const featEl = document.getElementById("featured");
  featEl.innerHTML = featHTML;
  featEl.style.display = featHTML ? "" : "none";
  featEl.classList.toggle("three", featList.length > 2);
  featEl.classList.toggle("four", featList.length === 4);
  document.getElementById("grid").innerHTML = WORKS.map((w,i)=>({w,i})).filter(o=>!o.w.feat&&(cat==="all"||o.w.cat===cat)).map(({w,i})=>cardHTML(w,i)).join("");
  /*OLDGRID
    const media = w.image ? `<img src="${asset(w.image,"assets/works/")}" alt="" loading="lazy">${w.video?'<b class="play">▶</b>':''}` : `<div class="ph"><span>▶</span><small>${t.ph}</small></div>`;
    const inner = `<div class="thumb">${media}</div><div class="meta"><em>${t[w.cat]}</em><h3>${w[lang].t}</h3><p>${w[lang].d}</p></div>`;
    if(w.video) return `<button class="card" data-i="${i}">${inner}</button>`;
    return w.link ? `<a class="card" href="${w.link}" target="_blank" rel="noopener">${inner}</a>` : `<div class="card">${inner}</div>`;
  }).join("");*/
  document.querySelectorAll("#featured button.card, #grid button.card").forEach(b=>b.onclick=()=>openVideo(WORKS[b.dataset.i]));
  if(matchMedia("(hover:hover) and (pointer:fine)").matches) document.querySelectorAll("button.card[data-i]").forEach(b=>{
    const v=b.querySelector("video.pv"); if(!v) return;
    b.addEventListener("mouseenter",()=>{ if(!v.src) v.src=asset(WORKS[b.dataset.i].video,"assets/works/"); v.classList.add("on"); v.play().catch(()=>{}); });
    b.addEventListener("mouseleave",()=>{ v.pause(); v.classList.remove("on"); v.currentTime=0; });
  });
  document.querySelectorAll("#filters button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;render();setWorkHash()});
}
const FILM_EMBED="https://drive.google.com/file/d/1-pJxzWBAQ9TExLXJ7xM0W4c8gVDMx2rT/preview";
function openEmbed(url,title){
  const d=document.getElementById("dlg");
  d.classList.add("film");
  d.querySelector(".box").innerHTML=`<div class="pwrap"><iframe src="${url}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${title}"></iframe><span class="wm" aria-hidden="true">K.A</span></div><p>${title}</p>`;
  d.showModal();
}
document.getElementById("filmbtn").onclick=()=>openEmbed(REEL.embed||FILM_EMBED,T[lang].film_t);
const ytId=u=>{u=String(u||"").trim();const m=u.match(/shorts\/([-\w]{6,})/)||u.match(/[?&]v=([-\w]{6,})/)||u.match(/youtu\.be\/([-\w]{6,})/)||u.match(/embed\/([-\w]{6,})/);return m?m[1]:""};
function openVideo(w){
  const d=document.getElementById("dlg");
  d.classList.remove("film");
  const box=d.querySelector(".box");
  if(w.video){
    d.classList.remove("vert");
    box.innerHTML=`<div class="pwrap"><video src="${asset(w.video,"assets/works/")}" controls controlsList="nodownload noplaybackrate" disablepictureinpicture autoplay playsinline webkit-playsinline preload="metadata"></video><span class="wm" aria-hidden="true">K.A</span></div><p>${w[lang].t}</p>`;
    d.showModal();
    const v=box.querySelector("video"); if(v){const pr=v.play(); if(pr&&pr.catch)pr.catch(()=>{});}
    return;
  }
  if(w.youtube){
    const id=ytId(w.youtube);
    if(!id) return;
    d.classList.add("vert");
    box.innerHTML=`<div class="pwrap"><iframe src="https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="${w[lang].t}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe><span class="wm" aria-hidden="true">K.A</span></div><p>${w[lang].t}</p>`;
    d.showModal();
  }
}
const dlg=document.getElementById("dlg");
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.classList.contains("x"))dlg.close()});
dlg.addEventListener("close",()=>{dlg.querySelector(".box").innerHTML="";dlg.classList.remove("film");dlg.classList.remove("vert")});
document.getElementById("lang").onclick=()=>{lang=lang==="ar"?"en":"ar";localStorage.setItem("lang",lang);render()};

/* mobile menu */
const navEl=document.getElementById("nav"), menuBtn=document.getElementById("menu"), headerEl=document.querySelector(".nav");
function setMenu(open){headerEl.classList.toggle("open",open);menuBtn.setAttribute("aria-expanded",open?"true":"false")}
menuBtn.onclick=e=>{e.stopPropagation();setMenu(!headerEl.classList.contains("open"))};
navEl.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("click",e=>{if(!e.target.closest(".nav"))setMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
matchMedia("(min-width:721px)").addEventListener("change",e=>{if(e.matches)setMenu(false)});

/* section links: each section (and each work filter) has its own URL hash */
const SECTIONS=["work","about","services","contact"];
function headerH(){const h=document.querySelector(".nav");return h?Math.round(h.getBoundingClientRect().height):0}
function hashTarget(h){
  const s=String(h||"").replace(/^#/,"");
  if(SECTIONS.indexOf(s)>-1) return {id:s,cat:s==="work"?"all":null};
  const m=s.match(/^work-(all|edit|motion|ai)$/);
  if(m) return {id:"work",cat:m[1]};
  return null;
}
function sectionTop(id){
  const el=document.getElementById(id); if(!el) return null;
  return Math.max(0,Math.round(el.getBoundingClientRect().top+window.scrollY-headerH()-10));
}
function scrollToSection(id,behavior){
  const y=sectionTop(id); if(y===null) return;
  window.scrollTo({top:y,behavior:behavior||"smooth"});
}
let userScrolled=false, READY=false;
["wheel","touchmove","keydown","mousedown"].forEach(ev=>window.addEventListener(ev,()=>{userScrolled=true},{passive:true}));
function alignToHash(behavior,settleMs){
  const t=hashTarget(location.hash); if(!t) return;
  if(t.cat&&t.cat!==cat&&READY){cat=t.cat;render();}
  scrollToSection(t.id,behavior);
  if(!settleMs) return;
  const until=Date.now()+settleMs;
  userScrolled=false;
  const fix=()=>{
    if(userScrolled||Date.now()>until||!hashTarget(location.hash)) return;
    const y=sectionTop(t.id);
    if(y!==null&&Math.abs(y-window.scrollY)>2) window.scrollTo({top:y,behavior:"instant"});
  };
  let ro=null;
  if(window.ResizeObserver){ro=new ResizeObserver(fix);ro.observe(document.body)}
  const timer=setInterval(()=>{if(userScrolled||Date.now()>until){clearInterval(timer);if(ro)ro.disconnect();return}fix()},200);
  setTimeout(fix,80);
}
function setWorkHash(){
  const want = cat&&cat!=="all" ? "#work-"+cat : "#work";
  if(location.hash!==want) history.replaceState(null,"",want);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  const t=hashTarget(a.getAttribute("href")); if(!t) return;
  a.addEventListener("click",e=>{
    e.preventDefault();
    if(t.cat&&t.cat!==cat){cat=t.cat;render();}
    const want = t.cat&&t.cat!=="all" ? "#work-"+t.cat : "#"+t.id;
    if(location.hash!==want) history.pushState(null,"",want);
    setMenu(false);
    scrollToSection(t.id,"smooth");
  });
});
let hashTimer=null;
const onHashNav=()=>{clearTimeout(hashTimer);hashTimer=setTimeout(()=>alignToHash("smooth"),0)};
window.addEventListener("hashchange",onHashNav);
window.addEventListener("popstate",onHashNav);
window.addEventListener("load",()=>{if(!userScrolled&&READY)alignToHash("instant",3000)});

async function boot(){
  const S=["hero","about","services","contact","works","film"];
  try{
    const d=await Promise.all(S.map(n=>fetch("content/"+n+".json?t="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("content/"+n+".json");return r.json()})));
    const [hero,about,services,contact,works,film]=d;
    ["ar","en"].forEach(l=>{T[l]=Object.assign({},hero[l],about[l],services[l],contact[l],works[l],film[l])});
    WORKS=works.items||[];FILM=film;ABOUT=about;
    REEL={embed:driveEmbed(film.embed),video:film.hero_video||"",poster:film.hero_poster||""};
    const ht=hashTarget(location.hash); if(ht&&ht.cat) cat=ht.cat;
    render();
    READY=true;
    alignToHash("instant",6000);
  }catch(e){
    console.error(e);
    document.getElementById("top").insertAdjacentHTML("afterbegin",'<p style="padding:28px;text-align:center;font:inherit">تعذر تحميل محتوى الموقع.</p>');
  }
}
boot();

const cd=document.getElementById("cdlg"), cf=document.getElementById("cform");
document.querySelectorAll("[data-open-form]").forEach(b=>b.onclick=()=>{document.getElementById("ferr").hidden=true;cd.showModal()});
cd.addEventListener("click",e=>{if(e.target===cd||e.target.classList.contains("x"))cd.close()});
cf.addEventListener("submit",e=>{
  e.preventDefault();
  const t=T[lang], n=cf.name.value.trim(), d=cf.details.value.trim(), er=document.getElementById("ferr");
  if(!n||!d){er.textContent=t.f_err;er.hidden=false;return}
  er.hidden=true;
  const msg=`${t.wa_hi}\n${t.wa_n}: ${n}\n${t.wa_t}: ${cf.type.value}\n${t.wa_d}: ${d}`;
  window.open("https://wa.me/201207537436?text="+encodeURIComponent(msg),"_blank","noopener");
});
