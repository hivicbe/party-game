// Supabase 프로젝트의 주소와 공개용 키. secret, service_role 키는 넣지 않는다.
const SUPABASE_URL='https://vjflyqwrucfrulrqfkbk.supabase.co',SUPABASE_KEY='sb_publishable_ulvruYO8A3vyQp-IOHvd_g_IhnjqgXR';
// 로그인 없는 웹 배포용 접속. Supabase 실시간 방송으로 서로의 상태를 주고받는다.
// 무료 요금제의 초당 메시지 한도를 아끼려고, 바뀔 때만 전체를 보내고 평소엔 4초마다 짧은 신호만 보낸다.
window.WEB=true;
{const peer=Math.random().toString(36).slice(2,12);let sb=null;
const mk=name=>new Promise((ok,no)=>{const PS=new Map(),L=new Set();let mine={},rev=0,live=true,up=false,tm=null,asked=0;
 const ch=sb.channel(name,{config:{broadcast:{self:false}}});
 const all=()=>[{peer,sameTab:true,isMe:true,kind:'viewer',presence:mine},...[...PS].filter(([,v])=>v.p).map(([k,v])=>({peer:k,sameTab:false,isMe:false,kind:'viewer',presence:v.p}))];
 const fire=()=>{if(live)for(const f of L)f({peers:all()})};
 const tx=(event,payload)=>{if(up&&live)ch.send({type:'broadcast',event,payload}).catch(()=>{})};
 const full=()=>{clearTimeout(tm);tm=null;tx('p',{i:peer,r:rev,p:mine})},soon=(ms=15)=>{if(!tm)tm=setTimeout(full,ms)};
 const ask=()=>{const n=Date.now();if(n-asked>700){asked=n;tx('q',{i:peer})}};
 ch.on('broadcast',{event:'p'},({payload:d})=>{if(!d||typeof d.i!=='string'||!d.p||typeof d.p!=='object')return;const o=PS.get(d.i);if(o&&o.p&&d.r<o.r){o.t=Date.now();return}PS.set(d.i,{p:d.p,r:d.r,t:Date.now()});fire()})
 .on('broadcast',{event:'h'},({payload:d})=>{if(!d)return;const o=PS.get(d.i);if(o)o.t=Date.now();if(!o||o.r!==d.r)ask()})
 .on('broadcast',{event:'q'},()=>soon(Math.random()*120))
 .on('broadcast',{event:'b'},({payload:d})=>{if(d&&PS.delete(d.i))fire()});
 const hb=setInterval(()=>{tx('h',{i:peer,r:rev});const n=Date.now();let c=false;if(up)for(const[k,v]of PS)if(n-v.t>13000){PS.delete(k);c=true}if(c)fire()},4000);
 const seen=()=>{if(document.visibilityState==='visible'){for(const v of PS.values())v.t=Date.now();full();ask()}},bye=()=>tx('b',{i:peer});
 document.addEventListener('visibilitychange',seen);addEventListener('pagehide',bye);addEventListener('pageshow',seen);
 const api={peers:all,connected:()=>up,onPeers(f){L.add(f);setTimeout(fire);return()=>L.delete(f)},onConnection(f){f(up);return()=>{}},
  async presence(p){mine={...mine,...p};for(const k in mine)if(mine[k]===null)delete mine[k];rev++;soon();setTimeout(fire)},
  async leave(){bye();live=false;clearInterval(hb);document.removeEventListener('visibilitychange',seen);removeEventListener('pagehide',bye);removeEventListener('pageshow',seen);setTimeout(()=>sb.removeChannel(ch),300)}};
 const to=setTimeout(()=>{if(!up){api.leave();no(Error('timeout'))}},12000);
 ch.subscribe(s=>{if(s==='SUBSCRIBED'){up=true;clearTimeout(to);for(const v of PS.values())v.t=Date.now();full();asked=0;ask();ok(api)}else up=false})});
// 공개 링크에서는 모르는 사람 방이 보이지 않게, 방 목록 없이 번호나 초대 링크로만 들어온다.
const root={peers:()=>[],connected:()=>true,onPeers:()=>()=>{},onConnection:()=>()=>{},presence:async()=>{},join:n=>mk(n)};
window.claude={use:async n=>{if(n!=='room'||!window.supabase||!/^https:/.test(SUPABASE_URL))return null;sb=sb||supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});return root}}}
// 게임에 쓰는 낱말들. 여기만 고치면 문제가 바뀐다.
const DECOY='발사믹,발자국,발차기,박사,발표,방사,밥상,발사대,발산,발상,발생,팔찌,발가락,벌써,발라드,발바닥,말싸움,발전,발레,박수,반사,감사,만사,발냄새'.split(',');
const FIVE=`빨간색 과일|네 발 달린 동물|바다에 사는 것|편의점에서 파는 것|냉장고 안에 있는 것|라면 이름|아이스크림 이름|과자 이름|치킨 종류|김밥 속 재료|피자 토핑|국이나 찌개|떡 종류|빵 종류|커피 메뉴|매운 음식|하얀 음식|동그란 것|네모난 것|긴 것|바퀴 달린 것|날아다니는 것|소리 나는 것|냄새 나는 것|차가운 것|뜨거운 것|비싼 것|주머니에 넣는 것|가방 속 물건|화장실에 있는 것|침대 위에 있는 것|책상 위에 있는 것|학교에 있는 것|병원에 있는 것|공항에 있는 것|놀이공원에 있는 것|결혼식에서 보는 것|캠핑 준비물|여행 준비물|비 오는 날 필요한 것|여름 하면 떠오르는 것|겨울 하면 떠오르는 것|가을 하면 떠오르는 것|봄에 피는 꽃|유럽 나라|아시아 나라|남미 나라|수도 이름|서울 지하철역|한국 도시|한국 산|한국 섬|강 이름|외국 도시|제주도에 있는 것|공으로 하는 운동|공 없이 하는 운동|올림픽 종목|악기|가수 이름|배우 이름|축구 선수|만화 주인공|영화 제목|드라마 제목|동화 제목|전래동화 등장인물|위인|직업|제복 입는 직업|가족을 부르는 말|몸에 두 개 있는 것|얼굴에 있는 것|옷 종류|신발 종류|액세서리|머리 모양|색깔|보석|별자리나 행성|곤충|새 종류|물고기|멸종한 동물|털 많은 동물|느린 동물|줄무늬 있는 것|나무로 만든 것|유리로 만든 것|종이로 만든 것|플라스틱으로 만든 것|끈적한 것|부드러운 것|뾰족한 것|잃어버리기 쉬운 것|아침에 하는 일|자기 전에 하는 일|엄마가 자주 하는 말|지각했을 때 핑계|거절할 때 하는 말|첫 데이트 장소|생일 선물|스마트폰 앱|자동차 회사|브랜드 이름|게임 이름|보드게임 이름|한글 자음으로 시작하는 ㄱ 동물|ㅅ으로 시작하는 음식|ㅂ으로 시작하는 물건|네 글자 단어|영어로 된 색깔|사자성어|속담|감정을 나타내는 말|병 안에 든 것|줄 서서 먹는 것|두 명이 필요한 것|버리기 아까운 것`.replace('한글 자음으로 시작하는 ㄱ 동물','ㄱ으로 시작하는 동물').split('|');
const CAT=`과일|채소|국수 종류|떡볶이집 메뉴|중국집 메뉴|분식|김치 종류|고기 부위|음료수|술|초콜릿 과자|빵집 메뉴|패스트푸드점|햄버거 이름|소스나 양념|견과류|해산물|아침 식사|야식|할머니 댁 음식|강아지 품종|바다 동물|농장 동물|동물원 동물|곤충|새|공룡|꽃|나무|유럽 도시|미국 도시|일본 도시|아시아 수도|섬나라|한국 광역시|서울의 구|서울 지하철역|한국 산|강|바다 이름|고속도로 휴게소에 있는 것|관광지|대학교|통신사나 은행|자동차 회사|옷 브랜드|신발 브랜드|화장품|문구류|주방 도구|가전제품|가구|공구|청소 도구|장난감|탈것|배 종류|악기|아이돌 그룹|남자 가수|여자 가수|트로트 가수|남자 배우|여자 배우|개그맨|MC|운동선수|축구팀|야구팀|구기 종목|겨울 스포츠|춤 종류|한국 영화|외국 영화|디즈니 영화|드라마|예능 프로그램|만화|게임|보드게임|동화책|소설|작가|화가|작곡가|과학자|조선 시대 왕|독립운동가|한국 대통령이 아닌 정치인|외국 위인|악당|공주|마법사|신화 속 인물|직업|학교 과목|취미|기념일|나라 이름|언어|화폐 단위|색깔|도형|몸속 기관|얼굴 부위|뼈나 근육|감정|사투리|유행어|의성어|사자성어|속담|요일이나 달|날씨|행성|보석|금속|옛날 물건|유튜버|앱 이름|노래방 애창곡|캐럴`.split('|').filter(c=>!c.includes('정치인'));
// 초성게임 문제. 이 낱말들의 초성을 문제로 낸다. 그래서 답이 없는 초성은 나오지 않는다.
const CHO2='가수 가방 가위 가족 간식 감사 감자 거울 거미 건물 겨울 경찰 계단 고기 고래 고민 공부 공원 과자 광고 교실 구름 국수 군인 그림 기차 기름 김밥 나무 나비 날개 남자 낙타 냄비 노래 노을 농구 눈물 다리 단추 달력 담요 당근 대문 도시 도로 돈가스 동생 두부 등산 라면 라디오 로봇 리본 마늘 마음 만두 머리 메뉴 모자 모기 목욕 무지개 문어 물감 미소 미술 바다 바람 바지 박수 반지 발목 밤하늘 배추 버스 번개 벌레 베개 별명 병원 보물 복숭아 볼펜 부자 부엌 북극 비누 비밀 사과 사랑 사진 산책 상자 새우 생일 서울 선물 설탕 세수 소금 소풍 손님 수박 수영 숙제 시계 시장 식당 신발 실수 아침 안경 앵무새 야구 약속 양말 어깨 얼굴 여름 연필 영화 오리 온도 옥수수 우산 우유 운동 웃음 원숭이 음식 의자 이불 인형 일기 자두 자동차 장갑 저녁 전화 점심 접시 정원 제비 조개 주소 지갑 지도 지하철 직업 질문 참새 창문 책상 천사 청소 초대 축구 치마 치약 친구 침대 카드 커피 컴퓨터 코끼리 태양 택시 토끼 통장 트럭 파도 팔찌 편지 포도 풍선 피자 피부 하늘 학교 한복 해변 행복 호수 혼자 화분 화장 환자 휴지 희망'.split(' ').filter(w=>w.length===2);
const CHO3='가로등 강아지 거북이 고구마 고등어 고양이 공룡알 기러기 나들이 나침반 냉장고 놀이터 다람쥐 도서관 독수리 돌고래 동물원 두더지 라디오 마법사 무지개 미용실 바구니 박물관 복숭아 비행기 사다리 사투리 선생님 세탁기 소나기 손가락 수영장 신호등 아버지 어머니 옥수수 우체국 운동화 원숭이 유치원 자동차 자전거 저금통 주전자 지우개 지하철 청바지 초콜릿 카메라 컴퓨터 코끼리 탕수육 텔레비전 파인애플 편의점 할머니 해바라기 호랑이 화장실 휴대폰'.split(' ').filter(w=>w.length===3);
const chosung=w=>[...w].map(c=>{const n=c.charCodeAt(0)-44032;return n>=0&&n<11172?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n/588)]:'?'}).join('');
// 규칙. 방장 폰에서만 돈다. S가 모두에게 보이는 상태이고 H는 방장만 아는 값이다.
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],rnd=(a,b)=>a+Math.random()*(b-a);
const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const kind=c=>Math.floor((c.charCodeAt(0)-65)/5),num=c=>(c.charCodeAt(0)-65)%5+1;
let S=null,H={};
const RULE={flc:{min:2,max:8},sky:{min:2,max:8},five:{min:2,max:10},blitz:{min:3,max:6},cho:{min:2,max:10}};
function phase(p,ms){S.G.p=p;S.q++;S.d=Math.round(ms);H.dl=Date.now()+ms;H.bots=[];dirty()}
function later(ms,f){const q=S.q;H.bots.push({at:Date.now()+ms,f:()=>S.q===q&&f()})}
function finish(rank){S.ph='end';S.rank=rank;S.q++;H.dl=0;H.bots=[];dirty()}
const byScore=()=>S.G.sc.map((s,i)=>[i,s]).sort((a,b)=>b[1]-a[1]);
const isBot=i=>S.P[i]&&S.P[i].b,on=i=>!S.P[i].x;
function nextOn(t){for(let k=1;k<=S.P.length;k++){const i=(t+k)%S.P.length;if(on(i))return i}return t}
const G={};

