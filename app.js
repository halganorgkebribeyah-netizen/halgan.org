// HALGAN public website. Configure Supabase in config.js to enable live shared content.
const cfg = window.HALGAN_CONFIG || {};
const hasSupabase = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
const db = hasSupabase ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
const sampleFounders = [
  ["N/A","Chairperson"],["N/A","Vice Chairperson"],["N/A","Secretary"],["N/A","Deputy Secretary"],["N/A","Treasurer"],
  ["N/A","Deputy Treasurer"],["N/A","Program Coordinator"],["N/A","Public Relations Officer"],["N/A","Founding Member"],["N/A","Founding Member"]
];
let language = "en";
const escapeHtml = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderFounders(rows) {
  const el=document.getElementById("foundersGrid"); if(!el)return;
  const data=rows?.length?rows:sampleFounders.map((x,i)=>({id:i+1,name:x[0],position:x[1],photo_url:""}));
  el.innerHTML=data.map(f=>`<article class="founder-card">${f.photo_url?`<img src="${escapeHtml(f.photo_url)}" alt="${escapeHtml(f.name)}">`:`<div class="founder-na">N/A</div>`}<h3>${escapeHtml(f.name||"N/A")}</h3><p>${escapeHtml(f.position||"N/A")}</p></article>`).join("");
}
function renderCards(id,rows,empty,kind){
 const el=document.getElementById(id);if(!el)return;
 if(!rows?.length){el.innerHTML=`<div class="empty-state">${empty}</div>`;return}
 el.innerHTML=rows.map(r=>`<article class="content-card">${r.image_url?`<img src="${escapeHtml(r.image_url)}" alt="">`:""}<div class="content-card-body"><h3>${escapeHtml(r.title||r.name||"N/A")}</h3><p>${escapeHtml(r.description||r.summary||"")}</p>${kind==="jobs"&&r.deadline?`<p style="margin-top:12px"><strong>Deadline:</strong> ${escapeHtml(r.deadline)}</p>`:""}</div></article>`).join("");
}
async function loadPublicContent(){
 if(!db){renderFounders();return}
 try{
  const [f,p,j,n,g]=await Promise.all([
   db.from("founders").select("*").order("display_order"),
   db.from("projects").select("*").eq("published",true).order("created_at",{ascending:false}),
   db.from("jobs").select("*").eq("published",true).order("created_at",{ascending:false}),
   db.from("news").select("*").eq("published",true).order("created_at",{ascending:false}),
   db.from("gallery").select("*").order("created_at",{ascending:false})
  ]);
  renderFounders(f.data||[]);
  renderCards("projectsGrid",p.data,"Project updates will appear here.","projects");
  renderCards("jobsGrid",j.data,"New opportunities will be published here.","jobs");
  renderCards("newsGrid",n.data,"News and announcements will appear here.","news");
  const gg=document.getElementById("galleryGrid");
  if(gg)gg.innerHTML=g.data?.length?g.data.map(x=>`<img src="${escapeHtml(x.image_url)}" alt="${escapeHtml(x.caption||"HALGAN activity")}">`).join(""):'<div class="empty-state">Gallery photos will appear here.</div>';
 }catch(e){console.warn("HALGAN content could not load",e);renderFounders()}
}
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("langToggle").addEventListener("click",()=>{
 language=language==="en"?"so":"en";document.getElementById("langToggle").textContent=language==="en"?"SO":"EN";
 document.querySelectorAll("[data-en]").forEach(el=>{const val=el.dataset[language];if(val)el.innerHTML=val});
});
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.target);
 const subject=encodeURIComponent("HALGAN Website Enquiry");
 const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);
 location.href=`mailto:halgan.org.kebribeyah@gmail.com?subject=${subject}&body=${body}`;
});
loadPublicContent();
