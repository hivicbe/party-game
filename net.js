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
 const full=()=>{clearTimeout(tm);tm=null;tx('p',{i:peer,r:rev,p:mine})},soon=(ms=big()&&mine.h?150:15)=>{if(!tm)tm=setTimeout(full,ms)};
 const big=()=>PS.size>8,meta=()=>({i:peer,r:rev,u:mine.u,n:mine.n,d:mine.d,o:mine.h?1:0}),ask=to=>{const n=Date.now();if(n-asked>700){asked=n;tx('q',{i:peer,to})}};
 ch.on('broadcast',{event:'p'},({payload:d})=>{if(!d||typeof d.i!=='string'||!d.p||typeof d.p!=='object')return;const o=PS.get(d.i);if(o&&o.p&&d.r<o.r){o.t=Date.now();return}PS.set(d.i,{p:d.p,r:d.r,t:Date.now()});fire()})
 // 손님끼리는 이름 정도만 알면 되고, 전체 상태는 방장과만 맞춘다
 .on('broadcast',{event:'h'},({payload:d})=>{if(!d||typeof d.i!=='string')return;const o=PS.get(d.i);if(o)o.t=Date.now();if(mine.h||d.o){if(!o||o.r!==d.r)ask(d.i)}else if(!o){PS.set(d.i,{p:{u:d.u,n:d.n,d:d.d},r:-1,t:Date.now()});fire()}else if(o.p.h){PS.set(d.i,{p:{u:d.u,n:d.n,d:d.d},r:-1,t:Date.now()});fire()}})
 .on('broadcast',{event:'q'},({payload:d})=>{if(d&&d.to&&d.to!==peer)return;if(d&&d.to||mine.h||![...PS.values()].some(v=>v.p.h))soon(Math.random()*(mine.h?20:big()?900:120))})
 .on('broadcast',{event:'b'},({payload:d})=>{if(d&&PS.delete(d.i))fire()});
 let tk=0;const hb=setInterval(()=>{if(!big()||tk++%2)tx('h',meta());const n=Date.now();let c=false;if(up)for(const[k,v]of PS)if(n-v.t>(big()?25000:13000)){PS.delete(k);c=true}if(c)fire()},4000);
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
// 라이어 게임. "주제:단어들"
const LIAR=`과일:사과,배,수박,참외,딸기,포도,복숭아,귤,바나나,망고,키위,체리
동물:사자,호랑이,코끼리,기린,토끼,여우,곰,원숭이,펭귄,캥거루,하마,판다
음식:김치찌개,된장찌개,비빔밥,불고기,삼겹살,냉면,칼국수,떡볶이,순대,김밥,갈비탕,잡채
간식:붕어빵,호떡,와플,도넛,마카롱,아이스크림,팝콘,젤리,초콜릿,쿠키,케이크,츄러스
직업:의사,간호사,경찰,소방관,선생님,요리사,가수,배우,기자,변호사,농부,조종사
장소:학교,병원,도서관,영화관,놀이공원,수영장,편의점,공항,찜질방,노래방,백화점,시장
탈것:버스,지하철,택시,비행기,배,자전거,오토바이,기차,헬리콥터,킥보드,트럭,열기구
운동:축구,야구,농구,배구,탁구,배드민턴,수영,볼링,골프,태권도,스키,테니스
집 안 물건:냉장고,세탁기,텔레비전,선풍기,에어컨,청소기,전자레인지,침대,소파,거울,시계,이불
학용품과 도구:연필,지우개,가위,풀,자,볼펜,공책,색연필,스테이플러,테이프,계산기,필통
입는 것:청바지,치마,코트,패딩,후드티,양말,장갑,목도리,모자,운동화,슬리퍼,넥타이
나라:한국,일본,중국,미국,프랑스,이탈리아,스페인,영국,독일,브라질,이집트,호주
악기:피아노,기타,바이올린,드럼,플루트,트럼펫,하프,첼로,장구,가야금,리코더,하모니카
날과 때:설날,추석,크리스마스,생일,어린이날,결혼식,졸업식,소풍,여름휴가,첫눈,핼러윈,밸런타인데이
바다 생물:상어,고래,문어,오징어,게,새우,거북이,해파리,불가사리,돌고래,조개,가오리
마실 것:물,우유,콜라,사이다,커피,녹차,주스,코코아,식혜,맥주,소주,막걸리`.split('\n').map(l=>{const[n,w]=l.split(':');return{n,w:w.split(',')}});
// 규칙. 방장 폰에서만 돈다. S가 모두에게 보이는 상태이고 H는 방장만 아는 값이다.
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],rnd=(a,b)=>a+Math.random()*(b-a);
const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const kind=c=>Math.floor((c.charCodeAt(0)-65)/5),num=c=>(c.charCodeAt(0)-65)%5+1;
let S=null,H={};
const RULE={flc:{min:2,max:8},sky:{min:2,max:8},five:{min:2,max:10},blitz:{min:3,max:6},cho:{min:2,max:10},liar:{min:3,max:10},mafia:{min:5,max:15},luck:{min:2,max:15}};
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

