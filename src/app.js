{
const $=s=>document.querySelector(s),V=$('#view'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CAT=Object.fromEntries(CATS.map(c=>[c[0],c[1]])),kc=k=>CATS.filter(c=>c[3]===k),KIND={text:'텍스트 프롬프트',image:'이미지 프롬프트'},TYPE={prompt:'프롬프트',guide:'활용가이드',term:'용어',faq:'자주 묻는 질문',blog:'블로그'},BC=Object.fromEntries(BCATS);
let top5=TOP,rank=RANK;
let hkind='rec',q='',cat='',bcat='',kind='',fills={};
const posts=t=>SEED.filter(p=>!t||p.type===t);
const get=id=>posts().find(p=>p.id===id);
const link=u=>/^https:\/\//.test(u)?esc(u):'';
const RE=/\{\{([^}|]+)(?:\|([^}]*))?\}\}/g;
const vars=b=>{const m=new Map;for(const x of String(b||'').matchAll(RE)){const k=x[1].trim();if(!m.has(k))m.set(k,(x[2]||'').trim())}return m};

const g=n=>`url(#g${n})`,r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,rr=(x,y,w,h,q,f)=>r(x,y,w,h,f,`rx="${q}"`);
const N='#3d3780',LN='#e7e4fc',cir=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`,el=(x,y,a,b,f,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" opacity="${o}"/>`,pa=(d,f)=>`<path d="${d}" fill="${f}"/>`,st=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bars=(x,y,ws,f,s=12,h=5)=>ws.map((w,i)=>rr(x,y+i*s,w,h,h/2,f)).join(''),sh=(x,y,a)=>el(x,y,a,6,N,.28);
const ART={
write:['Mid',rr(30,26,116,56,16,g('W'))+pa('M52 78h26l-26 22z','#f6f5fe')+bars(48,42,[80,54],LN,16,7)+rr(92,80,116,50,16,g('Sun'))+pa('M186 126h-26l26 22z','#e7dbf9')+bars(110,95,[78,48],'#a16fe8',14,6)+`<g transform="rotate(38 188 44)">`+rr(180,10,16,52,3,g('Co'))+r(180,16,16,8,'#ffffff')+pa('M180 62h16l-8 16z','#f8f4fd')+pa('M185.500 73h5l-2.500 5z',N)+'</g>'],
brief:['Sky',sh(74,146,46)+rr(34,14,78,130,6,g('W'))+rr(46,28,40,7,3,'#8c7cf0')+bars(46,44,[54,48,54,40,54,50,54,44],LN,11,4)+pa('M120 68h18V56l22 22-22 22V88h-18z',g('Co'))+sh(190,122,30)+rr(164,46,54,72,6,g('Blue'))+[62,80,98].map((y,i)=>cir(176,y,4,'#eee5fb')+rr(185,y-3,[24,20,24][i],6,3,'#ffffff')).join('')],
learn:['Deep',el(120,46,50,44,'#eee5fb',.18)+el(120,46,34,30,'#eee5fb',.22)+pa('M120 16a26 26 0 0 0-15 47q4 4 4 9h22q0-5 4-9a26 26 0 0 0-15-47z',g('Sun'))+rr(110,74,20,5,2,'#f6f5fe')+rr(112,81,16,5,2,'#e7e4fc')+st('M113 48l7 7 7-7','#a474e8',3)+sh(120,146,80)+pa('M120 100q-34-16-84-8v48q50-8 84 8z',g('W'))+pa('M120 100q34-16 84-8v48q-50-8-84 8z',g('Sky'))+st('M50 106q30-4 56 4M50 118q30-4 56 4M50 130q26-3 46 2','#e7e4fc',4)+st('M190 106q-30-4-56 4M190 118q-30-4-56 4M190 130q-26-3-46 2','#ded9fb',4)],
trip:['Sky',cir(190,38,18,g('Sun'))+pa('M0 108l52-58 34 36 22-20 48 50v44H0z','#e3dffb')+pa('M0 122q30-10 60 0t60 0 60 0 60 0v38H0z',g('Blue'))+st('M34 40q46-30 92-8','#ffffff',3)+pa('M124 22l24 12-26 6 4-8z','#ffffff')+sh(128,150,44)+st('M112 84V70h32v14',N,6)+rr(88,82,80,64,9,g('Co'))+r(104,82,7,64,'#b086eb')+r(145,82,7,64,'#b086eb')+rr(118,102,20,14,3,'#ffffff')+pa('M50 74a18 18 0 0 1 36 0q0 14-18 34-18-20-18-34z',g('Deep'))+cir(68,73,7,'#ffffff')],
life:['Mid',rr(0,126,240,34,0,g('Deep'))+st('M92 40q-8-9 0-17t0-15M120 40q-8-9 0-17t0-15M148 40q-8-9 0-17t0-15','#f6f5fe',5)+rr(42,70,24,10,5,N)+rr(174,70,24,10,5,N)+pa('M58 62h124v36q0 30-30 30H88q-30 0-30-30z',g('W'))+rr(52,52,136,13,6,g('Blue'))+rr(108,43,24,11,5,N)+rr(74,78,10,26,5,'#ffffff')+pa('M194 142l34-24q8 8 2 16z',g('Co'))+st('M228 118l8-10M230 122l10-4','#dedafb',5)+cir(26,132,13,g('Co'))+pa('M26 122l-8-5 8 1 7-4-4 8z','#dedafb')],
work:['Sky',sh(114,142,86)+rr(48,28,132,86,8,N)+r(55,35,118,72,g('W'))+rr(66,46,36,7,3,'#8c7cf0')+bars(66,62,[56,48,56],LN,12,5)+pa('M30 114h168l12 16q0 6-6 6H24q-6 0-6-6z',g('Blue'))+rr(98,114,32,6,3,'#735fed')+rr(132,52,70,48,6,g('Sun'))+st('M134 56l33 24 33-24','#ad82eb',4)+cir(200,52,11,g('Co'))+rr(204,108,20,26,4,g('W'))+st('M222 114q9 0 9 6t-9 6','#f6f5fe',4)],
image:['Deep',st('M84 118l-20 34M156 118l20 34M120 116v34','#e1d2f8',7)+rr(48,16,144,100,5,g('W'))+r(57,25,126,82,g('Sky'))+cir(156,46,12,g('Sun'))+pa('M57 92l36-40 26 28 14-14 50 41H57z',g('Blue'))+r(57,94,126,13,'#735fed')+el(42,138,26,15,g('W'))+cir(54,143,5,'#6d58ec')+cir(28,137,4.5,'#e6d9f9')+cir(38,130,4.5,'#e7dbf9')+cir(50,130,4.5,'#d6d1fa')+cir(38,145,4.5,'#8c7cf0')+`<g transform="rotate(32 200 100)">`+rr(196,62,9,56,4,'#e7dbf9')+r(195,116,11,10,'#f6f5fe')+pa('M194 126h13q0 14-6.500 22-6.500-8-6.500-22z',g('Blue'))+'</g>'],
think:['Mid',pa('M0 134q60-22 120-8t120-4v38H0z',g('Deep'))+sh(120,142,28)+rr(114,22,12,120,4,g('W'))+pa('M128 34h64l20 17-20 17h-64z',g('Sun'))+pa('M112 72H48L28 89l20 17h64z',g('Aq'))+rr(142,47,36,8,4,'#a474e8')+rr(62,85,36,8,4,'#7562ee')+cir(38,40,20,g('W'))+cir(56,62,5,'#f6f5fe')+cir(64,72,3,'#f6f5fe')+[30,38,46].map(x=>cir(x,40,2.800,'#8c7cf0')).join('')]};
const ALT={Mid:'Deep',Deep:'Mid',Sky:'Aq'};
const art=(c,alt)=>{const a=ART[c]||(CATS.find(x=>x[0]===c)?.[3]==='image'?ART.image:ART.write);return `<svg class="pic" viewBox="0 0 240 160" aria-hidden="true">${r(0,0,240,160,g(alt?ALT[a[0]]:a[0]))}${a[1]}</svg>`};
if(!$('defs').dataset.f){$('defs').insertAdjacentHTML('beforeend',SDEF);$('defs').dataset.f=1}
const scn=i=>`<svg class="pic" viewBox="0 0 240 160" aria-hidden="true">${SCN[i]}</svg>`;
const WT=['긴 글을 세 줄로 줄여 줘.','비 오는 골목의 고양이를 그려 줘.','다정하게 답장해 줘.','냉장고 재료로 저녁 메뉴 정해 줘.','둘 중 뭘 고를지 같이 정리해 줘.'],WC=['#3a2bc4,#7a4cf0','#8a3fd0,#d06ab8','#2c2a6b,#5b45f0','#5a3ad6,#a56bf0','#27235c,#7a55e0'],WS=[['reply','img-clean'],['img-profile','trip-plan'],['learn-easy','img-phone'],['img-first','fridge'],['choose','work-mail']];
if($('#wall')&&!$('#wall').firstChild)$('#wall').innerHTML=[0,1,2,3,4].map(c=>{const n=WS[c].map((s,k)=>`<div class="tile"><img src="/img/${s}.jpg" alt=""></div>`+(k?'':`<div class="tile t" style="background:linear-gradient(150deg,${WC[c]})">${WT[c]}</div>`)).join('');return `<div class="col"><div>${n}${n}</div></div>`}).join('');
if(!$('#subt').firstChild){for(const k of ['text','image'])$(k==='text'?'#subt':'#subi').innerHTML=kc(k).map(c=>`<a href="#${k}" data-cat="${c[0]}">${c[1]}</a>`).join('');$('#ft1').innerHTML=$('#subt').innerHTML;$('#ft2').innerHTML=$('#subi').innerHTML}
const pic=p=>p.img?`<img class="pic" src="${esc(p.img)}" alt="${esc(p.imgalt||(p.kind==='image'?p.title+' 예시':''))}" loading="lazy">`:SCN[p.id]?scn(p.id):art(p.type==='blog'?'write':p.cat,posts('prompt').filter(x=>x.cat===p.cat).findIndex(x=>x.id===p.id)%2);
const blanks=p=>{const n=vars(p.body).size;return n?`<span>빈칸 ${n}개</span>`:''};
const meta=p=>`<span class="meta"><span>${esc(CAT[p.cat]||'')}</span><span>${KIND[p.kind]||''}</span>${blanks(p)}${p.tested?'<b>운영자가 써 봄</b>':''}</span>`;
const card=p=>`<a class="card" href="#post-${esc(p.id)}">${pic(p)}<h3>${esc(p.title)}</h3><span class="soft">${esc(p.sum)}</span>${meta(p)}</a>`;
const f1=g('Blue'),f2='#d3cffc',f3='#fff';
const IC={all:rr(5,5,17,17,5,f1)+rr(26,5,17,17,5,f2)+rr(5,26,17,17,5,f2)+pa('M34.500 25q1.500 8 9.500 9.500-8 1.500-9.500 9.500-1.500-8-9.500-9.500 8-1.500 9.500-9.500z',f1),
write:rr(14,6,30,21,7,f2)+pa('M36 25h-8l8 7z',f2)+rr(4,15,32,22,7,f1)+pa('M10 35h9l-9 8z','#726af0')+bars(11,22,[18,11],f3,7,3),
brief:rr(17,4,25,33,5,f2)+rr(7,10,26,34,5,f1)+bars(13,18,[14,14,9],f3,7,3),
learn:pa('M24 13Q15 7 4 10v28q11-3 20 3z',f1)+pa('M24 13q9-6 20-3v28q-11-3-20 3z',f2)+st('M10 18q5-1 9 1M10 25q5-1 9 1',f3,2.500),
trip:st('M17 14V8h14v6',f2,4)+rr(6,13,36,28,7,f1)+r(14,13,4,28,f2)+r(30,13,4,28,f2),
life:st('M18 4q-3 3 0 6M29 4q-3 3 0 6',f2,3)+rr(2,20,44,7,3.500,f2)+pa('M8 21h32v12q0 9-9 9H17q-9 0-9-9z',f1)+rr(6,15,36,7,3.500,'#8d85f4')+rr(13,27,4,8,2,f3),
work:rr(8,8,32,25,5,f1)+rr(13,13,22,15,2,f2)+bars(16,17,[14,9],f3,5,2.500)+pa('M3 35h42l-3 6H6z','#aaa5fb'),
image:rr(4,7,40,34,7,f1)+cir(33,17,4.500,f3)+pa('M8 37l11-15 9 10 5-5 8 10z',f2),
photo:rr(3,13,42,28,7,f1)+rr(14,7,20,10,4,f2)+cir(24,27,10.500,f3)+cir(24,27,6.500,'#8d85f4')+cir(39,19,2,f3),
illust:rr(4,6,32,36,6,f2)+pa('M4 34q8-10 16-4t16-6v12q0 6-6 6H10q-6 0-6-6z','#aaa5fb')+cir(14,17,4,f3)+`<g transform="rotate(38 36 24)">`+rr(32,2,8,28,3,f1)+pa('M32 30h8q0 9-4 13-4-4-4-13z','#8d85f4')+'</g>',
face:rr(5,5,38,38,11,f2)+cir(24,20,8.500,f1)+pa('M9 40q2-11 15-11t15 11q-2 3-6 3H15q-4 0-6-3z',f1),
wall:rr(20,7,25,21,4,f2)+rr(30,28,5,6,1,f2)+rr(5,10,20,34,5,f1)+rr(8.500,14,13,23,2.500,f3)+pa('M8.500 32l5-7 8 9v1q0 2-2 2h-9q-2 0-2-2z','#aaa5fb')+cir(15,40.500,1.500,f3),
card:rr(4,14,40,28,5,f1)+pa('M4 18l20 15 20-15v-1q0-3-3-3H7q-3 0-3 3z',f2)+pa('M24 13q-9-6-6-10 3-3 6 1 3-4 6-1 3 4-6 10z','#8d85f4'),
sns:rr(3,8,42,30,7,f1)+pa('M20 16l12 7-12 7z',f3)+rr(10,42,28,3.500,1.700,f2),
goods:pa('M10 20h28l3 20q0 4-4 4H11q-4 0-4-4z',f1)+st('M17 20v-6a7 7 0 0 1 14 0v6',f2,4)+cir(24,32,5,f3),
edit:rr(4,12,31,31,6,f2)+pa('M4 36l10-11 8 8 5-5 8 9q0 6-6 6H10q-6 0-6-6z','#aaa5fb')+st('M22 27L36 13',f1&&'#5b45f0',5)+pa('M38 3q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7z',f1),
think:cir(24,22,19,f2)+pa('M16 37h12l-10 9z',f2)+st('M18 17q0-7 6.500-7t6.500 6q0 4-4 6.500-2.500 1.500-2.500 4.500','#5b45f0',4.500)+cir(24.500,33,2.800,'#5b45f0')};
const ico=c=>`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[c]||''}</svg>`;
const note='<p class="sm soft" style="margin-top:20px">사진은 AI로 만든 예시이고, 그림은 구도를 보여 주려고 직접 그린 것입니다. 같은 문장을 써도 결과는 달라질 수 있습니다.</p>';
const feat=(p,tag)=>`<article class="fc"><a class="ph" href="#post-${esc(p.id)}" tabindex="-1" aria-hidden="true">${pic(p)}</a><div class="tx"><div class="hd">${ico(p.cat)}<h3><a href="#post-${esc(p.id)}">${esc(p.title)}</a></h3><span class="tag">${tag||(p.kind==='image'?'이미지':'텍스트')}</span></div><p>${esc(p.sum)}</p><div class="go"><a class="btn" href="#post-${esc(p.id)}">빈칸 채워 쓰기</a><button class="btn" data-eg="${esc(p.id)}">예시 문장 복사</button></div></div></article>`;
const topBox=(t,ks)=>`<div class="pan"><h3>${t}</h3>${(l=>l.length?`<ol>${l.map((p,i)=>`<li><a href="#post-${esc(p.id)}"><b>${i+1}</b>${pic(p)}<span><strong>${esc(p.title)}</strong><small>${esc(CAT[p.cat]||'')}</small></span></a></li>`).join('')}</ol>`:'<p>아직 고른 글이 없습니다.</p>')(tops(ks))}</div>`;
const tops=k=>(top5[k]||[]).map(get).filter(p=>p&&p.type==='prompt').slice(0,3);
const HK={text:['상황별로 고르는 AI 글쓰기 프롬프트','답장, 요약, 여행 일정, 업무 메일, 자기소개서까지 막막한 순간별로 모았습니다.',{write:['뭐라고 보낼지 막막할 때','받은 말과 하고 싶은 말만 적으면 답장이 나옵니다.'],brief:['읽을 게 너무 많을 때','긴 글과 메모를 핵심만 남겨 정리합니다.'],learn:['설명이 어렵기만 할 때','아는 만큼만 말하면 눈높이에 맞춰 풀어 줍니다.'],trip:['여행 계획이 귀찮을 때','날짜와 취향만 알려 주고 코스와 짐 목록을 받으세요.'],life:['오늘 뭐 먹지 싶을 때','냉장고 재료와 집안일을 적으면 순서를 정해 줍니다.'],work:['업무 글이 부담될 때','메일과 자기소개서의 첫 초안을 빠르게 만듭니다.'],think:['혼자 정하기 어려울 때','장단점을 나란히 놓고 결정할 기준을 찾습니다.']}],
image:['만들고 싶은 결과로 고르는 AI 그림 프롬프트','프로필, 배경화면, 썸네일, 사진 배경 지우기까지 원하는 결과별로 모았습니다.',{illust:['머릿속 장면을 보고 싶을 때','주인공, 장소, 느낌만 정하면 그림이 됩니다.'],wall:['배경화면을 바꾸고 싶을 때','시계와 아이콘 자리를 비워 둔 배경을 만듭니다.'],face:['프로필이 필요할 때','내 사진이나 상상 속 캐릭터로 프로필을 만듭니다.'],edit:['사진에 거슬리는 게 있을 때','지울 것과 남길 것을 말하면 깔끔하게 고칩니다.'],photo:['사진 같은 장면이 필요할 때','빛과 시간, 각도를 정해 실감 나게 만듭니다.'],card:['마음을 전하고 싶을 때','축하 카드와 초대장 바탕을 만듭니다.'],sns:['올릴 이미지가 없을 때','영상 썸네일과 글귀 배경을 만듭니다.'],goods:['음식과 물건을 돋보이게 할 때','조명과 배경을 정해 깔끔하게 연출합니다.']}]};
const rail=k=>{const [t,s,m]=HK[k];return `<section class="band sl"><div class="top2"><div><span class="pill">${KIND[k]}</span><h2>${t}</h2><p>${s}</p></div><div class="ar"><button data-ar="-1" aria-label="이전" disabled><svg viewBox="0 0 20 20"><path d="M12 4l-6 6 6 6"/></svg></button><button data-ar="1" aria-label="다음"><svg viewBox="0 0 20 20"><path d="M8 4l6 6-6 6"/></svg></button></div></div><div class="rail" tabindex="0" role="region" aria-label="${KIND[k]} 상황별 모음">${Object.keys(m).map(c=>{const l=posts('prompt').filter(p=>p.cat===c),p=l.find(x=>x.img)||l[0];return p?`<a href="#${k}" data-cat="${c}">${pic(p)}<h3>${m[c][0]}</h3><p>${m[c][1]}</p></a>`:''}).join('')}</div></section>`};
const topList=(k,t)=>{const l=(top5[k]||[]).map(get).filter(p=>p&&p.type==='prompt');return `<div><div class="head"><h2>${t}</h2></div>${l.length?`<ol>${l.map((p,i)=>`<li><a href="#post-${esc(p.id)}"><b>${i+1}</b><span>${esc(p.title)}</span></a></li>`).join('')}</ol>`:'<p>아직 고른 글이 없습니다.</p>'}</div>`};
const rankTable=n=>`<table><thead><tr><th>전체 순위</th><th>도구</th><th class="use">이럴 때</th><th class="num">월 방문</th><th class="num">전월 대비</th></tr></thead><tbody>${(rank.rows||[]).slice(0,n).map(x=>{const u=link(x[5]);return `<tr><td>${esc(x[0])}</td><td>${u?`<a href="${u}">${esc(x[1])}</a>`:`<b>${esc(x[1])}</b>`}<small>${esc(x[4])}</small></td><td class="use">${esc(x[4])}</td><td class="num">${esc(x[2])}</td><td class="num ${/^\+?[\d.]*[1-9]/.test(x[3])?'up':''}">${esc(x[3])}</td></tr>`}).join('')}</tbody></table>
<p class="sm soft" style="margin-top:14px">출처: <a href="${link(rank.src)}">AICPB 글로벌 AI 순위(웹사이트)</a>, ${esc(rank.month)} 방문 수 기준. 처음 써 볼 만한 도구만 골라 실었으며 '전체 순위'는 원본 표의 순위입니다.</p>`;
const rankSay=()=>{const x=(rank.rows||[])[0];return x&&+x[0]===1?`<p style="margin:-10px 0 18px">AICPB의 ${esc(rank.month)} 웹사이트 집계에서 월 방문이 가장 많은 AI 서비스는 ${esc(x[1])}(${esc(x[2])} 회)였습니다.</p>`:''};
const glist=l=>`<ul class="glist">${l.map(p=>`<li><a href="#post-${esc(p.id)}"><h3>${esc(p.title)}</h3><span class="soft">${esc(p.sum)}</span></a></li>`).join('')}</ul>`;
const faq=h=>{const l=posts('faq');return l.length?`<section class="band faq"><div><${h}>자주 묻는 질문</${h}><p style="margin-top:12px">프롬프트 뜻부터 사용법, 개인정보까지 처음 쓰는 분을 위한 답입니다.</p></div><div>${l.map(p=>`<details name="faq"><summary>${esc(p.title)}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><p>${esc(p.sum)}</p></details>`).join('')}</div></section>`:''};
const terms=l=>`<dl>${l.map(p=>`<div id="t${esc(p.id)}"><dt>${esc(p.title)}</dt><dd class="soft">${esc(p.sum)}</dd></div>`).join('')}</dl>`;

