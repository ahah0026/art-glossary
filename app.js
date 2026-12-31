(()=>{
const terms=window.ART_TERMS||[];
const cats=["전체","재료","기법","매체","조형","미술사","에디션"];
const $=id=>document.getElementById(id);
let category="전체",savedOnly=false,selected=null;
const storageKey="art-glossary-saved-v2";
const getSaved=()=>{try{return JSON.parse(localStorage.getItem(storageKey)||"[]")}catch(e){return []}};
const setSaved=a=>localStorage.setItem(storageKey,JSON.stringify(a));
function renderCats(){$("categories").innerHTML=cats.map(c=>`<button class="chip ${category===c?"active":""}" data-cat="${c}">${c}</button>`).join("");}
function filtered(){
 const q=$("search").value.trim().toLowerCase(), saved=getSaved();
 return terms.filter(t=>(category==="전체"||t.category===category)&&(!savedOnly||saved.includes(t.id))&&(!q||[t.term,t.ko,t.definition,t.category,...(t.aliases||[]),...t.related].join(" ").toLowerCase().includes(q)));
}
function renderList(){
 const list=filtered();$("count").textContent=`${list.length} TERMS`;$("listTitle").textContent=savedOnly?"즐겨찾기":category==="전체"?"전체 용어":category;
 $("termList").innerHTML=list.length?list.map(t=>`<button class="term-row" data-id="${t.id}"><span class="term-main"><span class="term-en">${esc(t.term)}</span><span class="term-ko">${esc(t.ko)}</span></span><span class="term-cat">${esc(t.category)} <span class="arrow">›</span></span></button>`).join(""):`<div class="empty">검색 결과가 없습니다.</div>`;
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openDetail(id){
 const t=terms.find(x=>x.id===id);if(!t)return;selected=id;
 $("detail").classList.remove("hidden");
 $("detail").innerHTML=`<button class="back" id="back">← 목록으로</button><h3>${esc(t.term)}</h3><div class="ko">${esc(t.ko)}</div><span class="tag">${esc(t.category)}</span><h4>DEFINITION · 뜻풀이</h4><p>${esc(t.definition)}</p><h4>EXAMPLE · 예문</h4><p class="example">${esc(t.example)}</p>${t.related.length?`<h4>RELATED TERMS · 관련 용어</h4><div class="related">${t.related.map(r=>`<button data-related="${esc(r)}">${esc(r)}</button>`).join("")}</div>`:""}<div class="actions"><button class="primary" id="saveTerm">${getSaved().includes(id)?"★ 즐겨찾기 해제":"☆ 즐겨찾기"}</button><button id="copyTerm">내용 복사</button></div>`;
 $("detail").scrollIntoView({behavior:"smooth",block:"start"});
 $("back").onclick=()=>{$("detail").classList.add("hidden");selected=null};
 $("saveTerm").onclick=()=>{let a=getSaved();a=a.includes(id)?a.filter(x=>x!==id):[...a,id];setSaved(a);openDetail(id);};
 $("copyTerm").onclick=()=>{const text=`${t.term} (${t.ko})\n${t.category}\n${t.definition}\n예문: ${t.example}`;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>alert("복사했습니다."));else alert("이 브라우저에서는 복사를 지원하지 않습니다.");};
 $("detail").querySelectorAll("[data-related]").forEach(b=>b.onclick=()=>{$("search").value=b.dataset.related;category="전체";savedOnly=false;renderCats();renderList();$("detail").classList.add("hidden");});
}
renderCats();renderList();
$("categories").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;category=b.dataset.cat;savedOnly=false;renderCats();renderList();$("detail").classList.add("hidden");};
$("termList").onclick=e=>{const b=e.target.closest("[data-id]");if(b)openDetail(Number(b.dataset.id));};
$("search").oninput=renderList;
$("clearSearch").onclick=()=>{$("search").value="";renderList();$("search").focus();};
$("savedToggle").onclick=()=>{savedOnly=!savedOnly;category="전체";renderCats();renderList();$("savedToggle").textContent=savedOnly?"★":"☆";$("detail").classList.add("hidden");};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
})();