/* ---------- 스파이를 찾아라 ---------- */
// m: k 스파이가 자기가 스파이인 걸 앎, b 스파이도 모르고 다른 단어를 받음. c 주제, w 시민 단어, lw 스파이 단어, li 스파이
const all1=(f)=>S.P.every((p,i)=>!on(i)||f(i)),half=n=>Math.floor(n/2)+1,live=()=>S.P.map((_,i)=>i).filter(on);
const top1=(v,ok)=>{const c={};v.forEach(x=>{if(x!==null&&x>=0&&ok(x))c[x]=(c[x]||0)+1});const m=Math.max(0,...Object.values(c));return{m,L:Object.keys(c).filter(k=>c[k]===m).map(Number)}};
G.liar={
 start(){const n=S.P.length;S.G={m:S.o.liar||'k',sc:Array(n).fill(0),n:0,all:S.o.lr||3,ut:[]};this.deal()},
 deal(){const g=S.G,L=live();if(g.n>=g.all||L.length<3)return finish(byScore());g.n++;let c;do c=R(LIAR.length);while(g.ut.includes(c));g.ut=[...g.ut,c].slice(-10);
  const w=shuf(LIAR[c].w.map((_,i)=>i));Object.assign(g,{c,w:w[0],lw:w[1],op:shuf([w[0],...w.slice(2,7)]),li:pick(L),od:shuf(L),k:0,rd:S.P.map(()=>0),v:null,cd:null,sk:[],r:null});
  phase('card',30000);S.P.forEach((p,i)=>p.b&&later(rnd(800,2500),()=>this.act(i,'rdy')))},
 talk(){const g=S.G;while(g.k<g.od.length&&!on(g.od[g.k]))g.k++;if(g.k>=g.od.length){g.sk=[];phase('free',90000);S.P.forEach((p,i)=>p.b&&later(rnd(3000,6000),()=>this.act(i,'skip')));return}
  phase('talk',30000);const i=g.od[g.k];if(isBot(i))later(1800,()=>this.act(i,'next'))},
 vote(cd){const g=S.G;g.cd=cd;g.v=S.P.map(()=>null);phase('vote',25000);S.P.forEach((p,i)=>p.b&&later(rnd(1500,5000),()=>this.act(i,'tg',{i:pick(live().filter(j=>j!==i&&(!cd||cd.includes(j))))})))},
 act(p,a,x={}){const g=S.G;if(!on(p))return;
  if(a==='rdy'&&g.p==='card'){g.rd[p]=1;dirty();if(all1(i=>g.rd[i]))this.talk()}
  if(a==='next'&&g.p==='talk'&&p===g.od[g.k]){g.k++;this.talk()}
  if(a==='skip'&&g.p==='free'&&!g.sk.includes(p)){g.sk.push(p);dirty();if(g.sk.length>=half(live().length))this.vote(null)}
  if(a==='tg'&&g.p==='vote'&&x.i!==p&&S.P[x.i]&&on(x.i)&&(!g.cd||g.cd.includes(x.i))){g.v[p]=x.i;dirty();if(all1(i=>g.v[i]!==null||(g.cd&&g.cd.length===1&&g.cd[0]===i)))H.dl=Math.min(H.dl,Date.now()+1500)}
  if(a==='gs'&&g.p==='guess'&&p===g.li&&g.op.includes(x.i))this.end(x.i===g.w?'l':'c',x.i===g.w?'hit':'miss',x.i)},
 end(win,why,gs=-1){const g=S.G;S.P.forEach((p,i)=>{if(win==='l'?i===g.li:i!==g.li&&on(i))g.sc[i]+=win==='l'?2:1});g.r={win,why,gs};phase('res',10000)},
 time(){const g=S.G;
  if(g.p==='card')this.talk();
  else if(g.p==='talk'){g.k++;this.talk()}
  else if(g.p==='free')this.vote(null);
  else if(g.p==='vote')phase('tally',6500);
  else if(g.p==='tally'){const{L}=top1(g.v,on);if(L.length>1&&!g.cd)return this.vote(L);if(L.length!==1)return this.end('l','tie');if(L[0]!==g.li){g.x=L[0];return this.end('l','wrong')}
   phase('guess',25000);if(isBot(g.li))later(3500,()=>this.act(g.li,'gs',{i:pick(g.op)}))}
  else if(g.p==='guess')this.end('c','miss');
  else this.deal()},
 gone(i){const g=S.G;if(live().length<3)return finish(byScore());if(i===g.li&&g.p!=='res'){g.n--;this.deal()}else if(g.p==='talk'&&g.od[g.k]===i)this.talk()}};

