(()=>{
const $=s=>document.querySelector(s), terms=window.ART_TERMS||[];
let view='all',category='전체',query='',favorites=new Set(),custom=[];
const load=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch(e){return def}};
favorites=new Set(load('ag-favorites',[]));custom=load('ag-custom',[]);
const all=()=>[...terms,...custom];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){localStorage.setItem('ag-favorites',JSON.stringify([...favorites]));localStorage.setItem('ag-custom',JSON.stringify(custom))}
function render(){
 const q=query.toLocaleLowerCase();
 const rows=all().filter(t=>{
  const text=[t.en,t.ko,t.def,t.cat,...(t.syn||[]),...(t.ant||[]),...(t.rel||[])].join(' ').toLocaleLowerCase();
  return (!q||text.includes(q))&&(category==='전체'||t.cat===category)&&(view!=='favorites'||favorites.has(t.id))&&(view!=='mine'||custom.some(c=>c.id===t.id));
 });
 $('#listTitle').textContent=view==='favorites'?'즐겨찾기':view==='mine'?'내가 추가한 용어':category==='전체'?'전체 용어':category+' 용어';
 $('#count').textContent=rows.length+'개 용어';
 $('#list').innerHTML=rows.map(t=>`<button class="term-card" data-id="${esc(t.id)}"><div class="term-top"><div><div class="term-en">${esc(t.en)}</div><div class="term-ko">${esc(t.ko)}</div></div><span class="pill">${esc(t.cat)}</span></div><div class="term-desc">${esc(t.def.slice(0,86))}${t.def.length>86?'…':''}</div></button>`).join('');
 $('#empty').classList.toggle('hidden',rows.length>0);$('#list').classList.toggle('hidden',rows.length===0);
 $('#detail').classList.add('hidden');$('#filters').classList.toggle('hidden',view==='mine'||view==='favorites');
}
function detail(id){
 const t=all().find(x=>x.id===id);if(!t)return;
 $('#list').classList.add('hidden');$('#empty').classList.add('hidden');$('#filters').classList.add('hidden');
 const related=(t.syn||[]).map(x=>[x,'유의어']).concat((t.ant||[]).map(x=>[x,'반의어']), (t.rel||[]).map(x=>[x,'관련']));
 const links=(arr)=>arr.length?`<div class="word-links">${arr.map(x=>`<button class="word-link" data-word="${esc(x)}">${esc(x)} ↗</button>`).join('')}</div>`:'<div class="detail-text" style="color:var(--muted)">등록된 항목이 없습니다.</div>';
 $('#detail').innerHTML=`<button class="back" id="back">← 목록으로</button><div class="detail-title">${esc(t.en)}</div><div class="detail-ko">${esc(t.ko)}</div><div class="word-links"><span class="pill">${esc(t.cat)}</span><span class="pill">${esc(t.pos||'명사')}</span></div>
 <div class="detail-section"><div class="section-label">DEFINITION · 뜻풀이</div><div class="detail-text">${esc(t.def)}</div></div>
 <div class="detail-section"><div class="section-label">EXAMPLES · 예문</div>${(t.examples||[]).map((x,i)=>`<div class="example">${i+1}. ${esc(x)}</div>`).join('')||'예문이 없습니다.'}</div>
 <div class="detail-section"><div class="section-label">SYNONYMS · 유의어</div>${links(t.syn||[])}</div>
 <div class="detail-section"><div class="section-label">ANTONYMS · 반의어</div>${links(t.ant||[])}</div>
 <div class="detail-section"><div class="section-label">RELATED TERMS · 관련 용어</div>${links(t.rel||[])}</div>
 <div class="detail-section"><div class="section-label">USAGE NOTE · 표기 참고</div><div class="detail-text">${esc(t.note||'별도 참고 사항 없음')}</div></div>
 <div class="detail-actions"><button class="secondary" id="favorite">${favorites.has(t.id)?'★ 즐겨찾기 해제':'☆ 즐겨찾기 추가'}</button><button class="secondary" id="copy">내용 복사</button></div>`;
 $('#detail').classList.remove('hidden');
 $('#back').onclick=render;
 $('#favorite').onclick=()=>{favorites.has(t.id)?favorites.delete(t.id):favorites.add(t.id);save();detail(id)};
 $('#copy').onclick=async()=>{let text=`${t.en} (${t.ko})\n${t.def}\n${(t.examples||[]).join('\n')}\n유의어: ${(t.syn||[]).join(', ')}\n반의어: ${(t.ant||[]).join(', ')}\n관련 용어: ${(t.rel||[]).join(', ')}\n표기 참고: ${t.note||''}`;try{await navigator.clipboard.writeText(text);alert('용어 정보를 복사했습니다.')}catch(e){prompt('아래 내용을 복사하세요.',text)}};
 $('#detail').querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{const word=b.dataset.word;const found=all().find(x=>x.en.toLowerCase()===word.toLowerCase()||x.ko===word);if(found)detail(found.id);else{$('#search').value=word;query=word;render();alert('이 용어는 아직 사전에 등록되어 있지 않습니다.')}});
}
$('#search').addEventListener('input',e=>{query=e.target.value;view='all';document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.view==='all'));render()});
$('#clearSearch').onclick=()=>{$('#search').value='';query='';render()};
$('#quick').innerHTML=['Plaster','Mixed Media','Edition','Gesso'].map(x=>`<button class="filter" data-q="${x}">${x}</button>`).join('');
$('#quick').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{$('#search').value=b.dataset.q;query=b.dataset.q;view='all';render()});
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{view=b.dataset.view;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));render()});
document.querySelectorAll('.filter[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;document.querySelectorAll('.filter[data-cat]').forEach(x=>x.classList.toggle('active',x===b));render()});
$('#list').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)detail(b.dataset.id)});
$('#addOpen').onclick=()=>$('#addDialog').showModal();$('#addClose').onclick=()=>$('#addDialog').close();
$('#addForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),en=f.get('en').trim(),ko=f.get('ko').trim();if(all().some(t=>t.en.toLowerCase()===en.toLowerCase())){alert('이미 등록된 영문 용어입니다.');return}
custom.push({id:'custom-'+Date.now(),en,ko,cat:f.get('cat'),pos:'명사',def:f.get('def').trim(),examples:f.get('examples').split('\n').map(x=>x.trim()).filter(Boolean),syn:[],ant:[],rel:[],note:f.get('note').trim()});save();e.target.reset();$('#addDialog').close();view='mine';document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.view==='mine'));render();alert('새 용어를 저장했습니다.')};
$('#installHelp').onclick=()=>$('#helpDialog').showModal();$('#helpClose').onclick=()=>$('#helpDialog').close();
$('#aiInfo').onclick=()=>alert('AI 기능은 다음 버전에서 서버 연결 후 제공할 예정입니다. 현재 기본 사전은 오프라인에서도 사용할 수 있습니다.');
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
render();
})();