/* ---------- FLC ---------- */
const STD=[5,3,3,2,1];
function tops(){return S.G.o.map(o=>o.slice(-1))}
function sums(){const t=[0,0,0,0];for(const c of tops())if(c)t[kind(c)]+=num(c);return t}
const LIM=150; // 크레이지는 카드가 계속 돌아서 끝이 없으므로 150번 뒤집으면 장수로 승부
const goal=()=>S.G.m==='x'?10:5;
G.flc={
 start(){const n=S.P.length;let d='';for(let k=0;k<4;k++)STD.forEach((c,v)=>d+=String.fromCharCode(65+k*5+v).repeat(c));d=shuf(d);
  const k=Array(n).fill('');d.forEach((c,i)=>k[i%n]+=c);S.G={m:S.o.flc,k,o:Array(n).fill(''),out:Array(n).fill(0),t:R(n),f:0,r:null};H.prev=false;H.fa=0;this.turn()},
 alive(){return S.G.out.map((o,i)=>o?-1:i).filter(i=>i>=0)},
 turn(){const g=S.G,a=this.alive();if(a.length<2)return this.over();if(g.out[g.t])g.t=this.nx(g.t);g.r=null;
  // 크레이지는 합 10이 드물어서, 더미가 떨어지면 맨 위 한 장만 두고 펼친 카드를 다시 섞어 쓴다
  if(g.m==='x'&&!g.k[g.t]&&g.o[g.t].length>1){const o=g.o[g.t];g.k[g.t]=shuf(o.slice(0,-1)).join('');g.o[g.t]=o.slice(-1)}
  const e=!g.k[g.t];phase('turn',e?2200:9000);this.botRing();if(!e&&isBot(g.t))later(rnd(900,1500),()=>this.act(g.t,'flip'))},
 botRing(){if(!sums().includes(goal()))return;for(const i of this.alive())if(isBot(i)){const t=rnd(1000,2300);later(t,()=>this.act(i,'ring',{f:S.G.f,t}))}},
 nx(t){const n=S.P.length;for(let k=1;k<=n;k++){const i=(t+k)%n;if(!S.G.out[i])return i}return t},
 act(p,a,x={}){const g=S.G,now=Date.now();if(g.out[p])return;
  if(a==='flip'&&g.p==='turn'&&p===g.t&&g.k[p]&&now-H.fa>450){if(g.m==='x'&&g.f>=LIM)return this.over();H.prev=sums().includes(goal());g.o[p]+=g.k[p].slice(-1);g.k[p]=g.k[p].slice(0,-1);g.f++;H.fa=now;g.t=this.nx(p);this.turn()}
  if(a==='ring'){const t=Math.max(80,+x.t||9999);
   if(g.p==='turn'){const late=x.f===g.f-1&&now-H.fa<600;if(x.f!==g.f&&!late)return;if(!g.o.some(Boolean))return;H.ok=sums().includes(goal())||(late&&H.prev);H.rg=[[p,t]];g.r={w:p};phase('ring',350)}
   else if(g.p==='ring'&&!H.rg.some(r=>r[0]===p))H.rg.push([p,t])}},
 time(){const g=S.G;
  if(g.p==='turn'){if(g.k[g.t])this.act(g.t,'flip');else{g.out[g.t]=1;g.t=this.nx(g.t);this.turn()}}
  else if(g.p==='ring'){
   if(H.ok){const w=H.rg.sort((a,b)=>a[1]-b[1])[0][0],pot=g.o.join('');g.k[w]=shuf(pot).join('')+g.k[w];g.o=g.o.map(()=>'');g.t=w;g.r={w,ok:1,n:pot.length};g.f++;phase('res',1900)}
   else{const w=H.rg[0][0];let n=0,short=0;for(let i=1;i<S.P.length;i++){const j=(w+i)%S.P.length;if(g.out[j])continue;if(!g.k[w]){short=1;break}g.k[j]=g.k[w].slice(-1)+g.k[j];g.k[w]=g.k[w].slice(0,-1);n++}
    if(short)g.out[w]=1;g.r={w,ok:0,n,out:short};phase('res',1900)}}
  else if(g.p==='res')this.turn()},
 gone(i){const g=S.G;if(g.out[i])return;g.out[i]=1;const a=this.alive();[...g.k[i]].forEach((c,j)=>{if(a.length)g.k[a[j%a.length]]=c+g.k[a[j%a.length]]});g.k[i]='';if(g.p==='turn')this.turn()},
 over(){const g=S.G;finish(g.k.map((k,i)=>[i,k.length+(g.out[i]?0:g.o[i].length)]).sort((a,b)=>g.out[a[0]]-g.out[b[0]]||b[1]-a[1]))}};