/* ---------- 마피아 ---------- */
// ro: 직업(M 스파이, D 구원자, P 천사장, C 성도), al: 살아 있음, a: 밤에 고른 사람, pk: 천사장이 알아낸 것 [누구, 스파이인지]
const MAF=n=>n<7?1:n<11?2:3;
G.mafia={
 start(){const n=S.P.length,m=MAF(n);S.G={ro:shuf('M'.repeat(m)+'DP'+'C'.repeat(n-m-2)).join(''),al:Array(n).fill(1),dn:0,a:[],v:null,pk:[],ls:-1,rd:Array(n).fill(0),sk:[],x:-1,r:null};
  phase('card',30000);S.P.forEach((p,i)=>p.b&&later(rnd(800,2500),()=>this.act(i,'rdy')))},
 lv(){return S.G.al.map((a,i)=>a?i:-1).filter(i=>i>=0)},
 act_(f){return this.lv().every(i=>!on(i)||f(i))},
 check(){const g=S.G,L=this.lv(),m=L.filter(i=>g.ro[i]==='M').length;if(!m)this.end('c');else if(m>=L.length-m)this.end('m');else return false;return true},
 end(w){const g=S.G,N={M:'스파이',D:'구원자',P:'천사장',C:'성도'};S.wt=w==='c'?'성도 승리!':w==='m'?'스파이 승리!':'여기까지!';const s=i=>(g.ro[i]==='M')===(w==='m')?0:1;finish(S.P.map((_,i)=>[i,N[g.ro[i]]+(g.al[i]?'':' · 탈락')]).sort((a,b)=>s(a[0])-s(b[0])))},
 over(){this.end('')},
 // 밤: dusk(해 질 녘) → nM 스파이 → nD 구원자 → nP 천사장 → dawn. 역할이 죽었어도 차례는 그대로 지나가서 티가 나지 않는다
 night(){const g=S.G;g.dn++;g.a=S.P.map(()=>null);g.r=null;g.v=null;g.x=-1;g.cd=null;g.kt=-1;phase('dusk',5000)},
 who(k){return this.lv().filter(i=>S.G.ro[i]===k&&on(i))},
 step(k,ms){const g=S.G,A=this.who(k),n=Date.now();ms=ms||(S.o.nt||20)*1000;phase('n'+k,ms);H.t0=n;if(!A.length)H.dl=n+rnd(7000,Math.min(ms,13000));for(const i of A)if(isBot(i))later(rnd(2500,6000),()=>this.bot(i))},
 bot(i){const g=S.G,L=this.lv(),o=L.filter(j=>j!==i),r=g.ro[i];let t;
  if(r==='M')t=this.who('M').map(j=>g.a[j]).find(z=>z!==null)??pick(g.cd||o.filter(j=>g.ro[j]!=='M'));
  else if(r==='P')t=pick(o.filter(j=>!g.pk.some(k=>k[0]===j)))??pick(o);else t=pick(L.filter(j=>j!==g.ls));
  this.act(i,'tg',{i:t})},
 vote(){const g=S.G;g.v=S.P.map(()=>null);phase('vote',25000);const L=this.lv();for(const i of L)if(isBot(i))later(rnd(2000,6000),()=>{const o=L.filter(j=>j!==i&&(g.ro[i]!=='M'||g.ro[j]!=='M')),k=g.ro[i]==='P'&&g.pk.find(z=>z[1]&&g.al[z[0]]);this.act(i,'tg',{i:k?k[0]:pick(o)})})},
 act(p,a,x={}){const g=S.G,t=x.i;if(!on(p)||!g.al[p])return;
  if(a==='rdy'&&g.p==='card'){g.rd[p]=1;dirty();if(all1(i=>g.rd[i]))this.night()}
  if(a==='tg'&&g.p==='n'+g.ro[p]&&g.al[t]){const r=g.ro[p];if((t===p&&r!=='D')||(r==='M'&&(g.ro[t]==='M'||(g.cd&&!g.cd.includes(t))))||(r==='D'&&t===g.ls)||(r==='P'&&g.a[p]!==null))return;g.a[p]=t;if(r==='P'&&!g.pk.some(k=>k[0]===t))g.pk.push([t,g.ro[t]==='M'?1:0]);dirty();
   // 사람 스파이가 고르면 봇 스파이는 따라온다
   if(r==='M'&&!isBot(p))for(const j of this.who('M'))if(isBot(j)&&g.a[j]!==t)later(1200,()=>{if(g.a[p]===t){g.a[j]=t;dirty();this.hurry()}});
   this.hurry()}
  if(a==='skip'&&g.p==='day'&&!g.sk.includes(p)){g.sk.push(p);dirty();if(g.sk.length>=half(this.lv().length))this.vote()}
  if(a==='tg'&&g.p==='vote'&&(t===-2||(g.al[t]&&t!==p))){g.v[p]=t;dirty();if(this.act_(i=>g.v[i]!==null))H.dl=Math.min(H.dl,Date.now()+1500)}
  if(a==='yn'&&g.p==='yn'&&p!==g.x){g.v[p]=x.y?1:0;dirty();if(this.act_(i=>i===g.x||g.v[i]!==null))H.dl=Math.min(H.dl,Date.now()+1500)}},
 // 모두 고르면(스파이는 의견까지 같으면) 남은 시간을 줄인다
 hurry(){const g=S.G,A=this.who(g.p[1]);if(!A.length||A.some(i=>g.a[i]===null)||(g.p==='nM'&&new Set(A.map(i=>g.a[i])).size>1))return;H.dl=Math.min(H.dl,Math.max(Date.now()+2500,(H.t0||0)+7000))},
 time(){const g=S.G,L=this.lv();
  if(g.p==='card')this.night();
  else if(g.p==='dusk')this.step('M');
  else if(g.p==='nM'){const T=top1(g.a.map((t,i)=>g.al[i]&&g.ro[i]==='M'?t:null),i=>g.al[i]).L;
   if(T.length>1&&!g.cd){g.cd=T;g.a=g.a.map(()=>null);return this.step('M',12000)}g.kt=T.length?pick(T):-1;this.step('D')}
  else if(g.p==='nD')this.step('P');
  else if(g.p==='nP'){const k=g.kt,d=L.find(i=>g.ro[i]==='D'),sv=d===undefined?null:g.a[d];g.ls=sv??-1;
   if(k<0)g.r={d:-1};else if(k===sv)g.r={d:-1,s:1};else{g.al[k]=0;g.r={d:k}}phase('dawn',8000)}
  else if(g.p==='dawn'){if(this.check())return;g.sk=[];phase('day',(S.o.mt||120)*1000);this.lv().forEach(i=>isBot(i)&&later(rnd(5000,9000),()=>this.act(i,'skip')))}
  else if(g.p==='day')this.vote();
  else if(g.p==='vote'){const{m,L:T}=top1(g.v,i=>g.al[i]),ab=g.v.filter(z=>z===-2).length;if(T.length!==1||m<=ab){g.r={x:-1};return phase('exec',4500)}g.x=T[0];phase('def',15000);if(isBot(g.x))H.dl=Date.now()+3000}
  else if(g.p==='def'){g.v=S.P.map(()=>null);phase('yn',15000);for(const i of L)if(isBot(i)&&i!==g.x)later(rnd(1000,4000),()=>this.act(i,'yn',{y:g.ro[i]==='M'&&g.ro[g.x]==='M'?0:Math.random()<.65}))}
  else if(g.p==='yn'){const y=g.v.filter(z=>z===1).length,n=g.v.filter(z=>z===0).length;if(y>n){g.al[g.x]=0;g.r={x:g.x,m:g.ro[g.x]==='M'?1:0,y,n}}else g.r={x:-1,y,n,f:g.x};phase('exec',6000)}
  else if(g.p==='exec'){if(!this.check())this.night()}},
 gone(i){const g=S.G;if(!g.al[i])return;g.al[i]=0;if(this.check())return;if(g.x===i&&(g.p==='def'||g.p==='yn')){g.r={x:-1};phase('exec',3000)}else dirty()}};