const bcard=p=>`<a class="card" href="#post-${esc(p.id)}">${pic(p)}<h3>${esc(p.title)}</h3><span class="soft">${esc(p.sum)}</span><span class="meta"><b>${esc(BC[p.bcat]||'블로그')}</b><span>${esc(p.date)}</span></span></a>`;
const NX=[...NEXT,...NEXTI],next=m=>`<div class="next">${NX.map((n,i)=>m===undefined||(i>=NEXT.length)===m?`<button data-next="${i}"><small>${n[0]}</small><b>${n[1]}</b></button>`:'').join('')}</div>`;
const pages={
home(){const A=posts('prompt'),n=k=>A.filter(p=>p.kind===k).length,im=hkind==='image',
 l=hkind==='rec'?[0,1,2].flatMap(i=>[[tops('week')[i],'이번 주 추천'],[tops('iweek')[i],'이번 주 추천']]).concat([[tops('month')[0],'이번 달 추천'],[tops('imonth')[0],'이번 달 추천']]).filter(x=>x[0]):A.filter(p=>p.kind===hkind).map((p,i,a)=>[p,'',(p.img?0:2)+(a.findIndex(x=>x.cat===p.cat)===i?0:1)]).sort((a,b)=>a[2]-b[2]).slice(0,8);
 return `<section class="band pick"><h2>답장부터 배경화면까지<br>무엇을 부탁하고 싶나요?</h2><p class="ld">글쓰기, 요약, 여행 계획에 쓰는 텍스트 프롬프트 ${n('text')}개와 프로필, 배경화면, 사진 편집에 쓰는 이미지 프롬프트 ${n('image')}개를 무료로 복사할 수 있습니다.</p><form class="find" id="hfind"><input class="field" id="hq" type="search" placeholder="예: 답장, 여행, 배경화면, 프로필" aria-label="프롬프트 검색"><button class="btn">찾기</button></form>
<div class="pills" role="group" aria-label="프롬프트 종류">${[['rec','추천'],['text','텍스트 프롬프트'],['image','이미지 프롬프트']].map(k=>`<button data-hkind="${k[0]}" aria-pressed="${hkind===k[0]}">${k[1]}</button>`).join('')}</div>
<div class="big">${l.map(x=>feat(x[0],x[1])).join('')}</div><p class="all"><a class="btn line" href="#${hkind==='rec'?'prompts':hkind}" data-cat="">${hkind==='rec'?'전체 프롬프트':KIND[hkind]} ${hkind==='rec'?A.length:n(hkind)}개 모두 보기</a></p>${note.replace(' soft','')}</section>
<section class="band use3"><h2>처음 써도 쉬운<br>AI 프롬프트 사용법 3단계</h2><ol><li><b>Step 1</b><h3>하고 싶은 일 고르기</h3><p>글과 그림 중에서 필요한 프롬프트를 엽니다.</p><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="6" width="28" height="28" rx="6"/><path d="M13 21l5 5 10-12"/></svg></li><li><b>Step 2</b><h3>빈칸에 내 상황 적기</h3><p>예시를 보고 내 이야기로 바꿔 적습니다.</p><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 32l3-9L27 7l6 6-16 16-9 3zM23 11l6 6"/></svg></li><li><b>Step 3</b><h3>복사해서 AI에 붙여 넣기</h3><p>답이 아쉬우면 같은 대화에서 이어 말합니다.</p><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="13" y="13" width="21" height="21" rx="5"/><path d="M8 26a3 3 0 0 1-2-3V10a4 4 0 0 1 4-4h13a3 3 0 0 1 3 2"/></svg></li></ol><h3>지금 바로 붙여 넣어 볼까요?</h3><div class="acts"><a class="btn" href="https://chatgpt.com">ChatGPT 열기</a><a class="btn" href="https://gemini.google.com">Gemini 열기</a><a class="btn" href="https://claude.ai">Claude 열기</a></div></section>
${rail('text')}${rail('image')}
<section class="band duo"><div class="w"><h2>이번 달 추천 프롬프트 TOP 3</h2><p class="soft" style="margin-top:8px">조회수가 아니라 운영자가 처음 쓰는 분에게 권하는 순서입니다.</p></div>${topBox('텍스트 프롬프트','month')}${topBox('이미지 프롬프트','imonth')}</section>
<section class="band"><h2>AI 답변이 마음에 안 들 때 이어서 쓰는 문장</h2><p style="margin:8px 0 20px">누르면 복사됩니다. 같은 대화창에 그대로 붙여 넣으면 됩니다.</p>${next(im)}</section>
<section class="band" style="padding-top:0"><div class="head"><h2>많이 쓰는 생성형 AI 순위</h2><a href="#ai-tools">전체 보기</a></div>${rankSay()}${rankTable(5)}</section>
${(b=>b.length?`<section class="band" style="padding-top:0"><div class="head"><h2>블로그 새 글</h2><a href="#blog" data-fbl="">모두 보기</a></div><div class="grid blg">${b.map(bcard).join('')}</div></section>`:'')(posts('blog').slice(0,3))}
<section class="band dark"><div class="head"><h2>프롬프트 잘 쓰는 법</h2><a href="#guides">모두 보기</a></div>${glist(posts('guide').slice(0,3))}</section>
<section class="band"><div class="head"><h2>처음 만나는 AI 용어 뜻</h2><a href="#terms">용어사전 보기</a></div>${terms(posts('term').slice(0,6))}</section>${faq('h2')}`},
faq(){return faq('h1')},
blog(){const l=posts('blog').filter(p=>!bcat||p.bcat===bcat);return `<section class="band"><h1>프롬프트바다 블로그</h1><p class="lead">ChatGPT 글쓰기, AI 이미지 만들기, 프롬프트 활용법을 바로 따라 할 수 있는 예시 문장과 함께 소개합니다.</p><div class="filters" role="group" aria-label="블로그 분야">${[['','전체'],...BCATS].map(x=>`<button data-fb="${x[0]}" aria-pressed="${bcat===x[0]}">${x[1]}</button>`).join('')}</div>${l.length?`<div class="grid blg">${l.map(bcard).join('')}</div>`:'<h3>아직 올라온 글이 없습니다</h3><p class="soft">다른 분야를 골라 보세요.</p>'}</section>`},
first(){return `<section class="band"><h1>생성형 AI 처음 시작하는 법</h1><p class="lead">AI 하나를 골라 평소 말투로 부탁하고, 답을 보며 한 번 더 말하면 됩니다. 아래 다섯 단계를 따라 해 보세요.</p><ol class="steps">
<li><div><h2>하나만 고르세요</h2><p>처음에는 무엇을 써도 괜찮습니다. <a href="https://chatgpt.com">ChatGPT</a>, <a href="https://gemini.google.com">Gemini</a>, <a href="https://claude.ai">Claude</a> 중 하나를 열어 보세요. 유료 결제는 불편함을 느낀 다음에 생각해도 늦지 않습니다.</p></div></li>
<li><div><h2>평소 말투로 부탁하세요</h2><p>명령어는 없습니다. 누구에게, 무엇을, 어떤 느낌으로, 얼마나 필요한지만 말하면 됩니다.</p><q>친구에게 보낼 감사 인사를 다정한 말투로 3문장으로 써 줘.</q></div></li>
<li><div><h2>한 번 더 말하세요</h2><p>첫 답은 초안입니다. 새로 시작하지 말고 같은 대화에서 바꾸고 싶은 점을 하나씩 말하세요.</p><q>좋아. 그런데 조금 덜 딱딱하게, 한 문장 줄여 줘.</q></div></li>
<li><div><h2>중요한 내용은 확인하세요</h2><p>AI는 틀린 말도 자신 있게 합니다. 날짜, 금액, 건강과 법에 관한 내용은 원래 자료를 찾아보세요. <a href="#post-check-ai-answers">확인하는 방법</a></p></div></li>
<li><div><h2>개인정보는 넣지 마세요</h2><p>주민등록번호, 카드번호, 비밀번호, 다른 사람의 연락처는 지우고 붙여 넣으세요. <a href="#post-ai-privacy">말하지 말아야 할 것</a></p></div></li></ol></section>
<section class="band tops" style="display:block"><h2 style="margin-bottom:20px">이어서 말할 때 쓰는 문장</h2>${next()}</section>
<section class="band"><h2 style="margin-bottom:22px">첫 연습으로 좋은 프롬프트</h2><div class="grid">${['reply','fridge','img-first','img-phone'].map(get).filter(Boolean).map(card).join('')}</div></section>`},
prompts(){return `<section class="band"><h1>${cat?CAT[cat]+' '+KIND[kind]:KIND[kind]||'전체 프롬프트'}</h1><p class="lead" style="margin-bottom:22px">${cat?`${CATS.find(c=>c[0]===cat)[2]}에 쓰는 한국어 ${KIND[kind]}입니다. 빈칸만 채워 무료로 복사하세요.`:{text:'답장, 요약, 여행 일정, 업무 메일에 쓰는 한국어 프롬프트입니다. 빈칸을 채워 ChatGPT, Gemini, Claude에 붙여 넣으세요.',image:'프로필, 배경화면, 썸네일을 만들고 사진을 고치는 한국어 프롬프트입니다. 이미지를 만들 수 있는 AI에서 사용하세요.'}[kind]||'ChatGPT, Gemini, Claude에 붙여 넣는 텍스트와 이미지 프롬프트를 한곳에서 찾아보세요.'}</p><div class="filters"><input class="field" id="q" type="search" value="${esc(q)}" placeholder="제목이나 내용으로 검색" aria-label="검색">
${[['','전체'],['text','텍스트'],['image','이미지']].map(c=>`<a href="#${c[0]||'prompts'}" data-cat="" ${kind===c[0]?'aria-current="true"':''}>${c[1]}</a>`).join('')}</div>${kind?`<div class="filters">${[['','모든 분야'],...kc(kind)].map(c=>`<a href="#${kind}" data-cat="${c[0]}" ${cat===c[0]?'aria-current="true"':''}>${c[1]}</a>`).join('')}</div>`:''}<div id="res"></div>${kind==='text'?'':note}</section>`},
'ai-tools'(){return `<section class="band"><h1>생성형 AI 순위</h1><p class="lead">전 세계 웹사이트 방문 수 순위에서 처음 써 볼 만한 AI 도구만 추렸습니다. 순위가 높다고 나에게 맞는 것은 아니니 '이럴 때'를 먼저 보세요.</p>${rankTable()}</section>`},
guides(){return `<section class="band"><h1>프롬프트 활용가이드</h1><p class="lead">프롬프트 잘 쓰는 법, AI 그림 고치는 말, 답변 확인법과 개인정보 주의점을 정리했습니다.</p>${glist(posts('guide'))}</section>`},
terms(){return `<section class="band"><h1>AI 용어사전</h1><p class="lead">프롬프트, 토큰, 환각처럼 생성형 AI를 쓸 때 자주 만나는 용어를 쉬운 말로 풀었습니다.</p>${terms(posts('term'))}</section>`},
post(id){const p=get(id);if(!p)return `<section class="band"><h1>글을 찾을 수 없습니다</h1><p class="lead">삭제되었거나 주소가 바뀌었습니다.</p><a class="btn" href="#prompts">프롬프트 보기</a></section>`;
 
 if(p.type==='blog'){const hs=p.toc,rel=p.rel.map(get).filter(Boolean).slice(0,4),oth=posts('blog').filter(x=>x.id!==id).slice(0,3);
 return `<section class="band"><p class="crumb"><a href="#blog" data-fbl="">블로그</a> / <a href="#blog" data-fbl="${esc(p.bcat)}">${esc(BC[p.bcat]||'전체')}</a></p><h1>${esc(p.title)}</h1><article class="art"><p class="meta"><span>글 프롬프트바다 운영자</span><time datetime="${esc(p.date)}">${esc(p.date)}</time>${p.updated&&p.updated!==p.date?`<span>${esc(p.updated)} 고침</span>`:''}</p><div class="cov">${pic(p)}</div><div class="key"><b>핵심 요약</b><p>${esc(p.sum)}</p></div>${hs.length>2?`<div class="toc"><b>이 글의 순서</b><ol>${hs.map((x,i)=>`<li><a href="#s${i}">${esc(x)}</a></li>`).join('')}</ol></div>`:''}<div class="prose">${p.html}</div></article></section>
 ${rel.length?`<section class="band dark"><h2 style="margin-bottom:22px">이 글에 나온 프롬프트</h2><div class="grid">${rel.map(card).join('')}</div></section>`:''}${oth.length?`<section class="band"><div class="head"><h2>다른 블로그 글</h2><a href="#blog" data-fbl="">모두 보기</a></div><div class="grid blg">${oth.map(bcard).join('')}</div></section>`:''}`}
 if(p.type!=='prompt')return `<section class="band"><p class="crumb"><a href="#${{term:'terms',faq:'faq'}[p.type]||'guides'}">${TYPE[p.type]||''}</a></p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.sum)}</p><div class="prose">${p.html}</div><div class="acts"></div></section>`;
 const vs=[...vars(p.body)],f=fills[id]||{};
 const more=posts('prompt').filter(x=>x.id!==id&&x.kind===p.kind).sort((a,b)=>(b.cat===p.cat)-(a.cat===p.cat)).slice(0,4);
 return `<section class="band"><p class="crumb"><a href="#${p.kind==='image'?'image':'text'}" data-cat="">${KIND[p.kind]||'프롬프트'}</a> / <a href="#${p.kind==='image'?'image':'text'}" data-cat="${esc(p.cat)}">${esc(CAT[p.cat]||'전체')}</a></p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.sum)}</p><div class="work"><div>${p.img||p.kind==='image'?`<figure class="fig">${pic(p)}<figcaption class="sm soft">${p.result?'이 프롬프트로 실제 만든 결과입니다.':p.kind!=='image'?'AI로 만든 사진입니다.':p.img?'AI로 만든 예시 사진입니다. 빈칸에 적은 내용과 그림 느낌에 따라 결과가 달라집니다.':'구도를 보여 주는 예시 그림입니다. AI가 만든 결과가 아닙니다.'}</figcaption></figure>`:''}${vs.length?`<form class="slip" id="slip"><h3 style="margin-bottom:14px">빈칸 채우기</h3>${vs.map(([k,e],i)=>`<label>${esc(k)}<textarea class="field" rows="${e.length>24?2:1}" id="v${i}" data-v="${esc(k)}" placeholder="예: ${esc(e)}">${esc(f[k]||'')}</textarea></label>`).join('')}<div class="acts" style="margin:0"><button type="button" class="btn line" data-ex>예시로 채우기</button><button type="button" class="btn line" data-clr>모두 지우기</button></div></form>`:''}</div>
 <div><pre class="out" id="out"></pre><div class="acts"><button class="btn blue" id="copy">프롬프트 복사</button><span class="msg" id="cmsg" role="status"></span></div><p class="sm soft">${p.kind==='image'?'복사한 뒤 이미지를 만들 수 있는 AI에 붙여 넣으세요. 예: <a href="https://chatgpt.com">ChatGPT</a>, <a href="https://gemini.google.com">Gemini</a>. 요금제에 따라 만들 수 있는 장수가 다를 수 있습니다.':'복사한 뒤 붙여 넣을 곳: <a href="https://chatgpt.com">ChatGPT</a>, <a href="https://gemini.google.com">Gemini</a>, <a href="https://claude.ai">Claude</a>'}</p>${p.tips?`<div class="tip"><h3>써 보기 전에</h3><p>${esc(p.tips)}</p></div>`:''}<p class="meta" style="margin-top:16px"><span>${esc(p.date)}</span><span>${KIND[p.kind]||''}</span>${p.tested?'<b>운영자가 써 봄</b>':''}</p></div></div></section>
 <section class="band tops" style="display:block"><h2 style="margin-bottom:22px">함께 쓰면 좋은 프롬프트</h2><div class="grid">${more.map(card).join('')}</div></section>`},
};
let view='home',arg='';
// 옛 #이름 링크를 실제 주소로 바꿈
const to=(h,c)=>{if(!h||h==='home')return '/';if(h.startsWith('post-')){const p=get(h.slice(5));return p?`/${p.type}/${p.id}/`:'/prompts/'}return h==='first'?'/start/':(h==='text'||h==='image')&&c?`/${h}/${c}/`:`/${h}/`};
const fix=r=>r.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href').slice(1);if(/^s\d+$/.test(h))return;a.setAttribute('href',to(h,a.dataset.cat)+(a.dataset.fbl?'#'+a.dataset.fbl:''));delete a.dataset.cat;delete a.dataset.fbl});
function route(path){const s=path.split('/').filter(Boolean);arg='';kind=cat='';
 if(['prompt','guide','blog'].includes(s[0])&&s[1]){view='post';arg=s[1]}
 else if(['text','image','prompts'].includes(s[0])){view='prompts';kind=s[0]==='prompts'?'':s[0];cat=CAT[s[1]]?s[1]:''}
 else view=({start:'first','ai-tools':'ai-tools',guides:'guides',terms:'terms',faq:'faq',blog:'blog'})[s[0]]||'home'}
