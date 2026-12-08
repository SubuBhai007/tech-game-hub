// Tech & Game Hub — Firebase-backed publishing system.
// Add your Firebase web-app config below, then deploy Firestore rules from README.md.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, deleteDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZL-R0z3IAXLis9IcGtI2Oi6E8MVeAtMc",
  authDomain: "tech-game-hub-b3b5a.firebaseapp.com",
  projectId: "tech-game-hub-b3b5a",
  storageBucket: "tech-game-hub-b3b5a.firebasestorage.app",
  messagingSenderId: "488560141719",
  appId: "1:488560141719:web:051b5ac8d9067da6acd0d2",
  measurementId: "G-W96F08G6V2"
};

};
const configured = !firebaseConfig.apiKey.startsWith("YOUR_");
let auth, db;
if (configured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

const $ = id => document.getElementById(id);
$("today").textContent = new Date().toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
$("year").textContent = new Date().getFullYear();
$("menuToggle").onclick = () => $("mainNav").classList.toggle("open");

const demoArticles = [
 {id:"demo1",title:"Welcome to Tech & Game Hub — Your New Digital Newsroom",category:"Technology News",summary:"Your destination for technology, gaming, AI, gadgets and esports updates. This is a sample story to show how articles appear.",body:"Welcome to Tech & Game Hub!\\n\\nThis is a sample article. Once Firebase is connected, sign in through Admin Login to publish your own original news articles.\\n\\nRemember to verify facts, add attribution and link to original sources.",createdAt:new Date(),image:"",source:""},
 {id:"demo2",title:"What to Watch in PC Gaming Hardware",category:"PC & Laptop",summary:"A sample editorial slot for hardware explainers, GPU updates, laptop launches and performance guides.",body:"Use this space for a researched, original PC and laptop story. Include relevant specifications and cite manufacturer or trusted reporting sources.",createdAt:new Date(Date.now()-3600000),image:"",source:""},
 {id:"demo3",title:"The AI Beat: Tools, Research and Responsible Innovation",category:"AI News",summary:"A sample category preview for artificial intelligence releases, research and practical applications.",body:"Publish clear, sourced AI coverage here. Distinguish confirmed product features from rumours and label opinion pieces.",createdAt:new Date(Date.now()-7200000),image:"",source:""}
];
let allArticles = [...demoArticles], currentFilter = "All";

function dateLabel(value) {
 const d = value?.toDate ? value.toDate() : (value instanceof Date ? value : new Date(value || Date.now()));
 return isNaN(d) ? "Recently" : d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderNews(){
 const items = allArticles.filter(a=>currentFilter==="All"||a.category===currentFilter);
 $("articleCount").textContent = `${allArticles.length} ${allArticles.length===1?"story":"stories"} in the hub`;
 $("newsGrid").innerHTML = items.length ? items.map(a=>`
 <article class="news-card" data-id="${escapeHTML(a.id)}">
  <div class="news-image">${a.image?`<img src="${escapeHTML(a.image)}" alt="" loading="lazy" onerror="this.remove()">`:`<div class="placeholder">TG<span>H</span></div>`}<span class="tag">${escapeHTML(a.category)}</span></div>
  <div class="news-copy"><div class="news-meta">${dateLabel(a.createdAt)} · TECH & GAME HUB</div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.summary||"Read the full story from Tech & Game Hub.")}</p><span class="read-more">READ STORY ↗</span></div>
 </article>`).join("") : `<div class="empty">No articles in this category yet. Check back soon.</div>`;
 document.querySelectorAll(".news-card").forEach(card=>card.onclick=()=>openArticle(card.dataset.id));
}
function setFilter(cat){
 currentFilter=cat;
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===cat));
 renderNews();
 $("latest").scrollIntoView({behavior:"smooth"});
}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
document.querySelectorAll(".category-card").forEach(b=>b.onclick=()=>setFilter(b.dataset.cat));