/* ---------- 복불복 카드 ---------- */
// cs: 카드 속(W 당첨, L 꽝), ow: 카드마다 고른 사람
G.luck={
 start(){const n=S.P.length,k=Math.min(S.o.ln||1,n-1),w=(S.o.lk||'w')==='w'?k:n-k;S.G={m:S.o.lk||'w',k,cs:shuf('W'.repeat(w)+'L'.repeat(n-w)).join(''),ow:Array(n).fill(null)};phase('pick',30000);S.P.forEach((p,i)=>p.b&&later(rnd(1200,5000),()=>this.act(i,'tg',{i:pick(this.free())})))},
 free(){return S.G.ow.map((o,i)=>o===null?i:-1).filter(i=>i>=0)},
 act(p,a,x={}){const g=S.G;if(a!=='tg'||g.p!=='pick'||g.ow[x.i]!==null)return;const b=g.ow.indexOf(p);if(b>=0)g.ow[b]=null;g.ow[x.i]=p;dirty();if(!this.free().length)H.dl=Math.min(H.dl,Date.now()+1200)},
 time(){const g=S.G;if(g.p==='pick'){S.P.forEach((_,i)=>{if(!g.ow.includes(i))g.ow[pick(this.free())]=i});phase('drum',2600)}else if(g.p==='drum')phase('open',5000);else this.over()},
 over(){const g=S.G;if(g.p==='pick')return finish(S.P.map((_,i)=>[i,'중단']));const f=c=>g.ow.filter((_,i)=>g.cs[i]===c),W=f('W'),L=f('L'),s=g.m==='w'?W:L,t=g.m==='w'?'당첨':'꽝';S.wt=s.length>2?`${s.length}명 ${t}!`:s.map(i=>S.P[i].n).join(', ')+` ${t}!`;finish([...s,...(g.m==='w'?L:W)].map(i=>[i,W.includes(i)?'당첨':'꽝']))},
 gone(){}};

