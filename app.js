(()=>{
const terms=window.ART_TERMS||[], cats=["전체","재료","기법","매체","조형","미술사","에디션","작품기술"], $=id=>document.getElementById(id);
const redirects={45:309,71:249,129:253,194:269,283:29,396:266,398:269,405:309,406:99,137:136,310:48};
let category="전체",savedOnly=false,sort=0,selected=null;
const storageKey="art-glossary-saved-v2";
const norm=s=>String(s??"").toLowerCase().replace(/[a-z\u00c0-\u024f]/g,ch=>ch.normalize("NFD").replace(/[\u0300-\u036f]/g,"")).replace(/æ/g,"ae").replace(/œ/g,"oe").replace(/ß/g,"ss").replace(/[^a-z0-9가-힣]/g,"");
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const getSaved=()=>{try{return [...new Set(JSON.parse(localStorage.getItem(storageKey)||"[]").map(x=>redirects[x]||Number(x)).filter(x=>terms.some(t=>t.id===x)))]}catch(e){return []}};
const setSaved=a=>{try{localStorage.setItem(storageKey,JSON.stringify(a))}catch(e){}};
function renderCats(){$("categories").innerHTML=cats.map(c=>`<button class="chip ${category===c?"active":""}" data-cat="${c}">${c}</button>`).join("");}
// Search keys are computed once so the larger offline dictionary remains responsive.
const searchIndex=new Map(terms.map(t=>[t.id,{
  primary:[t.term,t.ko].map(norm),
  aliases:(t.aliases||[]).map(norm).filter(Boolean),
  body:[t.definition,t.practice,t.example,...(t.related||[]),...(t.collectionExamples||[]).map(e=>e.medium)].map(norm)
}]));
function filtered(){
  const q=norm($("search").value),saved=new Set(getSaved());
  let list=terms.filter(t=>(category==="전체"||t.category===category)&&(!savedOnly||saved.has(t.id)));
  if(q){
    list=list.map(t=>{
      const ix=searchIndex.get(t.id);
      const names=[...ix.primary,...ix.aliases];
      const score=ix.primary.includes(q)?0:ix.aliases.includes(q)?1:names.some(n=>n.startsWith(q))?2:names.some(n=>n.includes(q))?3:ix.body.some(n=>n.includes(q))?4:99;
      return {t,score};
    }).filter(x=>x.score<99).sort((a,b)=>a.score-b.score).map(x=>x.t);
  }
  if(sort&&!q)list.sort((a,b)=>sort===1?a.ko.localeCompare(b.ko,"ko"):a.term.localeCompare(b.term,"en"));
  return list;
}
function renderList(){const list=filtered();$("count").textContent=`${list.length} TERMS`;$("listTitle").textContent=savedOnly?"즐겨찾기":category==="전체"?"전체 용어":category;$("termList").innerHTML=list.length?list.map(t=>`<button class="term-row" data-id="${t.id}"><span class="term-main"><span class="term-en">${esc(t.term)}</span><span class="term-ko">${esc(t.ko)}</span></span><span class="term-cat">${esc(t.category)} <span class="arrow">›</span></span></button>`).join(""):'<div class="empty">검색 결과가 없습니다.</div>';}
function closeDetail(){ $("detail").classList.add("hidden");$("termList").classList.remove("hidden");selected=null;}
// Institution labels are verbatim catalog metadata, not translated or inferred synonyms.
function collectionExamples(t){
  const examples=(t.collectionExamples||[]).filter(e=>e.medium&&/^https:\/\/(?:(?:www\.moma\.org\/collection\/works|www\.metmuseum\.org\/art\/collection\/search)\/\d+|www\.getty\.edu\/art\/collection\/object\/[A-Za-z0-9]+)$/.test(e.url));
  if(!examples.length)return "";
  return `<h4>COLLECTION · 실제 소장품 표기</h4><div class="collection-examples">${examples.map(e=>`<div class="collection-example"><span class="collection-museum">${esc(e.museum)}</span><p class="collection-medium">${esc(e.medium)}</p><a class="collection-link" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">작품 정보 보기 ↗</a></div>`).join("")}</div>`;
}
function openDetail(id){const t=terms.find(x=>x.id===id);if(!t)return;selected=id;$("termList").classList.add("hidden");$("detail").classList.remove("hidden");$("detail").innerHTML=`<button class="back" id="back">← 목록으로</button><h3>${esc(t.term)}</h3><div class="ko">${esc(t.ko)}</div><span class="tag">${esc(t.category)}</span><h4>DEFINITION · 뜻풀이</h4><p>${esc(t.definition)}</p>${(t.collectionExamples||[]).some(e=>e.medium===t.example)?"":`<h4>EXAMPLE · 예문</h4><p class="example">${esc(t.example)}</p>`}${collectionExamples(t)}${t.related.length?`<h4>RELATED TERMS · 관련 용어</h4><div class="related">${t.related.map(r=>`<button data-related="${esc(r)}">${esc(r)}</button>`).join("")}</div>`:""}${t.practice?`<h4>작품 기록 참고</h4><p class="practice">${esc(t.practice)}</p>`:""}${(t.topic||t.practice)&&t.source?`<p class="term-source">${esc(t.source)}</p>`:""}<div class="actions"><button class="primary" id="saveTerm">${getSaved().includes(id)?"★ 즐겨찾기 해제":"☆ 즐겨찾기"}</button><button id="copyTerm">내용 복사</button></div>`;$("detail").scrollIntoView({behavior:"smooth",block:"start"});$("back").onclick=closeDetail;$("saveTerm").onclick=()=>{let a=getSaved();setSaved(a.includes(id)?a.filter(x=>x!==id):[...a,id]);renderList();openDetail(id)};$("copyTerm").onclick=async()=>{try{await navigator.clipboard.writeText([`${t.term} (${t.ko})`,t.definition,...((t.collectionExamples||[]).some(e=>e.medium===t.example)?[]:[`예문: ${t.example}`]),...(t.collectionExamples||[]).map(e=>`${e.museum}: ${e.medium}\n${e.url}`)].join("\n"));$("copyTerm").textContent="복사했습니다"}catch(e){$("copyTerm").textContent="복사할 수 없습니다"}};$("detail").querySelectorAll("[data-related]").forEach(b=>b.onclick=()=>{const q=b.dataset.related;const t=terms.find(t=>norm(t.term)===norm(q))||terms.find(t=>[t.ko,...(t.aliases||[])].some(n=>norm(n)===norm(q)));if(t){openDetail(t.id)}else{$("search").value=q;category="전체";savedOnly=false;renderCats();renderList();closeDetail()}})}
renderCats();renderList();$("categories").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;category=b.dataset.cat;savedOnly=false;renderCats();renderList();closeDetail()};$("termList").onclick=e=>{const b=e.target.closest("[data-id]");if(b)openDetail(Number(b.dataset.id))};$("search").oninput=()=>{closeDetail();renderList()};$("clearSearch").onclick=()=>{$("search").value="";closeDetail();renderList();$("search").focus()};$("savedToggle").onclick=()=>{savedOnly=!savedOnly;category="전체";renderCats();renderList();$("savedToggle").textContent=savedOnly?"★":"☆";closeDetail()};if($("sortToggle"))$("sortToggle").onclick=()=>{sort=(sort+1)%3;$("sortToggle").textContent="정렬: "+["기본순","가나다순","ABC순"][sort];renderList()};if($("randomTerm"))$("randomTerm").onclick=()=>openDetail(terms[Math.floor(Math.random()*terms.length)].id);if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").then(r=>r.update()).catch(()=>{}));
})();