/* ---------- 하늘의 활잡이 ---------- */
// d: 지금 겨루는 두 사람의 번호. sc, am, df, r.w는 d의 자리(0, 1) 기준이다.
// rs: 토너먼트 라운드 목록. 경기 하나는 [a, b, 이긴 사람]이고, b가 -1이면 부전승이다.
const RN=n=>n<=2?'결승':n<=4?'준결승':'8강';
G.sky={
 start(){const n=S.P.length;S.G={m:S.o.sky,tn:n>2?1:0,rs:[],mi:-1,d:[0,1],sc:[0,0],w:'',real:0,r:null,am:[0,0],df:[0,0],nd:S.D?0:1};H.pk=[];this.draw(n>2?shuf(S.P.map((_,i)=>i)):[0,1]);this.match()},
 draw(L){const r=[];for(let i=0;i<L.length;i+=2)r.push(i+1<L.length?[L[i],L[i+1],-1]:[L[i],-1,L[i]]);S.G.rs.push(r);S.G.mi=-1},
 // 다음 경기로. 부전승한 사람은 다음 라운드 맨 앞에 세워서 연달아 쉬지 않게 한다
 match(){const g=S.G;for(;;){const r=g.rs[g.rs.length-1];g.mi++;
   if(g.mi>=r.length){if(r.length===1)return this.over();this.draw([...r.filter(m=>m[1]<0),...r.filter(m=>m[1]>=0)].map(m=>m[2]));continue}
   const m=r[g.mi];if(m[1]<0)continue;if(!on(m[0])||!on(m[1])){m[2]=on(m[0])?m[0]:m[1];continue}
   g.d=[m[0],m[1]];g.sc=[0,0];g.am=[0,0];g.df=[0,0];g.r=null;g.w='';g.real=0;return g.tn?phase('vs',5000):this.round()}},
 won(s){const g=S.G;g.rs[g.rs.length-1][g.mi][2]=g.d[s];if(g.tn){g.r={w:s};g.w='';phase('won',3200)}else this.over()},
 over(){const g=S.G;if(!g.tn)return finish(byScore());const R=[],last=g.rs[g.rs.length-1],fin=last.length===1&&last[0][2]>=0;
  const out=new Set();[...g.rs].reverse().forEach(r=>{const n=r.reduce((a,m)=>a+(m[1]<0?1:2),0);r.forEach(m=>{if(m[1]>=0&&m[2]>=0){const l=m[0]===m[2]?m[1]:m[0];out.add(l);R.push([l,n<=2?'준우승':RN(n)+' 탈락'])}})});
  const live=S.P.map((_,i)=>i).filter(i=>!out.has(i));finish([...live.map(i=>[i,fin?'우승':'중단']),...R])},
 round(){const g=S.G;for(const s of[0,1])if(g.sc[s]>=3)return this.won(s);g.w='';g.real=0;g.r=null;H.pk=[];H.left=g.m==='s'?3:1+R(6);H.rg=[];phase('ready',g.m==='s'?1500:2000)},
 bots(){const g=S.G;for(const i of[0,1])if(isBot(g.d[i])){const p=g.d[i];
  if(g.m==='r'){if(g.p==='word'&&g.real){const t=rnd(420,850);later(t,()=>this.act(p,'shoot',{s:'real',t}))}else if(g.p==='word'&&Math.random()<.05)later(400,()=>this.act(p,'shoot',{s:'no'}))}
  else if(!H.pk[i])H.pk[i]=g.am[i]?pick(['F','F','D','L']):g.am[1-i]?pick(['L','D','D']):'L';if(H.pk[i]==='D'&&g.df[i])H.pk[i]=g.am[i]?'F':'L'}},
 word(){const g=S.G;if(H.left>0){if(g.m==='s'){g.w=String(H.left--);g.real=0;phase('word',900)}else{H.left--;let w;do w=pick(DECOY);while(w===H.lw);H.lw=g.w=w;g.real=0;phase('word',rnd(1000,1500))}}else{g.w='발사!';g.real=1;phase('word',g.m==='s'?450:3500)}this.bots()},
 act(q,a,x={}){const g=S.G,p=g.d.indexOf(q);if(p<0)return;
  if(g.m==='s'){if(a==='pick'&&'LFD'.includes(x.c)&&['ready','word'].includes(g.p))H.pk[p]=x.c;return}
  if(a!=='shoot'||!['gap','word','hit'].includes(g.p))return;
  if(x.s==='real'&&x.t>=90){if(g.p==='hit'){if(!H.rg.some(r=>r[0]===p))H.rg.push([p,x.t])}else if(g.real){H.rg=[[p,x.t]];phase('hit',300)}}
  else if(g.p!=='hit'){g.sc[1-p]++;g.r={w:1-p,foul:1,t:0};phase('res',2400)}},
 time(){const g=S.G;
  if(g.p==='vs')this.round();
  else if(g.p==='won')this.match();
  else if(g.m==='s'&&(g.p==='ready'||(g.p==='word'&&!g.real)))this.word();
  else if(g.p==='ready'||(g.p==='word'&&!g.real)){g.w='';phase('gap',rnd(450,1300));this.bots()}
  else if(g.p==='gap')this.word();
  else if(g.p==='word'){if(g.m==='r')return this.round();
   const c=[0,1].map(i=>{let k=H.pk[i]||'L';if(k==='F'&&!g.am[i])k='L';if(k==='D'&&g.df[i])k='L';return k});let w=-1;
   [0,1].forEach(i=>{if(c[i]==='F'){g.am[i]--;if(c[1-i]==='L')w=i}if(c[i]==='L')g.am[i]=Math.min(3,g.am[i]+1);g.df[i]=c[i]==='D'?1:0});
   if(w>=0){g.sc[w]++;g.am=[0,0];g.df=[0,0]}g.r={w,c:c.join('')};phase('res',2800)}
  else if(g.p==='hit'){const[w,t]=H.rg.sort((a,b)=>a[1]-b[1])[0];g.sc[w]++;g.r={w,t:Math.round(t),t2:H.rg[1]?Math.round(H.rg[1][1]):0};phase('res',2600)}
  else if(g.p==='res')this.round()},
 gone(i){const g=S.G,s=g.d.indexOf(i);if(s<0||g.p==='won')return;g.sc[1-s]=3;this.won(1-s)}};