function hostTick(){if(!S||S.ph!=='play')return;const now=Date.now();for(const b of[...H.bots])if(now>=b.at&&H.bots.includes(b)){H.bots.splice(H.bots.indexOf(b),1);b.f();if(S.ph!=='play')return}if(H.dl&&now>=H.dl)G[S.g].time()}
// 접속. 나중에 다른 서버로 옮길 때는 이 파일의 room 부분만 바꾸면 된다.
let root=null,room=null,netState='wait',me={u:'',n:''},host=false,hAt=0,acts=[],aK=0,seen={},lost={},noHost=0,dsp=false,code='',qAt=0,lastQ=-1,solo=false;
const mem={get(s,k){try{return self[s].getItem('party.'+k)}catch(e){return null}},set(s,k,v){try{v===null?self[s].removeItem('party.'+k):self[s].setItem('party.'+k,v)}catch(e){}}};
me.u=mem.get('sessionStorage','u')||Math.random().toString(36).slice(2,9);mem.set('sessionStorage','u',me.u);me.n=mem.get('localStorage','n')||'';
const cp=x=>JSON.parse(JSON.stringify(x));let dq=false;
function dirty(){if(dq)return;dq=true;queueMicrotask(()=>{dq=false;if(!S)return;S.v++;mark();if(room&&host)room.presence({S:cp(S)}).catch(()=>{});announce();render()})}
function mark(){if(S.q!==lastQ){lastQ=S.q;qAt=performance.now();self.fx&&fx()}}
const el=()=>performance.now()-qAt;
const fresh=()=>({v:0,q:0,d:0,ph:'lobby',g:'flc',o:{flc:'n',sky:'r',rd:3,cr:10,liar:'k',lr:3,mt:120,nt:20,lk:'w',ln:1},P:[],D:null,G:null});
let annK='';function announce(){if(!root||solo)return;const r=host&&room?{c:code,n:me.n,k:S.P.length,s:S.ph}:null,k=JSON.stringify(r);if(k!==annK){annK=k;root.presence({rm:r}).catch(()=>{})}}
const ppl=()=>room?room.peers().filter(p=>p.kind==='viewer'&&p.presence&&typeof p.presence.u==='string'):[];
const ahead=(a,b)=>((b.presence.S&&b.presence.S.v)||0)-((a.presence.S&&a.presence.S.v)||0)||a.presence.h-b.presence.h;
function onPeers(){if(!room)return;const L=ppl(),hs=L.filter(p=>p.presence.h>0).sort(ahead)[0];
 if(host){if(hs&&!hs.sameTab){host=false;room.presence({h:null,S:null});S=null;return onPeers()}
  for(const p of L){const a=Array.isArray(p.presence.a)?p.presence.a:[];if(p.sameTab)continue;if(seen[p.peer]===undefined){seen[p.peer]=Math.max(0,...a.map(z=>z[0]));continue}const s=seen[p.peer];for(const[k,t,x]of a)if(k>s){seen[p.peer]=k;handle(p.presence.u,t,x||{})}}
  roster(L)}
 else if(hs){noHost=0;const s=hs.presence.S;if(s&&s.P&&(!S||s.v!==S.v||S._h!==hs.peer)){S=cp(s);S._h=hs.peer;mark()}render()}
 else render()}
