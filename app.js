(()=>{
"use strict";
const terms=window.ART_TERMS||[];
const cats=["전체","재료","기법","매체","조형","미술사","에디션","작품기술"];
const $=id=>document.getElementById(id);
const redirects={45:309,71:249,129:253,194:269,283:29,396:266,398:269,405:309,406:99,137:136,310:48};
const storageKey="art-glossary-saved-v2",lastFirstKey="art-glossary-last-first-v1",pageSize=50;
const byId=new Map(terms.map(t=>[t.id,t]));
let category="전체",savedOnly=false,sort=0,page=0,selected=null,returnTarget=null,noticeTimer=null;
const norm=s=>String(s??"").toLowerCase().replace(/[a-z\u00c0-\u024f]/g,ch=>ch.normalize("NFD").replace(/[\u0300-\u036f]/g,"")).replace(/æ/g,"ae").replace(/œ/g,"oe").replace(/ß/g,"ss").replace(/[^a-z0-9가-힣]/g,"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>n.toLocaleString("ko-KR");
// Shuffle the default browsing order once per page load, not on each render.
function shuffleTerms(){
  const order=[...terms];
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];
  }
  // Avoid immediately repeating the same first term on consecutive launches.
  try{
    const previous=Number(localStorage.getItem(lastFirstKey));
    if(order.length>1&&order[0].id===previous){
      const j=1+Math.floor(Math.random()*(order.length-1));[order[0],order[j]]=[order[j],order[0]];
    }
    if(order.length)localStorage.setItem(lastFirstKey,String(order[0].id));
  }catch{}
  return order;
}
let shuffledTerms=shuffleTerms();
function readSaved(){
  try {
    const data=JSON.parse(localStorage.getItem(storageKey)||"[]");
    return new Set((Array.isArray(data)?data:[]).map(x=>redirects[x]||Number(x)).filter(x=>byId.has(x)));
  } catch { return new Set(); }
}
const saved=readSaved();
function persistSaved(){try{localStorage.setItem(storageKey,JSON.stringify([...saved]));return true}catch{return false}}
function announce(message,delay=0){
  clearTimeout(noticeTimer);
  // Coalesce rapid input updates instead of announcing every keystroke.
  const el=$("announcement");
  if(delay){noticeTimer=setTimeout(()=>{el.textContent=message},delay)}
  else if(el.textContent===message){el.textContent="";noticeTimer=setTimeout(()=>{el.textContent=message},30)}
  else el.textContent=message;
}
function cancelAnnouncement(){clearTimeout(noticeTimer);$("announcement").textContent=""}
function focus(el,options){if(el)el.focus(options)}
function renderCats(){
  $("categories").innerHTML=cats.map(c=>`<button type="button" class="chip" data-cat="${c}" aria-pressed="false"><span class="chip-label">${c}</span></button>`).join("");
  updateCats();
}
function updateCats(){
  $("categories").querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cat===category)));
  $("savedToggle").setAttribute("aria-pressed",String(savedOnly));
  $("savedIcon").textContent=savedOnly?"★":"☆";
}
const searchIndex=new Map(terms.map(t=>[t.id,{
  primary:[t.term,t.ko].map(norm),
  aliases:(t.aliases||[]).map(norm).filter(Boolean),
  tags:[...(t.tags||[]),...(t.tags?.length?[t.tags.join(" "),[...t.tags].reverse().join(" ")]:[])].map(norm),
  museums:(t.collectionExamples||[]).map(e=>e.museum),
  body:[t.definition,t.practice,t.example,...(t.related||[]),...(t.collectionExamples||[]).map(e=>e.medium)].map(norm)
}]));
// Secondary tags do not introduce new top-level categories.
const knownTags=new Set(terms.flatMap(t=>(t.tags||[]).map(norm)));
const museumNames={
  "MoMA":["moma","모마","Museum of Modern Art","뉴욕현대미술관"],
  "The Met":["the met","met","메트","메트로폴리탄","메트로폴리탄 미술관","Metropolitan Museum of Art"],
  "Getty":["getty","게티","게티 미술관","J Paul Getty Museum"],
  "Tate":["tate","테이트","테이트 미술관","테이트 모던","tate modern"],
  "Cleveland Museum of Art":["cleveland museum of art","cleveland","cma","클리블랜드","클리블랜드 미술관"],
  "National Gallery of Art":["national gallery of art","nga","미국 국립미술관","워싱턴 국립미술관"],
  "Art Institute of Chicago":["art institute of chicago","chicago","aic","시카고","시카고 미술관"]
};
const museumLookup=new Map(Object.entries(museumNames).flatMap(([key,labels])=>labels.map(label=>[norm(label),key])));
function filtered(){
  const q=norm($("search").value);
  let list=(q||sort?terms:shuffledTerms).filter(t=>(category==="전체"||t.category===category)&&(!savedOnly||saved.has(t.id)));
  if(q){
    list=list.map(t=>{
      const ix=searchIndex.get(t.id),names=[...ix.primary,...ix.aliases];
      const museum=museumLookup.get(q);
      const exactName=ix.primary.includes(q)||ix.aliases.includes(q);
      const exactTag=ix.tags.includes(q);
      // Exact institution or subject-tag searches are intentional filters. Preserve any exact term-name match.
      if(museum&&!ix.museums.includes(museum)&&!exactName)return {t,score:99};
      if(knownTags.has(q)&&!exactTag&&!exactName)return {t,score:99};
      const score=ix.primary.includes(q)?0:ix.aliases.includes(q)?1:
        exactTag||museum&&ix.museums.includes(museum)?2:
        names.some(n=>n.startsWith(q))?3:names.some(n=>n.includes(q))?4:
        ix.tags.some(n=>n.includes(q))?5:ix.body.some(n=>n.includes(q))?6:99;
      return {t,score};
    }).filter(x=>x.score<99).sort((a,b)=>a.score-b.score).map(x=>x.t);
  }
  if(sort&&!q)list.sort((a,b)=>sort===1?a.ko.localeCompare(b.ko,"ko"):a.term.localeCompare(b.term,"en"));
  return list;
}
function renderList({reset=false,notify=false,delay=0}={}){
  const list=filtered(),total=list.length,pages=Math.max(1,Math.ceil(total/pageSize));
  if(reset)page=0;
  page=Math.max(0,Math.min(page,pages-1));
  const start=page*pageSize,end=Math.min(start+pageSize,total);
  const title=savedOnly?"즐겨찾기":category==="전체"?"전체 용어":category;
  $("listTitle").textContent=title;
  $("count").textContent=`${fmt(total)} TERMS`; $("countAccessible").textContent=`총 ${fmt(total)}개 용어`;
  $("termList").innerHTML=list.slice(start,end).map(t=>`<li><button type="button" class="term-row" data-id="${t.id}"><span class="term-main"><span class="term-en" lang="en">${esc(t.term)}</span><span class="term-ko">${esc(t.ko)}</span></span><span class="term-cat">${esc(t.category)}<span class="arrow" aria-hidden="true">›</span></span></button></li>`).join("");
  $("empty").hidden=total>0;
  $("empty").textContent=total?"":!terms.length?"용어 데이터를 불러오지 못했습니다. 페이지를 새로고침해 주세요.":savedOnly&&!saved.size?"아직 즐겨찾기한 용어가 없습니다.": "검색 결과가 없습니다. 검색어나 분류를 바꿔 보세요.";
  $("termList").hidden=!total;
  const range=total?`${fmt(start+1)}–${fmt(end)} · ${page+1}/${pages} 페이지`:"";
  for(const suffix of ["Top","Bottom"]){
    $("pager"+suffix).hidden=pages<=1;
    $("range"+suffix).textContent=range;
    $("prev"+suffix).disabled=page===0;
    $("next"+suffix).disabled=page>=pages-1;
  }
  if(notify)announce(total?`${title}, ${fmt(total)}개. ${range}`:$("empty").textContent,delay);
}
function showList({restore=false,notify=false,reset=false}={}){
  $("detail").hidden=true;
  $("listView").hidden=false;
  selected=null;
  renderList({reset,notify});
  const target=returnTarget;
  returnTarget=null;
  if(restore){
    const row=target?.kind==="row"?$("termList").querySelector(`[data-id="${target.id}"]`):null;
    focus(row||(target?.kind==="random"?$("randomTerm"):$("listTitle")));
  }
}
function validExamples(t){
  return (t.collectionExamples||[]).filter(e=>e.medium&&/^https:\/\/(?:(?:www\.moma\.org\/collection\/works|www\.metmuseum\.org\/art\/collection\/search|www\.artic\.edu\/artworks)\/\d+|www\.getty\.edu\/art\/collection\/object\/[A-Za-z0-9]+|www\.tate\.org\.uk\/art\/artworks\/[A-Za-z0-9%_-]+|www\.clevelandart\.org\/art\/[A-Za-z0-9.:-]+|www\.nga\.gov\/collection\/art-object-page\.\d+\.html)$/.test(e.url));
}
function collectionExamples(examples){
  if(!examples.length)return "";
  return `<h3><span lang="en">COLLECTION</span> · 실제 소장품 표기</h3><ul class="collection-examples" role="list">${examples.map(e=>`<li class="collection-example"><span class="collection-museum" lang="en">${esc(e.museum)}</span><p class="collection-medium" lang="en">${esc(e.medium)}</p><a class="collection-link" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(e.museum)} 작품 정보 보기 (새 탭)">작품 정보 보기 <span aria-hidden="true">↗</span></a></li>`).join("")}</ul>`;
}
function detailTags(t){
  const primary=`<span class="tag">${esc(t.category)}</span>`;
  if(!t.tags?.length)return primary;
  return `<div class="tag-row">${primary}<div class="subject-tags" role="group" aria-label="보조 주제 태그">${t.tags.map(tag=>`<button type="button" class="subject-tag" data-subject="${esc(tag)}" aria-label="${esc(tag)} 관련 용어 검색"><span>${esc(tag)}</span></button>`).join("")}</div></div>`;
}
function referenceLinks(t){
  const refs=(t.references||[]).filter(r=>r.title&&/^https:\/\/(?:www\.canada\.ca|www\.nga\.gov|www\.getty\.edu|cameo\.mfa\.org|www\.mfa\.org|www\.icom-cc\.org|mattersinmediaart\.org|www\.ndsa\.org)\/[A-Za-z0-9_./-]+$/.test(r.url));
  if(!refs.length)return "";
  return `<h3>관련 공개 참고자료</h3><ul class="source-links" role="list">${refs.map(r=>`<li><a class="collection-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.title)} 열기 (새 탭)">${esc(r.title)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul>`;
}
const byTerm=new Map(terms.map(t=>[t.term,t]));
function relatedButtons(t){
  if(!t.related?.length)return "";
  return `<h3><span lang="en">RELATED TERMS</span> · 관련 용어</h3><div class="related">${t.related.map(r=>{
    const rel=byTerm.get(r);
    return `<button type="button" data-related="${esc(r)}"><span lang="en">${esc(r)}</span>${rel?`<span class="sr-only"> · ${esc(rel.ko)}</span>`:""}</button>`;
  }).join("")}</div>`;
}
function updateDetailFavorite(){
  const active=saved.has(selected);
  $("saveTerm").setAttribute("aria-pressed",String(active));
  $("saveTermState").textContent=active?"★":"☆";
  $("saveTermLabel").textContent="즐겨찾기";
}
function openDetail(id,origin){
  const t=byId.get(id);if(!t)return;
  if(origin)returnTarget=origin;
  cancelAnnouncement();
  selected=id;
  const examples=validExamples(t),hasExample=examples.some(e=>e.medium===t.example);
  $("listView").hidden=true;
  $("detail").hidden=false;
  $("detail").innerHTML=`<button type="button" class="back" id="back"><span aria-hidden="true">← </span>목록으로</button>
    <h2 id="detailTitle" tabindex="-1"><span lang="en">${esc(t.term)}</span><span class="ko">${esc(t.ko)}</span></h2>
    ${detailTags(t)}
    <h3><span lang="en">DEFINITION</span> · 뜻풀이</h3><p>${esc(t.definition)}</p>
    ${hasExample?"":`<h3><span lang="en">EXAMPLE</span> · 예문</h3><p class="example">${esc(t.example)}</p>`}
    ${collectionExamples(examples)}
    ${relatedButtons(t)}
    ${referenceLinks(t)}
    ${t.practice?`<h3>작품 기록 참고</h3><p class="practice">${esc(t.practice)}</p>`:""}
    ${(t.topic||t.practice)&&t.source?`<p class="term-source">${esc(t.source)}</p>`:""}
    <div class="actions"><button type="button" class="primary" id="saveTerm" aria-label="즐겨찾기" aria-pressed="false"><span aria-hidden="true" id="saveTermState">☆</span> <span aria-hidden="true" id="saveTermLabel">즐겨찾기</span></button><button type="button" id="copyTerm">내용 복사</button></div>
    <p id="detailFeedback" role="status" aria-live="polite" aria-atomic="true"></p>`;
  updateDetailFavorite();
  $("back").onclick=()=>showList({restore:true});
  $("saveTerm").onclick=()=>{
    if(saved.has(id))saved.delete(id);else saved.add(id);
    const persisted=persistSaved();
    updateDetailFavorite();
    $("detailFeedback").textContent=(saved.has(id)?"즐겨찾기에 추가했습니다.":"즐겨찾기에서 삭제했습니다.")+(persisted?"":" 기기에 저장할 수 없어 이번 실행 중에만 유지됩니다.");
    // Keep the pressed button in the DOM so keyboard focus is not lost.
  };
  $("copyTerm").onclick=async()=>{
    const feedback=$("detailFeedback");
    try{
      if(!navigator.clipboard?.writeText)throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText([`${t.term} (${t.ko})`,t.definition,...(hasExample?[]:[`예문: ${t.example}`]),...examples.map(e=>`${e.museum}: ${e.medium}\n${e.url}`)].join("\n"));
      feedback.textContent="용어 내용을 복사했습니다.";
    }catch{feedback.textContent="복사할 수 없습니다. 화면에서 텍스트를 직접 선택해 주세요."}
  };
  $("detail").querySelectorAll("[data-related]").forEach(b=>b.onclick=()=>{
    const q=b.dataset.related,related=byTerm.get(q)||terms.find(x=>norm(x.term)===norm(q))||terms.find(x=>[x.ko,...(x.aliases||[])].some(n=>norm(n)===norm(q)));
    if(related)openDetail(related.id);
    else{
      $("search").value=q;category="전체";savedOnly=false;updateCats();
      showList({reset:true,notify:true});focus($("listTitle"));
    }
  });
  $("detail").querySelectorAll("[data-subject]").forEach(b=>b.onclick=()=>{
    $("search").value=b.dataset.subject;category="전체";savedOnly=false;updateCats();
    showList({reset:true,notify:true});focus($("listTitle"));
  });
  // Detail changes are conveyed by moving focus to the newly visible heading.
  $("detail").scrollIntoView({block:"start",behavior:"auto"});
  focus($("detailTitle"),{preventScroll:true});
}
renderCats();
renderList();
$("termList").onclick=e=>{
  const b=e.target.closest("[data-id]");if(b)openDetail(Number(b.dataset.id),{kind:"row",id:Number(b.dataset.id)});
};
$("categories").onclick=e=>{
  const b=e.target.closest("[data-cat]");if(!b)return;
  category=b.dataset.cat;savedOnly=false;updateCats();showList({reset:true,notify:true});
};
$("savedToggle").onclick=()=>{savedOnly=!savedOnly;category="전체";updateCats();showList({reset:true,notify:true})};
function onSearch(delay=0){
  if(selected!==null){$("detail").hidden=true;$("listView").hidden=false;selected=null;returnTarget=null}
  renderList({reset:true,notify:true,delay});
}
$("search").addEventListener("input",e=>{if(!e.isComposing)onSearch(250)});
$("search").addEventListener("compositionend",()=>onSearch(250));
$("searchForm").addEventListener("submit",e=>{e.preventDefault();onSearch();focus($("listTitle"))});
$("clearSearch").onclick=()=>{$("search").value="";onSearch();focus($("search"))};
$("skipSearch").onclick=e=>{e.preventDefault();focus($("search"))};
$("sortToggle").onclick=()=>{
  sort=(sort+1)%3;
  if(sort===0)shuffledTerms=shuffleTerms();
  $("sortLabel").textContent="정렬: "+["랜덤순","가나다순","ABC순"][sort];
  showList({reset:true,notify:true});
};
$("randomTerm").disabled=!terms.length;
$("randomTerm").onclick=()=>{
  const choices=terms.length>1?terms.filter(t=>t.id!==selected):terms;
  if(choices.length)openDetail(choices[Math.floor(Math.random()*choices.length)].id,{kind:"random"});
};
function movePage(delta,suffix){
  page+=delta;renderList({notify:true});
  const btn=$(delta>0?"next"+suffix:"prev"+suffix);
  if(suffix==="Bottom"||btn.disabled)focus($("listTitle"));
}
for(const suffix of ["Top","Bottom"]){
  $("prev"+suffix).onclick=()=>movePage(-1,suffix);
  $("next"+suffix).onclick=()=>movePage(1,suffix);
}
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&selected!==null&&!e.isComposing&&!["INPUT","SELECT","TEXTAREA"].includes(e.target.tagName)){e.preventDefault();showList({restore:true})}
});
// Report offline readiness only after the current service worker confirms its cache.
let offlineReady=null, offlineCheck=0;
function updateOfflineStatus(){
  const online=navigator.onLine!==false;
  const message=offlineReady===true?(online?"오프라인 이용 가능":"오프라인 · 저장된 용어 이용 가능"):
    offlineReady===false?(online?"오프라인 저장을 확인할 수 없습니다.":"인터넷 연결 없음 · 오프라인 준비 미확인"):
      (online?"오프라인 준비 확인 중":"인터넷 연결 없음 · 오프라인 준비 확인 중");
  if($("offlineStatus").textContent!==message)$("offlineStatus").textContent=message;
}
async function verifyOffline(reg){
  const check=++offlineCheck;
  const worker=navigator.serviceWorker.controller||reg?.active;
  if(!worker){offlineReady=false;updateOfflineStatus();return}
  try{
    const reply=await new Promise(resolve=>{
      const channel=new MessageChannel();
      const timeout=setTimeout(()=>{channel.port1.close();resolve(null)},2200);
      channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data)};
      worker.postMessage({type:"CHECK_OFFLINE",version:"8.0"},[channel.port2]);
    });
    if(check!==offlineCheck)return;
    offlineReady=!!(reply?.version==="8.0"&&reply.ready===true);
  }catch{if(check!==offlineCheck)return;offlineReady=false}
  updateOfflineStatus();
}
window.addEventListener("online",()=>{updateOfflineStatus();if("serviceWorker" in navigator)verifyOffline()});
window.addEventListener("offline",()=>{updateOfflineStatus();if("serviceWorker" in navigator)verifyOffline()});
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  navigator.serviceWorker.addEventListener("controllerchange",()=>verifyOffline());
  window.addEventListener("load",async()=>{
    try{
      const reg=await navigator.serviceWorker.register("./service-worker.js");
      const ready=await Promise.race([navigator.serviceWorker.ready,new Promise(resolve=>setTimeout(()=>resolve(null),6000))]);
      await verifyOffline(ready||reg);
      reg.update().catch(()=>{});
    }catch{offlineReady=false;updateOfflineStatus()}
  });
  // A working cached page remains usable even if checking a newer service worker fails.
  if(navigator.serviceWorker.controller)verifyOffline();
}else{offlineReady=false;updateOfflineStatus()}
})();