/* ---------- 이의! 투표 (5초준다, 블리츠, 초성게임 공통) ---------- */
function vote(by,who){const g=S.G;g.ob=by;g.v=S.P.map((p,i)=>i===who||!on(i)||(isBot(i)&&i!==by)?-1:i===by?0:null);phase('vote',5000);if(!g.v.includes(null))phase('vote',900)}
function voted(p,x){const g=S.G;if(g.v[p]!==null)return;g.v[p]=x.y?1:0;dirty();if(!g.v.includes(null))phase('vote',700)}
const passed=()=>{const v=S.G.v;return v.filter(x=>x===1).length>=v.filter(x=>x===0).length};

/* ---------- 5초준다 ---------- */
G.five={
 start(){const n=S.P.length;H.dk=shuf(FIVE.map((_,i)=>i));S.G={sc:Array(n).fill(0),t:R(n),n:0,all:n*(S.o.rd||3),c:0,k:0,r:null,ob:null,v:null};this.turn()},
 turn(){const g=S.G;if(g.n>=g.all||!S.P.some((p,i)=>on(i)))return finish(byScore());if(!on(g.t))g.t=nextOn(g.t);if(!H.dk||!H.dk.length)H.dk=shuf(FIVE.map((_,i)=>i));g.k=H.dk.pop();g.c=0;g.r=g.ob=g.v=null;g.n++;phase('ready',15000);if(isBot(g.t))later(1300,()=>this.act(g.t,'go'))},
 act(p,a,x={}){const g=S.G;
  if(a==='go'&&p===g.t&&g.p==='ready')phase('read',2000);
  if(a==='say'&&p===g.t&&g.p==='go'&&g.c<3&&(x.t||0)<=5080){g.c++;if(g.c<3)dirty();else if(g.ob!==null)vote(g.ob,g.t);else phase('ok',2600)}
  if(a==='ob'&&p!==g.t&&on(p)){if(g.p==='go'&&g.ob===null){g.ob=p;dirty()}else if(g.p==='ok')vote(p,g.t)}
  if(a==='vote'&&g.p==='vote')voted(p,x)},
 time(){const g=S.G;
  if(g.p==='ready')phase('read',2000);
  else if(g.p==='read'){phase('go',5000);H.dl+=350;if(isBot(g.t)){const w=Math.random()<.7;[.9,2.2,w?3.9:6].forEach(s=>later(s*1000,()=>this.act(g.t,'say',{t:s*1000})))}}
  else if(g.p==='go'){g.r={ok:0};phase('res',1700)}
  else if(g.p==='ok'){g.sc[g.t]++;g.r={ok:1};phase('res',1100)}
  else if(g.p==='vote'){const ok=passed();if(ok)g.sc[g.t]++;g.r={ok:ok?1:0,v:1};phase('res',1900)}
  else{g.t=nextOn(g.t);this.turn()}},
 gone(i){if(i===S.G.t&&S.G.p!=='res'){S.G.r={ok:0};phase('res',900)}else if(S.G.p==='vote')voted(i,{y:1})}};