const rails=()=>V.querySelectorAll('.rail').forEach(r=>r.onscroll=()=>{const b=r.parentNode.querySelectorAll('[data-ar]');b[0].disabled=r.scrollLeft<8;b[1].disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8});
function draw(){V.innerHTML=pages[view](arg);
 if(!['home','faq'].includes(view)){const s=V.querySelector('section'),e=['.crumb','h1','.lead'].map(x=>s.querySelector(x)).filter(x=>x?.parentNode===s);if(e.length){const d=document.createElement('section');d.className='band phead';e.forEach(x=>{x.style.margin='';d.append(x)});V.prepend(d)}}
 rails();if(view==='prompts')list();if(view==='post')out();fix(V)}
function list(){const n=q.trim().toLowerCase().split(/\s+/).filter(Boolean),l=posts('prompt').filter(p=>(!cat||p.cat===cat)&&(!kind||p.kind===kind)&&n.every(w=>[p.title,p.sum,p.body,CAT[p.cat]].join(' ').toLowerCase().includes(w)));
 $('#res').innerHTML=l.length?`<p class="soft" style="margin-bottom:18px">${l.length}개</p><div class="grid">${l.map(card).join('')}</div>`:'<h3>맞는 프롬프트가 없습니다</h3><p class="soft">검색어를 줄이거나 작업을 전체로 바꿔 보세요.</p>';fix($('#res'))}
