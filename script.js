(()=>{"use strict";const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");if(menu&&nav){menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}))}const data={balaji:{category:"02 / E-COMMERCE",title:"Balaji Textiles — Fashion E-commerce",text:"A mobile-friendly fashion storefront prototype designed around a local textiles retailer.",problem:"A local clothing business needs a clear online catalogue where customers can browse styles and build a shopping bag before a full ordering system is launched.",approach:"Created a responsive HTML, CSS and JavaScript storefront prototype with sample product catalogue content, category browsing, search, sorting, wishlist and shopping bag interactions. A Supabase project has been created for future backend work, but database schema and live order/payment integration are not complete.",link:"https://github.com/harish7446/balaji-textiles",status:"Prototype stage. The repository is public on GitHub. GitHub Pages hosting has not been confirmed live. Catalogue content is sample data; customer accounts, persistent cart, admin product management, live order processing and payment gateway are not yet operational. Supabase project setup exists, but the database schema has not yet been applied.",tags:["HTML","CSS","JavaScript","GitHub","Supabase project setup"]},tt:{category:"01 / OPERATIONS — BUILT PROTOTYPE",title:"ADL-TT Decantation Workflow & App",text:"A station-focused digital workflow and mobile-friendly PWA concept for capturing tanker-truck delivery and decantation records.",problem:"Tanker arrival, invoice and temperature details, compartment readings and decantation timings need to be captured consistently so a delivery can be reviewed from arrival through TT exit.",approach:"Designed and built the ADL-TT workflow and PWA screens for invoice and temperature entry, multiple tanker compartments, dip readings in millimetres, provisional TVA and shortage/excess calculations, local delivery records, CSV/JSON export, and TT arrival, decantation start/end and TT-out tracking with a four-hour stay indicator.",link:"https://github.com/harish7446/adl-tt",status:"A working prototype/source implementation has been built. Records in the current PWA are stored on the device; shared multi-user synchronisation and production backend deployment are not confirmed. Invoice selection stores the filename and browser arrival timestamp only; it does not upload the invoice or perform OCR. Calculation coefficients and calibration factors must be validated against the official tanker calibration chart and station procedure before operational use.",tags:["Progressive Web App","HTML / CSS / JavaScript","Offline-first workflow","Dip & temperature entry","CSV / JSON export"]}};const dialog=document.querySelector("#details"),title=document.querySelector("#dtitle"),text=document.querySelector("#dtext"),tags=document.querySelector("#dtags");document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{const p=data[btn.dataset.project];if(!p||!dialog||!dialog.showModal)return;title.textContent=p.title;text.textContent=p.text;document.querySelector("#dcategory").textContent=p.category;document.querySelector("#dproblem").textContent=p.problem;document.querySelector("#dapproach").textContent=p.approach;document.querySelector("#dstatus").textContent=p.status;tags.replaceChildren(...p.tags.map(t=>{const s=document.createElement("span");s.textContent=t;return s}));const linkWrap=document.querySelector("#dlink-wrap"),projectLink=document.querySelector("#dlink");if(linkWrap&&projectLink){if(p.link){projectLink.href=p.link;linkWrap.hidden=false}else{projectLink.removeAttribute("href");linkWrap.hidden=true}}dialog.showModal()}));document.querySelector(".close")?.addEventListener("click",()=>dialog.close());dialog?.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear()})();

/* Cinematic scroll reveals — dependency-free and accessible. */
(()=> {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll(".hero .eyebrow,.hero h1,.hero-bottom,.system-panel,.ticker,.section > .label,.two,.heading,.project,.skill-path article,.journey-list article,.contact-intro,.contacts a");
  if (!targets.length) return;
  targets.forEach((el,index) => {
    el.classList.add("reveal");
    if (el.classList.contains("project") || el.matches(".contacts a")) el.dataset.revealDelay=String((index%3)+1);
  });
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries,obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  targets.forEach(el => observer.observe(el));
})();

/* Custom cursor with a smooth trailing ring. Disabled for touch and reduced motion. */
(()=> {
 "use strict";
 const finePointer=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!finePointer||reduced)return;
 const root=document.documentElement;root.classList.add("has-custom-cursor");
 const dot=document.createElement("span"),ring=document.createElement("span");
 dot.className="cursor-dot";ring.className="cursor-ring";
 dot.setAttribute("aria-hidden","true");ring.setAttribute("aria-hidden","true");document.body.append(dot,ring);
 let x=-100,y=-100,rx=-100,ry=-100,frame=0;
 const render=()=>{rx+=(x-rx)*.17;ry+=(y-ry)*.17;dot.style.transform="translate3d("+(x-3)+"px,"+(y-3)+"px,0)";ring.style.transform="translate3d("+rx+"px,"+ry+"px,0)";if(Math.abs(x-rx)>.1||Math.abs(y-ry)>.1)frame=requestAnimationFrame(render);else frame=0};
 document.addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(render)},{passive:true});
 document.addEventListener("pointerover",e=>{if(e.target.closest("a,button,[role='button'],.project"))root.classList.add("cursor-hover")});
 document.addEventListener("pointerout",e=>{if(e.target.closest("a,button,[role='button'],.project"))root.classList.remove("cursor-hover")});
 document.addEventListener("pointerdown",()=>root.classList.add("cursor-down"));
 document.addEventListener("pointerup",()=>root.classList.remove("cursor-down"));
 document.addEventListener("pointerleave",()=>root.classList.remove("cursor-hover","cursor-down"));
})();