/* ---------- 블리츠 ---------- */
// 카드 숫자: 기호*1000+주제, 짝꿍 카드는 9000+기호a*10+기호b
G.blitz={
 start(){const n=S.P.length,c=shuf(CAT.map((_,i)=>i)).slice(0,n*8);let d=shuf(c.map((k,i)=>(i%8)*1000+k));for(let i=0;i<3;i++){const[a,b]=shuf([0,1,2,3,4,5,6,7]);d.splice(3+R(d.length-3),0,9000+a*10+b)}
  S.G={dk:d,o:d.slice(0,n).map(()=>[]),sc:Array(n).fill(0),t:R(n),wl:null,du:null,w:null,r:null,ob:null,v:null};this.next()},
 match(){const g=S.G,s=g.o.map((o,i)=>o.length&&on(i)?Math.floor(o[o.length-1]/1000):-1);for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)if(s[i]>=0&&s[j]>=0&&(s[i]===s[j]||(g.wl&&g.wl.includes(s[i])&&g.wl.includes(s[j]))))return[i,j];return null},
 next(){const g=S.G,m=this.match();g.r=g.ob=g.v=g.w=null;g.du=m;
  if(m){phase('duel',15000);for(const i of m)if(isBot(i)){const t=rnd(2600,6500);later(t,()=>this.act(i,'claim',{t}))}return}
  if(!g.dk.length)return finish(byScore());if(!on(g.t))g.t=nextOn(g.t);phase('turn',10000);if(isBot(g.t))later(rnd(1000,1700),()=>this.act(g.t,'flip'))},
 act(p,a,x={}){const g=S.G;
  if(a==='flip'&&g.p==='turn'&&p===g.t&&Date.now()-(H.fa||0)>550){H.fa=Date.now();const c=g.dk.pop();if(c>=9000)g.wl=[Math.floor(c%1000/10),c%10];else{g.o[p].push(c);g.t=nextOn(p)}this.next()}
  if(a==='claim'&&g.du&&g.du.includes(p)){if(g.p==='duel'){H.rg=[[p,+x.t||0]];phase('hit',300)}else if(g.p==='hit'&&!H.rg.some(r=>r[0]===p))H.rg.push([p,+x.t||0])}
  if(a==='ob'&&g.p==='ok'&&p!==g.w&&on(p))vote(p,g.w);
  if(a==='vote'&&g.p==='vote')voted(p,x)},
 award(w,v){const g=S.G,l=g.du[0]===w?g.du[1]:g.du[0];g.o[l].pop();g.sc[w]++;g.r={w,v};phase('res',1200)},
 time(){const g=S.G;
  if(g.p==='turn')this.act(g.t,'flip');
  else if(g.p==='duel'){g.du.forEach(i=>g.o[i].pop());g.r={w:-1};phase('res',1500)}
  else if(g.p==='hit'){g.w=H.rg.sort((a,b)=>a[1]-b[1])[0][0];phase('ok',2600)}
  else if(g.p==='ok')this.award(g.w,0);
  else if(g.p==='vote')this.award(passed()?g.w:g.du[0]===g.w?g.du[1]:g.du[0],1);
  else this.next()},
 gone(i){const g=S.G;if(S.P.filter((p,j)=>on(j)).length<2)return finish(byScore());if(g.p==='turn'||(g.du&&g.du.includes(i)))this.next();else if(g.p==='vote')voted(i,{y:1})}};