function out(){const p=get(arg);if(!p||p.type!=='prompt')return;const f=fills[arg]||{},left=[...vars(p.body).keys()].filter(k=>!f[k]?.trim()).length;
 $('#out').innerHTML=String(p.body).split(/(\{\{[^}]+\}\})/).map(s=>{const m=[...s.matchAll(RE)][0];if(!m)return esc(s);const v=f[m[1].trim()]?.trim();return v?`<mark class="ok">${esc(v)}</mark>`:`<mark>[${esc(m[1].trim())}]</mark>`}).join('');
 $('#copy').textContent=left?`프롬프트 복사 (빈칸 ${left}개 남음)`:'프롬프트 복사'}
const MKS={text:[[['누구에게',['부모님께','친구에게','직장 동료에게','선생님께','이웃에게']],['무엇을',['안부 문자를','감사 인사를','사과의 말을','부탁하는 글을','축하 인사를']],['말투',['다정한','정중한','가벼운','담백한']],['얼마나',['3문장으로','한 문장으로','5줄 안으로']]],['보낼','','말투로,','써 줘.']],
image:[[['무엇이',['주황 고양이가','작은 강아지가','꼬마 로봇이','토끼 가족이']],['어디서',['비 오는 골목에서','햇살 드는 공원에서','벚꽃 핀 길에서','눈 내린 숲에서']],['그림 느낌',['수채화로,','그림책처럼,','필름 사진처럼,','종이 공예처럼,']],['비율',['정사각형으로','세로로 길게','가로로 넓게']]],['','산책하는 모습을','','그려 줘.']]};
let mm='text',MK,mw;const setM=(m,v)=>{mm=MKS[m]?m:'text';[MK,mw]=MKS[mm];$('#mk').innerHTML=MK.map(([l,o],i)=>`<label>${l}<select id="m${i}">${o.map(x=>`<option>${x}</option>`).join('')}</select></label>${mw[i]?`<span>${mw[i]}</span>`:''}`).join('');v?.forEach((x,i)=>$('#m'+i).selectedIndex=x);document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mm));$('#mmsg').textContent=''};if($('#mk'))setM('text');
const mtext=()=>MK.map((m,i)=>$('#m'+i).value+(mw[i]?' '+mw[i]:'')).join(' ');
const clip=async(t,el,ok)=>{try{await navigator.clipboard.writeText(t);el.textContent=ok}catch{el.textContent='자동 복사가 막혔습니다. 문장을 길게 눌러 복사하세요: '+t}};
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){q=t.value;list()}
 else if(t.dataset.v){(fills[arg]??={})[t.dataset.v]=t.value;out();}
 else if(/^m\d$/.test(t.id||''))$('#mmsg').textContent=''});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='hfind')location.href='/prompts/?q='+encodeURIComponent($('#hq').value.trim())});