// Mobile cinematic touch feedback: a brief lime glow follows the finger and taps create a ripple.
(()=>{
 const coarse=window.matchMedia("(hover:none) and (pointer:coarse)").matches;
 const reduced=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(!coarse||reduced)return;
 let glow=null,hideTimer=0;
 const ensureGlow=()=>{
  if(glow)return glow;
  glow=document.createElement("span");glow.className="touch-glow";glow.setAttribute("aria-hidden","true");
  document.body.appendChild(glow);return glow;
 };
 const moveGlow=(x,y)=>{
  const el=ensureGlow();el.style.left=x+"px";el.style.top=y+"px";
  el.classList.add("is-active");clearTimeout(hideTimer);
  hideTimer=setTimeout(()=>el&&el.classList.remove("is-active"),420);
 };
 document.addEventListener("touchstart",e=>{
  const t=e.changedTouches&&e.changedTouches[0];if(!t)return;
  moveGlow(t.clientX,t.clientY);
  const ripple=document.createElement("span");ripple.className="touch-ripple";
  ripple.style.left=t.clientX+"px";ripple.style.top=t.clientY+"px";
  ripple.setAttribute("aria-hidden","true");document.body.appendChild(ripple);
  ripple.addEventListener("animationend",()=>ripple.remove(),{once:true});
 },{passive:true});
 document.addEventListener("touchmove",e=>{
  const t=e.touches&&e.touches[0];if(t)moveGlow(t.clientX,t.clientY);
 },{passive:true});
 document.addEventListener("touchend",()=>{
  clearTimeout(hideTimer);hideTimer=setTimeout(()=>glow&&glow.classList.remove("is-active"),180);
 },{passive:true});
})();


/* H/OS interactive command console — informative, no external dependencies. */
(()=>{
 "use strict";
 const command=document.querySelector("#console-command");
 const output=document.querySelector("#console-output");
 const actions=document.querySelector(".console-actions");
 if(!command||!output||!actions)return;
 const responses={
  about:{command:"whoami",output:"Harish Kumar G — aspiring software developer. Learning through practical projects."},
  stack:{command:"stack",output:"NOW: HTML · CSS · JavaScript · Git & GitHub  |  LEARNING: React · Node.js · databases"},
  method:{command:"approach",output:"Understand the problem → build a clear first version → test → improve. Useful over complicated."},
  clear:{command:"clear",output:"Console cleared. Choose a command to explore H/OS."}
 };
 actions.addEventListener("click",event=>{
  const button=event.target.closest("button[data-command]");
  if(!button)return;
  const result=responses[button.dataset.command];
  if(!result)return;
  command.textContent=result.command;
  output.textContent=result.output;
 });
})();