function roster(L){let ch=false;const now=Date.now(),by=new Map(L.map(p=>[p.presence.u,p])),d=L.find(p=>p.presence.d);
 const D=d?d.presence.u:null;if(D!==S.D){S.D=D;ch=true;if(S.G&&S.g==='sky')S.G.nd=D?0:1}
 if(S.ph==='lobby'){const o=S.P.map(p=>p.i+p.n).join();S.P=S.P.filter(p=>p.b||(by.has(p.i)&&p.i!==D));for(const p of L){const q=p.presence;if(q.u===D)continue;const e=S.P.find(x=>x.i===q.u),n=String(q.n||'손님').slice(0,8);if(e)e.n=n;else if(S.P.length<15)S.P.push({i:q.u,n,c:S.P.length,b:0,x:0})}S.P.forEach((p,i)=>p.c=i);if(o!==S.P.map(p=>p.i+p.n).join())ch=true}
 else S.P.forEach((p,i)=>{if(p.b)return;if(by.has(p.i)){delete lost[p.i];if(p.x&&S.ph==='play'&&['five','blitz','cho','liar','mafia','luck'].includes(S.g)){p.x=0;ch=true}}else if(!p.x){lost[p.i]=lost[p.i]||now;if(now-lost[p.i]>(S.g==='mafia'||S.g==='liar'?150000:9000)){p.x=1;ch=true;if(S.ph==='play')G[S.g].gone(i)}}});
 if(ch)dirty()}