/* ---------- 초성게임 ---------- */
// ch 문제 초성, lg 최근에 올린 말 [누가, 말, 맞음], us 이미 나온 말, w 지금 1등, wd 그 말
G.cho={
 start(){const n=S.P.length;S.G={sc:Array(n).fill(0),n:0,all:S.o.cr||10,ch:'',lg:[],us:[],w:null,wd:'',r:null,ob:null,v:null};H.pc=[];this.turn()},
 turn(){const g=S.G;if(g.n>=g.all)return finish(byScore());g.n++;let w,c,k=0;const L=g.n%4===0?CHO3:CHO2;do{w=pick(L);c=chosung(w)}while((g.us.includes(w)||/[ㄲㄸㅃㅆㅉ]/.test(c)||(H.pc||[]).includes(c))&&k++<200);(H.pc=H.pc||[]).push(c);H.ex=w;g.ch=c;g.lg=[];g.w=g.r=g.ob=g.v=null;g.wd='';phase('ready',2000)},
 go(ms){phase('go',ms);S.P.forEach((p,i)=>{if(!p.b||Math.random()>.8)return;const a=[...CHO2,...CHO3].filter(w=>chosung(w)===S.G.ch&&!S.G.us.includes(w));if(a.length){const t=rnd(4000,15000),w=pick(a);later(t,()=>this.act(i,'word',{w,t}))}})},
 act(p,a,x={}){const g=S.G;
  if(a==='word'&&(g.p==='go'||g.p==='hit')){const w=String(x.w||'').normalize('NFC').replace(/\s/g,'').slice(0,8);if(!w)return;
   const ok=chosung(w)===g.ch&&!g.us.includes(w);g.lg=[...g.lg,[p,w,ok?1:g.us.includes(w)?2:0]].slice(-6);
   if(!ok)return dirty();const t=+x.t||99999;if(g.p==='go'){H.rg=[[p,t,w]];phase('hit',350)}else{if(!H.rg.some(r=>r[0]===p))H.rg.push([p,t,w]);dirty()}}
  if(a==='ob'&&g.p==='ok'&&p!==g.w&&on(p))vote(p,g.w);
  if(a==='vote'&&g.p==='vote')voted(p,x)},
 award(v){const g=S.G;g.us.push(g.wd);g.sc[g.w]++;g.r={ok:1,v};phase('res',1600)},
 time(){const g=S.G;
  if(g.p==='ready')this.go(30000);
  else if(g.p==='go'){g.r={ok:0,ex:H.ex||''};phase('res',2600)}
  else if(g.p==='hit'){const r=H.rg.sort((a,b)=>a[1]-b[1])[0];g.w=r[0];g.wd=String(r[2]||'');g.tm=Math.round(r[1]);phase('ok',2800)}
  else if(g.p==='ok')this.award(0);
  else if(g.p==='vote'){if(passed())return this.award(1);g.us.push(g.wd);g.lg=[...g.lg,[g.w,g.wd,3]].slice(-6);g.w=g.ob=g.v=null;g.wd='';this.go(20000)}
  else this.turn()},
 gone(i){if(S.P.filter((p,j)=>on(j)).length<2)return finish(byScore());if(S.G.p==='vote')voted(i,{y:1})}};