document.addEventListener('click',async e=>{const t=e.target.closest('button,a');if(!t)return;const D=t.dataset;
 if(t.id==='halt')t.textContent=$('#top').classList.toggle('stop')?'다시 움직이기':'움직임 멈추기'
 if(D.hkind){hkind=D.hkind;draw();V.querySelector(`[data-hkind="${hkind}"]`).focus({preventScroll:true})}
 if('ex'in D||'clr'in D){fills[arg]='ex'in D?Object.fromEntries(vars(get(arg).body)):{};draw()}
 if(t.id==='mcopy')clip(mtext(),$('#mmsg'),'복사했습니다. AI에 붙여 넣어 보세요.');
 if(D.mode)setM(D.mode);
 if(D.eg){const p=get(D.eg);await clip(p.body.replace(RE,(m,a,b)=>b||`[${a.trim()}]`),t,'복사했습니다');setTimeout(()=>t.textContent='예시 문장 복사',2500)}
 if(D.ar){const r=t.closest('.sl').querySelector('.rail');r.scrollBy({left:D.ar*(r.firstElementChild.offsetWidth+24),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 if(t.id==='mmix'){MK.forEach((m,i)=>{const e=$('#m'+i);e.selectedIndex=(e.selectedIndex+1+Math.floor(Math.random()*(m[1].length-1)))%m[1].length});$('#mmsg').textContent=''}
 if('next'in D){const n=NX[D.next],e=t.querySelector('small');await clip(n[1],e,'복사했습니다');setTimeout(()=>e.textContent=n[0],2500)}
 if(t.id==='copy'){try{await navigator.clipboard.writeText($('#out').textContent);$('#cmsg').textContent='복사했습니다.'}catch{getSelection().selectAllChildren($('#out'));$('#cmsg').textContent='자동 복사가 막혀 글을 선택해 두었습니다. Ctrl+C를 누르세요.'}setTimeout(()=>{const m=$('#cmsg');if(m)m.textContent=''},5000)}
 if('fb'in D){bcat=D.fb;draw();V.querySelector(`[data-fb="${bcat}"]`).focus({preventScroll:true})}
});
// 빌드할 때는 render로 페이지를 만들고, 브라우저에서는 만들어진 페이지에 동작만 붙임
if(window.__build)window.__render=p=>{hkind='rec';q=bcat='';route(p);draw()};
else{route(location.pathname);rails();
 if(view==='prompts'){q=new URLSearchParams(location.search).get('q')||'';if(q){$('#q').value=q;list()}}
 const b=()=>{if(view==='blog'){const h=location.hash.slice(1);bcat=BC[h]?h:'';draw()}};if(location.hash)b();addEventListener('hashchange',b)}
}