function handle(u,t,x){const i=S.P.findIndex(p=>p.i===u);if(S.ph==='play'&&i>=0&&!S.P[i].x&&typeof t==='string'&&x&&typeof x==='object')try{G[S.g].act(i,t,x)}catch(e){console.error(e)}}
function send(t,x={}){if(host)return handle(me.u,t,x);if(!room)return;acts=[...acts,[++aK,t,x]].slice(-6);room.presence({a:acts}).catch(()=>{})}
function takeHost(){host=true;hAt=Date.now();seen={};for(const p of ppl())seen[p.peer]=Math.max(0,...(p.presence.a||[]).map(a=>a[0]));S=S?cp(S):fresh();delete S._h;H={dl:Date.now()+Math.max(1500,(S.d||0)-el()),bots:[],pk:[],rg:[[0,999]],dk:null};room&&room.presence({h:hAt}).catch(()=>{});roster(ppl());dirty()}
async function enter(c,make){if(!root){toast('아직 연결 중이에요. 잠깐만요.');return}
 try{const r=await root.join('party-'+c);room=r;code=c;solo=false;S=null;host=false;acts=[];aK=0;noHost=0;lastQ=-1;await r.presence({u:me.u,n:me.n,d:dsp?1:null});mem.set('sessionStorage','c',c);
  r.onPeers(onPeers,()=>{toast('방 연결이 끊겼어요.');leave()});if(make)takeHost();render()}
 catch(e){toast('방에 들어가지 못했어요. 다시 눌러 주세요.')}}
function practice(){solo=true;host=true;room=null;S=fresh();H={bots:[]};S.P=[{i:me.u,n:me.n||'나',c:0,b:0,x:0}];addBot();addBot();render()}
function addBot(){if(S.P.length>=15)return;const used=S.P.map(p=>p.n);S.P.push({i:'b'+Math.random(),n:['하늘봇','구름봇','바람봇','별봇','달봇','해봇','비봇','눈봇','산봇','강봇','꽃봇','빵봇','돌봇','숲봇'].find(n=>!used.includes(n)),c:S.P.length,b:1,x:0});dirty()}
function leave(){if(room){room.leave().catch(()=>{})}room=null;host=false;solo=false;S=null;dsp=false;document.body.classList.remove('dsp');mem.set('sessionStorage','c',null);if(root){annK='';root.presence({rm:null}).catch(()=>{})}render()}
// 폰이 잠들었다 깨면 그사이 다른 사람이 방장을 이어받았을 수 있으니, 일단 내려놓고 살펴본다
let beat=Date.now();setInterval(()=>{const n=Date.now(),gap=n-beat;beat=n;if(!host)return;if(gap>6000&&room&&ppl().length>1){host=false;noHost=0;room.presence({h:null,S:null}).catch(()=>{});return}hostTick()},50);
setInterval(()=>{if(!room)return;if(host){roster(ppl());return}
 const L=ppl();if(L.some(p=>p.presence.h>0)){noHost=0;return}if(!room.connected())return;if(++noHost<5)return;
 const c=L.filter(p=>!p.presence.d).sort((a,b)=>a.peer<b.peer?-1:1)[0]||L[0];if(c&&c.sameTab)takeHost()},900);
async function boot(){try{root=self.claude&&claude.use?await claude.use('room'):null}catch(e){root=null}
 netState=root?'on':'off';if(root){root.onPeers(()=>{if(!S&&!room)render()},()=>{netState='off';root=null;render()});const c=mem.get('sessionStorage','c');if(c&&me.n)await enter(c,false)}render()}