function hostTick(){if(!S||S.ph!=='play')return;const now=Date.now();for(const b of[...H.bots])if(now>=b.at&&H.bots.includes(b)){H.bots.splice(H.bots.indexOf(b),1);b.f();if(S.ph!=='play')return}if(H.dl&&now>=H.dl)G[S.g].time()}
// 접속. 나중에 다른 서버로 옮길 때는 이 파일의 room 부분만 바꾸면 된다.
let root=null,room=null,netState='wait',me={u:'',n:''},host=false,hAt=0,acts=[],aK=0,seen={},lost={},noHost=0,dsp=false,code='',qAt=0,lastQ=-1,solo=false;
const mem={get(s,k){try{return self[s].getItem('party.'+k)}catch(e){return null}},set(s,k,v){try{v===null?self[s].removeItem('party.'+k):self[s].setItem('party.'+k,v)}catch(e){}}};
me.u=mem.get('sessionStorage','u')||Math.random().toString(36).slice(2,9);mem.set('sessionStorage','u',me.u);me.n=mem.get('localStorage','n')||'';
const cp=x=>JSON.parse(JSON.stringify(x));let dq=false;
function dirty(){if(dq)return;dq=true;queueMicrotask(()=>{dq=false;if(!S)return;S.v++;mark();if(room&&host)room.presence({S:cp(S)}).catch(()=>{});announce();render()})}
function mark(){if(S.q!==lastQ){lastQ=S.q;qAt=performance.now();self.fx&&fx()}}
const el=()=>performance.now()-qAt;
const fresh=()=>({v:0,q:0,d:0,ph:'lobby',g:'flc',o:{flc:'n',sky:'r',rd:3,cr:10},P:[],D:null,G:null});
let annK='';function announce(){if(!root||solo)return;const r=host&&room?{c:code,n:me.n,k:S.P.length,s:S.ph}:null,k=JSON.stringify(r);if(k!==annK){annK=k;root.presence({rm:r}).catch(()=>{})}}
const ppl=()=>room?room.peers().filter(p=>p.kind==='viewer'&&p.presence&&typeof p.presence.u==='string'):[];
function onPeers(){if(!room)return;const L=ppl(),hs=L.filter(p=>p.presence.h>0).sort((a,b)=>a.presence.h-b.presence.h)[0];
 if(host){if(hs&&!hs.sameTab&&hs.presence.h<hAt){host=false;room.presence({h:null,S:null});S=null;return onPeers()}
  for(const p of L){const a=Array.isArray(p.presence.a)?p.presence.a:[];if(p.sameTab)continue;const s=seen[p.peer]||0;for(const[k,t,x]of a)if(k>s){seen[p.peer]=k;handle(p.presence.u,t,x||{})}}
  roster(L)}
 else if(hs){noHost=0;const s=hs.presence.S;if(s&&s.P&&(!S||s.v!==S.v||S._h!==hs.peer)){S=cp(s);S._h=hs.peer;mark()}render()}
 else render()}
