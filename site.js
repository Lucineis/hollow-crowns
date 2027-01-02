const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(still)$("#film").pause();
// the candle burns down as you read
const burn=()=>{const h=document.documentElement;h.style.setProperty("--burn",Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight)))};
addEventListener("scroll",burn,{passive:true});addEventListener("resize",burn);burn();

// Pictures you add later: any of .jpg .png .webp .jpeg works.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

const CROWN='<svg class="tip" viewBox="0 0 60 34" aria-hidden="true"><path d="M6 32 2 10l13 9L30 1l15 18 13-9-4 22z"/><circle cx="30" cy="24" r="3"/></svg>';
$(".coins").innerHTML=MEN.map(m=>`<a class="coin" href="#k-${m.id}" style="--c:${m.c}"><img src="img/relics/${m.id}.jpg" alt=""><b>${m.name}</b></a>`).join("");
$("#men").innerHTML=MEN.map(m=>`<section class="man framed f-${m.id}" id="k-${m.id}" style="--c:${m.c}"><div class="arch">${CROWN}<span class="win"><span><img src="img/men/${m.id}.jpg" alt="${m.name}" width="900" height="1350" loading="lazy"></span></span></div><div class="words"><h2>${m.name}</h2><p class="who">${m.title}</p><p class="hook">${m.hook}</p><button class="go" data-man="${m.id}">Meet ${m.name}</button></div></section>`).join("");
$(".relics").innerHTML=MEN.map(m=>`<button class="relic" aria-expanded="false" style="--c:${m.c}"><img src="img/relics/${m.id}.jpg" alt="" loading="lazy"><span><b>${m.id==="rourke"?"The Huntsman's collar":m.title.replace("The ","").replace(" King","")+(m.id==="osric"?" King":"")+"'s crown"}</b><span class="ask">Tap to see what it takes</span><span class="ans">${m.burns}</span></span></button>`).join("");
$(".relics").addEventListener("click",e=>{const b=e.target.closest(".relic");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}" style="--c:${by(k).c}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];dlg.style.setProperty("--c",m.c);dlg.className="framed f-"+m.id;
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}"></div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p>${m.title}. Looks ${m.looks}. ${m.id==="rourke"?"Rides with":"Rules"} ${m.court.replace(/^The /,"the ")}.</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Play him last. All of the others are in his story, and it gives a lot away.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <img class="mban" src="img/banners/${m.id}.webp?v=3" alt="">
 <p class="said">"${m.quote}"</p>

 <h3>The others</h3>${ties(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | The Hollow Crowns"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="The Hollow Crowns";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p>`+MOODS[k][2].map(by).map(m=>`<button class="pick" data-man="${m.id}"><img src="img/banners/${m.id}.webp?v=3" alt="${m.name}, ${m.title}" loading="lazy"><span>${m.hook}</span></button>`).join("")}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><div class="names">${p.who.map(w=>`<button data-man="${w}">Meet ${by(w).name}</button>`).join("")}</div>`;
 pic("scenes/"+p.id,src=>{if(ms.querySelector(`[data-id=${p.id}]`).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){const im=new Image;im.src=src;im.alt=p.name;box.prepend(im)}})}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="24" fill="transparent"/><path class="w" d="M-5 2H5V18H-5z"/><path class="f" d="M0-20C8-10 9-6 9-2A9 9 0 0 1-9-2C-9-6-8-10 0-20z"/>';press(g,()=>place(p));ms.append(g)}
place(PLACES[0]);

const ws=$("#websvg"),pos={},seen=new Set;
ws.innerHTML='<defs><clipPath id="disc"><circle r="54"/></clipPath></defs>';
MEN.forEach((m,i)=>{const a=(i/8)*Math.PI*2-Math.PI/2;pos[m.id]=[320+Math.cos(a)*240,300+Math.sin(a)*232]});
for(const m of MEN)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q320 300 ${u} ${v}`);l.setAttribute("class","tie");l.dataset.k=key;ws.append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node");g.style.setProperty("--c",m.c);g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<image href="img/relics/${m.id}.jpg" x="-54" y="-54" width="108" height="108" clip-path="url(#disc)"/><circle r="54"/><text y="82">${m.name}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<button data-man="${o.id}">${o.name}</button>`).join(", ")}.</p>`:""}`}
web(MEN[0]);

$(".secrets").innerHTML=SECRETS.map(s=>`<button class="secret" aria-expanded="false"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 19V8l5 4 4-8 4 8 5-4v11z"/></svg></i><h3>${s.q}</h3><p class="cover">${s.w}. Tap to break the seal.</p><p class="truth">${s.a}</p></button>`).join("");
$(".secrets").addEventListener("click",e=>{const b=e.target.closest(".secret");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