async function loadArticles(){
 if(!configured){renderNews();return;}
 try{
  const snap=await getDocs(query(collection(db,"articles"),orderBy("createdAt","desc")));
  const remote=snap.docs.map(d=>({id:d.id,...d.data()}));
  allArticles=remote.length?remote:demoArticles;
 }catch(e){console.error(e);allArticles=demoArticles;toast("Could not load articles. Check Firebase setup and Firestore rules.");}
 renderNews();
}
function openArticle(id){
 const a=allArticles.find(x=>x.id===id); if(!a)return;
 $("articleContent").innerHTML=`<div class="eyebrow">${escapeHTML(a.category)} · ${dateLabel(a.createdAt)}</div><h2>${escapeHTML(a.title)}</h2>${a.image?`<img class="article-cover" src="${escapeHTML(a.image)}" alt="">`:""}<p class="muted">${escapeHTML(a.summary||"")}</p><div class="article-body">${escapeHTML(a.body||"")}</div>${a.source?`<p class="article-source">Source / further reading: <a href="${escapeHTML(a.source)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a></p>`:""}`;
 $("articleModal").classList.add("show");
}
$("articleClose").onclick=()=>$("articleModal").classList.remove("show");
$("articleModal").onclick=e=>{if(e.target===$("articleModal"))$("articleModal").classList.remove("show");};

function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),3200);}
function showAdmin(){ $("adminModal").classList.add("show"); }
function hideAdmin(){ $("adminModal").classList.remove("show"); }
$("adminOpen").onclick=showAdmin;$("adminClose").onclick=hideAdmin;
$("adminModal").onclick=e=>{if(e.target===$("adminModal"))hideAdmin();};

function showEditor(user){
 $("loginPanel").classList.toggle("hidden",!!user);
 $("editorPanel").classList.toggle("hidden",!user);
 if(user) loadManageList();
}
if(configured){
 onAuthStateChanged(auth,user=>showEditor(user));
}else{
 $("loginMessage").textContent="Setup required: add your Firebase web configuration in app.js. See README.md.";
}
$("loginBtn").onclick=async()=>{
 if(!configured){$("loginMessage").textContent="Firebase is not configured yet. Follow README.md.";return;}
 $("loginMessage").textContent="Signing in…";
 try{await signInWithEmailAndPassword(auth,$("adminEmail").value,$("adminPassword").value);$("loginMessage").textContent="";toast("Signed in successfully.");}
 catch(e){$("loginMessage").textContent=e.message;}
};
$("logoutBtn").onclick=()=>signOut(auth);
$("publishBtn").onclick=async()=>{
 const title=$("postTitle").value.trim(),summary=$("postSummary").value.trim(),body=$("postBody").value.trim();
 if(!title||!body){$("publishMessage").textContent="Headline and full article are required.";return;}
 if(!configured){$("publishMessage").textContent="Firebase setup is incomplete.";return;}
 $("publishBtn").disabled=true;$("publishMessage").textContent="Publishing…";
 try{
  await addDoc(collection(db,"articles"),{title,category:$("postCategory").value,image:$("postImage").value.trim(),summary,body,source:$("postSource").value.trim(),createdAt:serverTimestamp()});
  ["postTitle","postImage","postSummary","postBody","postSource"].forEach(id=>$(id).value="");
  $("publishMessage").textContent="Article published successfully.";
  await loadArticles();await loadManageList();
 }catch(e){$("publishMessage").textContent="Publish failed: "+e.message;}
 finally{$("publishBtn").disabled=false;}
};
async function loadManageList(){
 if(!configured||!auth.currentUser)return;
 try{
  const snap=await getDocs(query(collection(db,"articles"),orderBy("createdAt","desc")));
  const rows=snap.docs.map(d=>({id:d.id,...d.data()}));
  $("manageList").innerHTML=rows.length?rows.map(a=>`<div class="manage-row"><span>${escapeHTML(a.title)}</span><button data-delete="${a.id}">Delete</button></div>`).join(""):"No published stories yet.";
  document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{
   if(!confirm("Delete this article?"))return;
   try{await deleteDoc(doc(db,"articles",b.dataset.delete));await loadArticles();await loadManageList();toast("Article deleted.");}
   catch(e){toast("Delete failed: "+e.message);}
  });
 }catch(e){$("manageList").textContent="Could not load articles: "+e.message;}
}
loadArticles();