function roster(L){let ch=false;const now=Date.now(),by=new Map(L.map(p=>[p.presence.u,p])),d=L.find(p=>p.presence.d);
 const D=d?d.presence.u:null;if(D!==S.D){S.D=D;ch=true;if(S.G&&S.g==='sky')S.G.nd=D?0:1}
 if(S.ph==='lobby'){const o=S.P.map(p=>p.i+p.n).join();S.P=S.P.filter(p=>p.b||(by.has(p.i)&&p.i!==D));for(const p of L){const q=p.presence;if(q.u===D)continue;const e=S.P.find(x=>x.i===q.u),n=String(q.n||'손님').slice(0,8);if(e)e.n=n;else if(S.P.length<10)S.P.push({i:q.u,n,c:S.P.length,b:0,x:0})}S.P.forEach((p,i)=>p.c=i);if(o!==S.P.map(p=>p.i+p.n).join())ch=true}
 else S.P.forEach((p,i)=>{if(p.b)return;if(by.has(p.i)){delete lost[p.i];if(p.x&&S.ph==='play'&&['five','blitz','cho'].includes(S.g)){p.x=0;ch=true}}else if(!p.x){lost[p.i]=lost[p.i]||now;if(now-lost[p.i]>9000){p.x=1;ch=true;if(S.ph==='play')G[S.g].gone(i)}}});
 if(ch)dirty()}
function handle(u,t,x){const i=S.P.findIndex(p=>p.i===u);if(S.ph==='play'&&i>=0&&!S.P[i].x&&typeof t==='string'&&x&&typeof x==='object')try{G[S.g].act(i,t,x)}catch(e){console.error(e)}}
function send(t,x={}){if(host)return handle(me.u,t,x);if(!room)return;acts=[...acts,[++aK,t,x]].slice(-6);room.presence({a:acts}).catch(()=>{})}
function takeHost(){host=true;hAt=Date.now();seen={};for(const p of ppl())seen[p.peer]=Math.max(0,...(p.presence.a||[]).map(a=>a[0]));S=S?cp(S):fresh();delete S._h;H={dl:Date.now()+1500,bots:[],pk:[],rg:[[0,999]],dk:null};room&&room.presence({h:hAt}).catch(()=>{});roster(ppl());dirty()}
async function enter(c,make){if(!root){toast('아직 연결 중이에요. 잠깐만요.');return}
 try{const r=await root.join('party-'+c);room=r;code=c;solo=false;S=null;host=false;acts=[];aK=0;noHost=0;lastQ=-1;await r.presence({u:me.u,n:me.n,d:dsp?1:null});mem.set('sessionStorage','c',c);
  r.onPeers(onPeers,()=>{toast('방 연결이 끊겼어요.');leave()});if(make)takeHost();render()}
 catch(e){toast('방에 들어가지 못했어요. 다시 눌러 주세요.')}}
function practice(){solo=true;host=true;room=null;S=fresh();H={bots:[]};S.P=[{i:me.u,n:me.n||'나',c:0,b:0,x:0}];addBot();addBot();render()}
function addBot(){if(S.P.length>=8)return;const used=S.P.map(p=>p.n);S.P.push({i:'b'+Math.random(),n:['하늘봇','구름봇','바람봇','별봇','달봇','해봇','비봇','눈봇'].find(n=>!used.includes(n)),c:S.P.length,b:1,x:0});dirty()}
function leave(){if(room){room.leave().catch(()=>{})}room=null;host=false;solo=false;S=null;dsp=false;document.body.classList.remove('dsp');mem.set('sessionStorage','c',null);if(root){annK='';root.presence({rm:null}).catch(()=>{})}render()}
setInterval(()=>{if(host)hostTick();},50);
setInterval(()=>{if(!room)return;if(host){roster(ppl());return}
 const L=ppl();if(L.some(p=>p.presence.h>0)){noHost=0;return}if(!room.connected())return;if(++noHost<5)return;
 const c=L.filter(p=>!p.presence.d).sort((a,b)=>a.peer<b.peer?-1:1)[0]||L[0];if(c&&c.sameTab)takeHost()},900);
async function boot(){try{root=self.claude&&claude.use?await claude.use('room'):null}catch(e){root=null}
 netState=root?'on':'off';if(root){root.onPeers(()=>{if(!S&&!room)render()},()=>{netState='off';root=null;render()});const c=mem.get('sessionStorage','c');if(c&&me.n)await enter(c,false)}render()}
