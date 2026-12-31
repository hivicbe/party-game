// 그림. 네 생물은 40x40 칸에 그린다.
const eye=(x,y,r=1.9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#22140c"/><circle cx="${x+.6}" cy="${y-.6}" r=".6" fill="#fff"/>`;
const mane=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return`<circle cx="${(20+13*Math.cos(a)).toFixed(1)}" cy="${(20+13*Math.sin(a)).toFixed(1)}" r="5.6"/>`}).join('');
const CR=[
`<g fill="#c4570c">${mane}<circle cx="20" cy="20" r="14"/></g><circle cx="11" cy="11" r="3.6" fill="#f7a81b"/><circle cx="29" cy="11" r="3.6" fill="#f7a81b"/><circle cx="20" cy="20.5" r="11" fill="#ffc531"/><ellipse cx="20" cy="25.5" rx="6" ry="4.4" fill="#fff0c4"/>${eye(15.6,18.5)}${eye(24.4,18.5)}<path d="M17.4 22.4h5.2L20 25.2z" fill="#5a2608"/><path d="M20 25v2m-3 .6q1.6 1.4 3-.6q1.4 2 3 .6" stroke="#5a2608" fill="none" stroke-width="1.1" stroke-linecap="round"/>`,
`<path d="M11 13Q1 12 3 2q3 6 11 6zM29 13Q39 12 37 2q-3 6-11 6z" fill="#fff1cf" stroke="#b79a62" stroke-width=".8"/><path d="M9 16q-7-2-7 3 3 4 8 2zM31 16q7-2 7 3-3 4-8 2z" fill="#a52a1c"/><path d="M9 14q1-7 11-7t11 7q1 9-3 15-2 6-8 6t-8-6q-4-6-3-15z" fill="#d9412b"/><path d="M15 7q5-4 10 0l-2 7q-3 2-6 0z" fill="#8f2013"/><ellipse cx="20" cy="29.5" rx="9" ry="6.8" fill="#ffc7b5"/><ellipse cx="16.4" cy="28.6" rx="1.7" ry="2.2" fill="#7c2417"/><ellipse cx="23.6" cy="28.6" rx="1.7" ry="2.2" fill="#7c2417"/>${eye(14.4,18.4,2.1)}${eye(25.6,18.4,2.1)}`,
`<path d="M4 40q1-10 16-10t16 10z" fill="#1f6fe0"/><path d="M15 27h10v6q-5 4-10 0z" fill="#e8a77d"/><circle cx="8.6" cy="19" r="3" fill="#f0b48b"/><circle cx="31.4" cy="19" r="3" fill="#f0b48b"/><path d="M9 14q0-9 11-9t11 9v6q0 11-11 11T9 20z" fill="#ffcda6"/><path d="M7.500 18Q5 2 20 2t12.500 16q-2-6-6-8-7 3-13 0-4 2-6 8z" fill="#17305e"/>${eye(15.4,19.5)}${eye(24.6,19.5)}<path d="M13 15.600q2-1.400 4 0m6 0q2-1.400 4 0" stroke="#17305e" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M20 20v3.500h-1.500M16.500 26.500q3.500 3 7 0" stroke="#a8552f" fill="none" stroke-width="1.200" stroke-linecap="round"/>`,
`<path d="M3 40q0-15 9-18h16q9 3 9 18z" fill="#6a34b8"/><path d="M9 31l4 9 3-8 4 8 4-8 3 8 4-9z" fill="#9462dc"/><path d="M8 17Q8 4 21 4q12 0 12 13 0 6-2 11l-4-3-3 5-4-4-4 4-3-5-4 3q-1-5-1-11z" fill="#fff" stroke="#d3cbe2" stroke-width=".8"/><path d="M19 17q10-3 17 3 3 4 0 9-2-4-6-4-9 1-11-8z" fill="#ffb01f"/><path d="M20 20.500q8-1 15 2" stroke="#b86d00" fill="none" stroke-width="1"/><path d="M11 12.500l8 2.500" stroke="#6a34b8" stroke-width="2.200" stroke-linecap="round"/>${eye(15.8,17.4,2.2)}`];
const CN=['사자','소','사람','독수리'],CC=['#fff0c0','#ffdcd2','#d6e8ff','#e9dcfb'],CE=['#e08a00','#c33520','#1f6fe0','#6a34b8'];
const PIP=[[[50,70,62]],[[50,40,46],[50,100,46]],[[50,30,40],[28,92,40],[72,92,40]],[[28,38,40],[72,38,40],[28,100,40],[72,100,40]],[[26,32,36],[74,32,36],[50,70,36],[26,108,36],[74,108,36]]];
const card=(c,cls='',st='')=>{const k=kind(c),n=num(c);return`<svg class="${cls}" style="${st}" viewBox="0 0 100 140" role="img" aria-label="${CN[k]} ${n}"><rect x="2" y="2" width="96" height="136" rx="12" fill="${CC[k]}" stroke="${CE[k]}" stroke-width="4"/>${PIP[n-1].map(([x,y,s])=>`<svg x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}" viewBox="0 0 40 40">${CR[k]}</svg>`).join('')}</svg>`};
const BELL=`<svg viewBox="0 0 160 118"><ellipse cx="80" cy="106" rx="74" ry="11" fill="#0004"/><path d="M12 92h136v9q0 8-9 8H21q-9 0-9-8z" fill="#8a4b12"/><path d="M20 92q0-62 60-62t60 62z" fill="#ffc42e"/><path d="M96 32q44 10 44 60h-26q4-40-18-60z" fill="#e39a0b"/><path d="M36 80q2-32 28-38" stroke="#fff3c4" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="73" y="17" width="14" height="16" fill="#b46a0e"/><ellipse cx="80" cy="15" rx="17" ry="9" fill="#e23b1c"/><ellipse cx="76" cy="12" rx="8" ry="3" fill="#ff8a6e"/></svg>`;
const BOW=(l=1)=>`<svg viewBox="0 0 240 340"><path d="M104 92h32l8 214q0 24-24 24t-24-24z" fill="#8b4a1d"/><path d="M122 92h14l8 214q0 24-22 24z" fill="#6a3411"/><path d="M12 128Q36 54 120 54t108 74q-34-40-108-40T12 128z" fill="#f4c23c"/><path d="M120 54q84 0 108 74-34-40-108-40z" fill="#cf930f"/><circle cx="13" cy="129" r="9" fill="#fff"/><circle cx="227" cy="129" r="9" fill="#fff"/><path d="${l?'M13 129L120 214L227 129':'M13 129L227 129'}" stroke="#fff" stroke-width="5" fill="none"/>${l?`<path d="M114 26h12v186h-12z" fill="#f7efdb"/><path d="M120 0l17 36h-34z" fill="#d3222f"/><path d="M114 180l-16 22v14l16-10zM126 180l16 22v14l-16-10z" fill="#1f6fe0"/>`:''}<rect x="98" y="212" width="44" height="18" rx="7" fill="#f4c23c"/><path d="M120 246q30 0 26 34" stroke="#f4c23c" stroke-width="8" fill="none"/></svg>`;
const cloud=(x,y,w,o=1)=>`<svg class="cl" style="left:${x}%;top:${y}%;width:${w}vmin;opacity:${o}" viewBox="0 0 200 90"><path d="M30 86a26 26 0 0 1 2-52 40 40 0 0 1 74-14 32 32 0 0 1 50 18 24 24 0 0 1 14 48z"/></svg>`;
const CLOUDS=cloud(-12,13,46,.75)+cloud(66,26,54,.85)+cloud(-20,70,80)+cloud(48,80,90);
const IC={L:'<svg viewBox="0 0 40 40"><path d="M20 3l7 12h-5v14h-4V15h-5z" fill="#d3222f"/><path d="M7 27v9h26v-9" stroke="#1f6fe0" stroke-width="4" fill="none"/></svg>',F:'<svg viewBox="0 0 40 40"><path d="M4 20h24" stroke="#8b4a1d" stroke-width="4"/><path d="M26 11l12 9-12 9z" fill="#d3222f"/><path d="M2 13l8 7-8 7" stroke="#1f6fe0" stroke-width="4" fill="none"/></svg>',D:'<svg viewBox="0 0 40 40"><path d="M20 3l15 5v11q0 12-15 18Q5 31 5 19V8z" fill="#1f6fe0"/><path d="M20 3l15 5v11q0 12-15 18z" fill="#134da3"/><path d="M20 11v17M12 19h16" stroke="#ffc42e" stroke-width="3.500"/></svg>'};
const ACT={L:'장전',F:'발사',D:'방어'};
const SY=[['#e23b1c','<circle cx="20" cy="20" r="15"/>'],['#1f6fe0','<rect x="6" y="6" width="28" height="28" rx="3"/>'],['#16915a','<path d="M20 4l17 31H3z"/>'],['#f0a000','<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>'],['#8a3fd1','<path d="M20 2l14 18-14 18L6 20z"/>'],['#111','<path d="M15 4h10v11h11v10H25v11H15V25H4V15h11z"/>'],['#e0218a','<path d="M20 36C-6 18 8 2 20 13 32 2 46 18 20 36z"/>'],['#00889c','<path d="M2 14q9-10 18 0t18 0v12q-9 10-18 0T2 26z"/>']];
const SN=['동그라미','네모','세모','별','다이아','십자','하트','물결'];
const sym=i=>`<svg viewBox="0 0 40 40" fill="${SY[i][0]}" role="img" aria-label="${SN[i]}">${SY[i][1]}</svg>`;
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PC=['#ff6b4a','#4aa8ff','#ffd23f','#b57bff','#3fd49a','#ff7fc0','#9ad13c','#ff9e2c','#7ce0ee','#e0c6a4'];
const mi=()=>S?S.P.findIndex(p=>p.i===me.u):-1,nm=i=>S.P[i]?esc(S.P[i].n):'?';
let tT;function toast(t){$('toast').textContent=t;clearTimeout(tT);tT=setTimeout(()=>$('toast').textContent='',2600)}
/* 소리 */
let ac=null;function tone(f,d=.12,ty='triangle',v=.25,w=0){if(!ac)return;const t=ac.currentTime+w,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function wake(){try{ac=ac||new(self.AudioContext||self.webkitAudioContext)();ac.state!=='running'&&ac.resume()}catch(e){}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function speak(t){try{const s=self.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=1.25;s.speak(u)}catch(e){}}
function fx(){if(!S||S.ph!=='play')return;const g=S.G,p=mi();
 if(S.g==='flc'){if(g.p==='ring'){tone(1568,.7,'sine',.4);tone(2093,.6,'sine',.2);buzz(60)}else if(g.p==='res')g.r.ok?[660,880,1100].forEach((f,i)=>tone(f,.15,'triangle',.25,i*.09)):tone(150,.4,'sawtooth',.2);else tone(300,.05,'square',.06)}
 if(S.g==='sky'){if(g.p==='word'){if(dsp||(g.nd&&g.d.includes(p))){speak(g.w);tone(620,.07,'square',.08)}}if(g.p==='hit'||(g.p==='res'&&g.m==='s')){tone(200,.25,'sawtooth',.25);buzz(80)}}
 if(S.g==='sky'&&g.p==='won')[660,880,1100].forEach((f,i)=>tone(f,.18,'triangle',.25,i*.1));if(S.g==='sky'&&g.p==='vs'&&g.d.includes(p))buzz([80,40,80]);
 if(S.g==='five'){if(g.p==='go')for(let i=0;i<5;i++)tone(i===4?900:620,.07,'square',.12,i);if(g.p==='res')g.r.ok?tone(880,.3):tone(140,.5,'sawtooth',.2);if(g.p==='vote'){tone(420,.2);buzz(80)}}
 if(S.g==='cho'){if(g.p==='go'){tone(900,.12,'square',.1);buzz(40)}if(g.p==='ok')tone(760,.2);if(g.p==='vote'){tone(420,.2);buzz(80)}if(g.p==='res')g.r.ok?tone(980,.3):tone(140,.4,'sawtooth',.2)}
 if(S.g==='blitz'){if(g.p==='duel'){tone(990,.1);tone(1320,.2,'triangle',.3,.1);if(g.du.includes(p))buzz([80,40,80])}if(g.p==='ok')tone(760,.2)}}
/* 화면 */
const bar=()=>`<div class="bar"><i data-t></i></div>`;
const top_=t=>`<div class="top"><b>${t}</b>${host?'<button class="s" data-a="stop">끝내기</button>':'<button class="s" data-a="leave">나가기</button>'}</div>`;
const NAME={flc:'FLC',sky:'하늘의 활잡이',five:'5초준다',blitz:'블리츠',cho:'초성게임'},CNT={flc:'2~8명',sky:'2~8명',five:'2~10명',blitz:'3~6명',cho:'2~10명'};
const TN=()=>S.P.length>2?` <b>${S.P.length}명 토너먼트</b>로 두 명씩 겨뤄요.`:' 3명부터 토너먼트예요.';
function how(){const o=S.o;return{flc:`차례가 되면 내 카드 더미를 눌러 뒤집어요. <b>같은 생물이 정확히 ${o.flc==='x'?10:5}</b>이면 먼저 종! 잘못 치면 살아 있는 모두에게 1장씩 줘요.${o.flc==='x'?' 150번 뒤집으면 카드 많은 사람이 이겨요.':''}`,sky:o.sky==='r'?'가운데 화면이 부르는 말을 듣다가 진짜 <b>“발사!”</b>에 먼저 쏘면 1점. 다른 말에 쏘면 상대가 1점. 3점 먼저.'+TN():'<b>3, 2, 1, 발사!</b> 전에 장전, 발사, 방어 중 하나를 몰래 골라요. 장전하는 상대를 쏘면 1점, 3점 먼저. 방어는 연속으로 못 써요.'+TN(),five:'주제를 보고 5초 안에 3가지를 말해요. 하나 말할 때마다 화면 터치. 이상하면 다른 사람이 <b>이의!</b>를 눌러 투표해요.',blitz:'차례대로 카드를 뒤집다가 기호가 같은 두 사람이 나오면 대결! <b>상대 카드의 주제</b>에 맞는 걸 먼저 말하고 화면을 눌러요.',cho:'<b>ㄱㅅ</b>처럼 초성이 나오면 맞는 단어를 <b>가장 빨리 쳐서</b> 올린 사람이 1점. 없는 단어 같으면 <b>이의!</b> 이미 나온 단어는 못 써요.'}[S.g]}
function home(){const pics=['A','F','K','P'].map((c,i)=>card(c,'',`transform:translate(-50%,-50%) translateX(${(i-1.5)*50}%) rotate(${(i-1.5)*9}deg) translateY(${Math.abs(i-1.5)*5}%)`)).join('');
 const rs=root?root.peers().filter(p=>p.presence&&p.presence.rm&&!p.sameTab).map(p=>p.presence.rm):[];
 return`<div class="v sc"><h1 style="font-size:46px;text-align:center">한판 하자</h1><div class="fan">${pics}</div>
 <input id="nick" maxlength="8" placeholder="닉네임" aria-label="닉네임" autocomplete="off">
 <button data-a="make" ${root?'':'disabled'}>방 만들기</button>
 <div class="row"><input id="code" inputmode="numeric" maxlength="4" placeholder="방 번호 4자리" aria-label="방 번호" autocomplete="off"><button class="f" data-a="join" ${root?'':'disabled'}>들어가기</button></div>
 <div class="rooms">${rs.map(r=>`<button class="s" data-a="jr" data-x="${esc(r.c)}"><span>${esc(r.n)}의 방</span><span>${esc(r.k)}명 · ${esc(r.c)}</span></button>`).join('')}</div>
 <button class="s" data-a="solo">혼자 연습하기 (봇과 함께)</button>
 ${netState==='off'?`<div>${self.WEB?'서버에 연결하지 못했어요. 새로고침해 주세요. 연습은 할 수 있어요.':'여기서는 친구와 연결할 수 없어서 연습만 할 수 있어요. Claude에 로그인하고 열어 주세요.'}</div>`:netState==='wait'?'<div>연결하는 중이에요…</div>':''}</div>`}
function problem(){const n=S.P.length,r=RULE[S.g];if(n<r.min)return`${r.min-n}명 더 필요해요`;if(n>r.max)return`${NAME[S.g]}는 ${r.max}명까지예요`;if(S.g==='flc'&&S.o.flc==='x'&&n<4)return'크레이지는 4명부터예요';if(S.g==='sky'&&!S.D&&!S.o.nd&&!solo)return'가운데 화면 기기를 연결해 주세요';return''}
function opt(k,v,t){return`<button class="${S.o[k]===v?'':'s'}" data-a="opt" data-k="${k}" data-x="${v}" ${host?'':'disabled style="opacity:1"'}>${t}</button>`}
function lobby(){const pr=problem(),bg={flc:'#0f7f86',sky:'#6cc3f3',five:'#ffcd1c',blitz:'#f0476a',cho:'#4636c4'},art={flc:`<svg viewBox="0 0 40 40">${CR[0]}</svg>`,sky:BOW(1),five:'<svg viewBox="0 0 60 80"><text x="4" y="72" font-size="88" font-family="Black Han Sans" fill="#e23b1c">5</text></svg>',blitz:sym(3).replace('#f0a000','#ffd93b'),cho:'<svg viewBox="0 0 150 80"><text x="0" y="74" font-size="80" font-family="Black Han Sans" fill="#c8f250">ㄱㅅ</text></svg>'};
 return`<div class="v sc"><div class="row"><div>${solo?'<h1 style="font-size:32px">연습</h1>':`방 번호<div class="hd code">${esc(code)}</div>`}</div>${self.WEB&&!solo?'<button class="f" data-a="link">초대 링크 복사</button>':''}<button class="s f" data-a="leave">나가기</button></div>
 <div class="ps">${S.P.map((p,i)=>`<span class="p"><i style="background:${PC[i]}"></i>${esc(p.n)}${p.i===me.u?' (나)':''}${p.b&&host?`<button class="s" style="min-height:28px;padding:0 9px" data-a="rm" data-x="${i}" aria-label="봇 빼기">×</button>`:''}</span>`).join('')}${S.D?'<span class="p">가운데 화면 연결됨</span>':''}${host&&S.P.length<8?'<button class="s" style="min-height:36px" data-a="bot">봇 추가</button>':''}</div>
 <div class="gs">${Object.keys(NAME).map(k=>`<button class="gc ${S.g===k?'on':''}" style="background:${bg[k]};color:${k!=='sky'&&k!=='five'?'#fff':'#1a1a1a'}" data-a="game" data-x="${k}" ${host?'':'disabled style="opacity:1"'}>${art[k]}<h2>${NAME[k]}</h2><small>${CNT[k]}</small></button>`).join('')}</div>
 ${S.g==='flc'?`<div class="row">${opt('flc','n','기본')}${opt('flc','x','크레이지')}</div>`:''}
 ${S.g==='sky'?`<div class="row">${opt('sky','r','반응속도')}${opt('sky','s','심리전')}</div>`:''}
 ${S.g==='five'?`<div class="row">${opt('rd',2,'2바퀴')}${opt('rd',3,'3바퀴')}${opt('rd',5,'5바퀴')}</div>`:''}
 ${S.g==='cho'?`<div class="row">${opt('cr',5,'5문제')}${opt('cr',10,'10문제')}${opt('cr',15,'15문제')}</div>`:''}
 <div class="how">${how()}</div>
 ${S.g==='sky'&&!solo?`${S.D?'':'<button class="s" data-a="dsp">이 기기를 가운데 화면으로 쓰기</button>'}${host&&!S.D?`<button class="s" data-a="nd">${S.o.nd?'✓ ':''}화면 기기 없이 폰에 말 띄우기</button>`:''}`:''}
 ${host?`<button data-a="start" style="min-height:58px;font-size:20px;flex:none" ${pr?'disabled':''}>${pr||'시작'}</button>`:'<div class="ms">방장이 시작하기를 기다리는 중</div>'}</div>`}
function vFlc(){const g=S.G,m=mi(),n=S.P.length,L=[];for(let k=1;k<=n;k++){const i=((m<0?0:m)+k)%n;if(i!==m)L.push(i)}
 const cols=L.length<=3?L.length:L.length===4?2:L.length<=6?3:4,h=L.length<=2?150:L.length<=3?128:112;
 const seat=i=>{const c=g.o[i].slice(-1);return`<div class="seat ${g.t===i&&g.p==='turn'?'t':''} ${g.out[i]?'out':''}">${c?card(c,`k${i}_${g.o[i].length}`):'<div class="slot"></div>'}<span class="nm">${nm(i)}</span>${g.out[i]?'탈락':g.k[i].length+'장'}</div>`};
 let ms='';if(g.p==='turn')ms=g.t===m?(g.k[m]?'내 차례! 더미를 눌러요':'카드가 없어요! 지금 종을 못 치면 탈락'):`${nm(g.t)} 차례`+(g.k[g.t]?'':' · 카드 없음, 탈락 위기');
 if(g.p==='ring')ms=`${nm(g.r.w)} 종!`;if(g.p==='res')ms=g.r.ok?`${nm(g.r.w)} 성공! ${g.r.n}장 획득`:`${nm(g.r.w)} 땡! ${g.r.n}장 나눠 줌${g.r.out?' · 탈락':''}`;
 const my=m>=0?g.o[m].slice(-1):'';
 return`<div class="v" style="gap:8px;${g.p==='res'&&!g.r.ok?'animation:bz .15s 2':''}">${top_(g.m==='x'?`FLC 크레이지 · 합 10 · ${Math.max(0,LIM-g.f)}번 남음`:'FLC · 합 5')}<div class="seats" style="--h:${h}px;grid-template-columns:repeat(${cols},minmax(0,${h*.8}px))">${L.map(seat).join('')}</div>
 <div class="ms">${ms}</div>${m<0?'':`<button class="bell" data-g="ring" aria-label="종 치기" ${g.out[m]?'disabled':''}>${BELL}</button><div class="mine"><div class="seat" style="--h:138px">${my?card(my,`k${m}_${g.o[m].length}`):'<div class="slot"></div>'}</div><button class="deck ${g.t===m&&g.p==='turn'&&g.k[m]?'go':''}" data-g="flip" ${g.out[m]?'disabled':''}>${g.out[m]?'탈락':`내 카드<br>${g.k[m].length}장`}</button></div>`}</div>`}
const dots=(n,a=3,c='y')=>`<div class="dots">${Array.from({length:a},(_,i)=>`<i class="${i<n?c:''}"></i>`).join('')}</div>`;
let myPick='',pickN='';
const sn=i=>nm(S.G.d[i]);
function skyRes(g){const r=g.r;if(g.m==='r')return r.foul?`<h1>헛발!</h1><div>${sn(1-r.w)}가 가짜 말에 쐈어요.<br>${sn(r.w)} 1점</div>`:`<h1>${sn(r.w)} 명중!</h1><div>${(r.t/1000).toFixed(2)}초${r.t2?` · 상대 ${(r.t2/1000).toFixed(2)}초`:''}</div>`;
 return`<div class="row" style="gap:24px;font-size:20px;font-weight:700">${[0,1].map(i=>`<div>${IC[r.c[i]].replace('<svg','<svg width="84"')}<br>${sn(i)}<br>${ACT[r.c[i]]}</div>`).join('')}</div><h1 style="font-size:clamp(34px,11vmin,90px)">${r.w>=0?sn(r.w)+' 명중!':r.c==='FF'?'화살끼리 쨍!':r.c.includes('F')?'막았다!':'아무 일 없음'}</h1>`}
function bracket(g){return`<div class="br">${g.rs.map((r,k)=>{const n=r.reduce((a,m)=>a+(m[1]<0?1:2),0),cur=k===g.rs.length-1;return!cur&&!dsp?'':`<section><b>${RN(n)}</b>${r.map((m,j)=>`<p class="${cur&&j===g.mi?'now':''}">${m[1]<0?`<span>${nm(m[0])}</span><em>부전승</em>`:[0,1].map(i=>`<span class="${m[2]<0?'':m[2]===m[i]?'win':'lose'}">${nm(m[i])}</span>`).join('<em>대</em>')}</p>`).join('')}</section>`}).join('')}</div>`}
function vSky(){const g=S.G,me_=mi(),m=dsp?-1:g.d.indexOf(me_);
 const word=g.p==='word'||(g.p==='hit'&&g.w)?`<div class="w">${esc(g.w.replace('!',''))}${g.m==='s'&&!g.real?'':'!'}</div>`:g.p==='ready'?`<h1 style="font-size:clamp(40px,12vmin,120px)">준비</h1>`:'';
 const wrap=(b,t)=>`<div class="sky" style="height:100%;position:relative;overflow:hidden">${CLOUDS}${b}</div>`,title=(g.m==='r'?'반응속도':'심리전')+(g.tn?' 토너먼트':'');
 const top=dsp?'':`<div class="v" style="position:absolute;inset:0;margin:auto;z-index:6;height:auto;bottom:auto">${top_(title)}</div>`;
 if(g.p==='vs')return wrap(`${top}<div class="big"><h1 style="font-size:clamp(34px,10vmin,96px)">${sn(0)} 대 ${sn(1)}</h1><div>${m>=0?'네 차례야! 석궁을 들어':'곧 시작해요'}</div>${bracket(g)}</div>`);
 if(g.p==='won')return wrap(`${top}<div class="big"><h1>${sn(g.r.w)} 승리!</h1>${bracket(g)}</div>`);
 const sc=`<div class="duel hd" style="${dsp?'':'top:84px'}">${[0,1].map(i=>`<div>${sn(i)}${dots(g.sc[i])}</div>`).join('')}</div>`;
 if(m<0)return wrap(`${top}${sc}<div class="big">${g.p==='res'?skyRes(g):word}</div>`);
 if(g.p==='ready'&&S.q!==pickN){pickN=S.q;myPick=''}
 const inner=g.p==='res'?`<div class="q">${skyRes(g)}</div>`:g.m==='r'?`<button class="shoot" data-g="shoot" aria-label="쏘기">${BOW(g.p!=='hit')}</button><div class="ms">${g.p==='ready'?'석궁을 들고 기다려요':'“발사!”에만 화면을 눌러 쏴요'}</div>`:
 `<div class="row"><div><b>내 화살</b>${dots(g.am[m])}</div><div><b>${sn(1-m)} 화살</b>${dots(g.am[1-m])}</div></div><div class="cs">${[['L','다음에 쏠 화살 1개'],['F',g.am[m]?'화살 1개 사용':'화살이 없어요'],['D',g.df[m]?'연속으로는 못 막아요':'화살을 막아요']].map(([c,t])=>`<button class="${myPick===c?'on':''}" data-g="pick" data-x="${c}" ${(c==='F'&&!g.am[m])||(c==='D'&&g.df[m])?'disabled':''}>${IC[c]}<span style="text-align:left">${ACT[c]}<small>${t}</small></span></button>`).join('')}</div>`;
 return wrap(`<div class="v">${top_(title)}<div class="row"><div><b>${sn(m)} (나)</b>${dots(g.sc[m])}</div><div><b>${sn(1-m)}</b>${dots(g.sc[1-m])}</div></div>${g.nd&&g.p!=='res'?`<div style="height:110px;display:grid;place-items:center">${word.replace('class="w','style="font-size:72px" class="w')}</div>`:''}${inner}</div>`)}
const board=(t=-1)=>`<div class="sb">${S.P.map((p,i)=>`<span class="${i===t?'t':''}" style="${p.x?'opacity:.4':''}">${esc(p.n)} ${S.G.sc[i]}</span>`).join('')}</div>`;
function voteV(who,q){const g=S.G,m=mi(),v=g.v[m];return`<div class="q"><h1>이의!</h1><div style="font-size:19px">${nm(g.ob)}: “${nm(who)} 답, 이상한데?”<br><b>${esc(q)}</b><br>불인정이 더 많으면 무효, 동점이면 인정</div></div>${m>=0&&v===null?`<div class="vt"><button data-g="vote" data-x="1">인정</button><button class="no" data-g="vote" data-x="0">불인정</button></div>`:`<div class="ms">인정 ${g.v.filter(x=>x===1).length} · 불인정 ${g.v.filter(x=>x===0).length}</div>`}`}
function vFive(){const g=S.G,m=mi(),mine=g.t===m,q=(FIVE[g.k]||'')+' 3가지';let b='';
 if(g.p==='ready')b=`<div class="q"><h1>${mine?'내 차례!':nm(g.t)+' 차례'}</h1></div>${mine?'<button class="tap" data-g="go">준비됐어</button>':''}`;
 if(g.p==='read')b=`<div class="q"><div>${nm(g.t)}</div><h1>${esc(q)}</h1></div>`;
 if(g.p==='go'||g.p==='ok')b=`<div class="q"><h1>${esc(q)}</h1><div class="hit3">${[0,1,2].map(i=>`<i class="${i<g.c?'y':''}"></i>`).join('')}</div>${g.p==='ok'?'<h1>성공?</h1>':''}</div>${mine?(g.p==='go'?'<button class="tap" data-g="say">말할 때마다 터치!</button>':'<div class="ms">이의가 없으면 1점</div>'):m>=0?`<button class="obj" data-g="ob" ${g.ob!==null?'disabled':''}>${g.ob!==null?nm(g.ob)+' 이의!':'이의!'}</button>`:''}`;
 if(g.p==='vote')b=voteV(g.t,q);
 if(g.p==='res')b=`<div class="q"><h1 class="pop" style="font-size:72px">${g.r.ok?'성공! +1':g.r.v?'불인정!':'땡!'}</h1><div style="font-size:20px">${nm(g.t)}</div></div>`;
 return`<div class="five" style="height:100%"><div class="v">${top_(`5초준다 · ${g.n}/${g.all}`)}${board(g.t)}${['go','ok','vote'].includes(g.p)?bar().replace('class="bar"','class="bar" style="height:18px"'):''}${b}</div></div>`}
function vBlitz(){const g=S.G,m=mi(),du=g.du&&g.du.includes(m),opp=du?g.du[g.du[0]===m?1:0]:-1,cat=i=>CAT[g.o[i][g.o[i].length-1]%1000]||'';
 if(du&&(g.p==='duel'||g.p==='hit'))return`<div class="flash" style="height:100%"><div class="v">${bar()}<div class="q" style="flex:1"><div style="font-size:20px">${nm(opp)}의 카드. 먼저 말해!</div><h1>${esc(cat(opp))}</h1></div><button class="tap" data-g="claim">말했다!</button></div></div>`;
 const n=S.P.length,seat=i=>{const c=g.o[i][g.o[i].length-1];return`<div class="seat ${g.t===i&&g.p==='turn'?'t':''} ${S.P[i].x?'out':''}">${c===undefined?'<div class="bc no">빈자리</div>':`<div class="bc ${g.du&&g.du.includes(i)?'du':''}">${sym(Math.floor(c/1000))}${esc(CAT[c%1000]||'')}</div>`}<span class="nm" style="margin-top:4px">${nm(i)} · ${g.sc[i]}점</span></div>`};
 let b='';if(g.p==='turn')b=g.t===m?`<button class="tap" style="flex:none;height:130px" data-g="flip">카드 뒤집기</button>`:`<div class="ms">${nm(g.t)} 차례</div>`;
 if(g.p==='duel'||g.p==='hit')b=`<div class="ms" style="font-size:24px">${nm(g.du[0])} 대 ${nm(g.du[1])}!</div>`;
 if(g.p==='ok')b=`<div class="ms" style="font-size:22px">${nm(g.w)} 먼저!</div>${m>=0&&m!==g.w?'<button class="obj" data-g="ob">이의!</button>':'<div class="ms">이의가 없으면 카드 획득</div>'}`;
 if(g.p==='res')b=`<div class="ms pop" style="font-size:26px">${g.r.w<0?'시간 끝! 두 카드 모두 버려요':nm(g.r.w)+' 카드 획득! +1'}</div>`;
 if(g.p==='vote')b=voteV(g.w,cat(g.du[0]===g.w?g.du[1]:g.du[0]));
 return`<div class="blz" style="height:100%"><div class="v">${top_(`블리츠 · 남은 카드 ${g.dk.length}`)}${bar()}${g.wl?`<div class="wl">짝꿍 ${sym(g.wl[0]).replace('#111','#fff')} = ${sym(g.wl[1]).replace('#111','#fff')}</div>`:''}<div class="seats" style="grid-template-columns:repeat(${n<=4?2:3},minmax(0,170px))">${S.P.map((_,i)=>seat(i)).join('')}</div>${b}</div></div>`}
function vEnd(){const u=S.g==='flc'?'장':'점';return`<div class="end" style="height:100%"><div class="v"><h1 style="font-size:44px">${S.rank[0][1]==='중단'?'여기까지!':nm(S.rank[0][0])+(S.rank[0][1]==='우승'?' 우승!':' 승리!')}</h1><div class="sc" style="flex:1;display:grid;gap:8px;align-content:start">${S.rank.map(([i,s],k)=>`<div class="rk">${typeof s==='string'?'':k+1+'위'}<b>${nm(i)}</b>${typeof s==='string'?esc(s==='중단'?'남아 있음':s):S.g==='flc'&&!s?'탈락':Number(s)+u}</div>`).join('')}</div>${host?'<button data-a="again">한 판 더</button><button class="s" data-a="lobby">다른 게임 고르기</button>':'<div class="ms">방장이 다음 판을 고르는 중</div>'}<button class="s" data-a="leave">나가기</button></div></div>`}
// 글자를 치는 동안 입력칸이 새로 그려지면 자판이 닫히므로, 틀은 한 번만 그리고 나머지만 갈아 끼운다
const vCho=()=>`<div class="cho" style="height:100%"><div class="v">${top_('<span id="chN"></span>')}<div id="chS"></div><div id="chB"></div><div id="chQ"></div>${mi()>=0?'<form id="chF" class="row"><input id="chI" maxlength="8" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" placeholder="단어를 치고 전송" aria-label="단어"><button class="f">전송</button></form>':''}<div id="chL"></div></div></div>`;
const parts={};
function put(id,h){const e=$(id);if(!e||(parts[id]===h&&e.childNodes.length))return;parts[id]=h;e.innerHTML=h;timers(e)}
function choUp(){const g=S.G,m=mi();put('chN',`초성게임 · ${g.n}/${g.all}`);put('chS',board(g.w??-1));put('chB',['go','ok','vote'].includes(g.p)?`<div class="bar" data-q="${S.q}"><i data-t></i></div>`:'<div class="bar"></div>');
 const big=`<div class="ch">${[...g.ch].map(c=>`<i>${esc(c)}</i>`).join('')}</div>`;let q='';
 if(g.p==='ready')q=`<div class="ch">${[...g.ch].map(()=>'<i>?</i>').join('')}</div><div class="ms">${g.ch.length}글자 단어, 준비!</div>`;
 if(g.p==='go'||g.p==='hit')q=big+'<div class="ms">이 초성으로 된 단어를 먼저 올려요</div>';
 if(g.p==='ok')q=`<div class="ch pop">${[...g.wd].map(c=>`<i>${esc(c)}</i>`).join('')}</div><div class="ms">${nm(g.w)} ${(g.tm/1000).toFixed(1)}초!</div>${m>=0&&m!==g.w?'<button class="obj" data-g="ob" style="width:100%;min-height:64px">이의!</button>':'<div class="ms">이의가 없으면 1점</div>'}`;
 if(g.p==='vote')q=voteV(g.w,g.wd);
 if(g.p==='res')q=g.r.ok?`<div class="ch">${[...g.wd].map(c=>`<i>${esc(c)}</i>`).join('')}</div><div class="ms" style="font-size:24px">${nm(g.w)} +1!</div>`:`${big}<div class="ms">시간 끝! 예를 들면 “${esc(g.r.ex)}”</div>`;
 put('chQ',q);
 put('chL',[...g.lg].reverse().map(([i,w,k])=>`<p class="${k===1?'y':''}"><b>${nm(i)}</b><span>${esc(w)}</span><em>${['초성이 달라요','맞음','이미 나온 단어','불인정'][k]||''}</em></p>`).join(''))}
addEventListener('submit',e=>{e.preventDefault();const i=$('chI');if(!i||!S||S.g!=='cho'||S.ph!=='play')return;const w=i.value.trim();setTimeout(()=>{i.value='';i.focus()});if(!w)return;if(!['go','hit'].includes(S.G.p))return;send('word',{w:w.slice(0,8),t:Math.round(el())})});
if(self.visualViewport){const f=()=>{$('app').style.height=S&&S.ph==='play'&&S.g==='cho'?visualViewport.height+'px':'';if(S&&S.g==='cho')scrollTo(0,0)};visualViewport.addEventListener('resize',f);visualViewport.addEventListener('scroll',f)}
let lastH='',lastC='';
function render(){let h;if(!S)h=room?'<div class="v"><div class="big"><h1 style="font-size:36px">방에 들어가는 중</h1><button class="s" data-a="leave">나가기</button></div></div>':home();
 else if(S.ph==='lobby')h=dsp?`<div class="sky" style="height:100%;position:relative;overflow:hidden">${CLOUDS}<div class="big"><h1>하늘의 활잡이</h1><div style="font-size:22px">가운데 화면으로 연결됐어요. 방 번호 ${esc(code)}</div><button data-a="undsp">선수로 돌아가기</button></div></div>`:lobby();
 else if(S.ph==='end')h=vEnd();else h={flc:vFlc,sky:vSky,five:vFive,blitz:vBlitz,cho:vCho}[S.g]();
 const cho=S&&S.ph==='play'&&S.g==='cho';if(cho&&h===lastH)return choUp();
 if(h===lastH)return;const a=$('app'),k={};if($('nick'))for(const i of['nick','code'])k[i]=$(i).value;const f=document.activeElement&&document.activeElement.id,sc=a.querySelector('.sc'),st=sc?sc.scrollTop:0;
 const old=new Set([...a.querySelectorAll('svg[class^=k]')].map(e=>e.getAttribute('class')));lastH=h;a.innerHTML=h;
 a.querySelectorAll('svg[class^=k]').forEach(e=>{if(!old.has(e.getAttribute('class')))e.classList.add('new')});
 if($('nick')){$('nick').value=k.nick??me.n;$('code').value=k.code??(self.WEB&&(new URLSearchParams(location.search).get('r')||'').replace(/\D/g,'').slice(0,4)||'');if(f&&k[f]!==undefined)$(f).focus()}const s2=a.querySelector('.sc');if(s2)s2.scrollTop=st;
 timers(a);if(cho)choUp();else a.style.height=''}
const timers=a=>a.querySelectorAll('[data-t]').forEach(e=>{e.style.animationDuration=(S.d||1)+'ms';e.style.animationDelay=-el()+'ms'});
const okNick=()=>{const n=($('nick').value||'').trim().slice(0,8);if(!n){toast('닉네임을 먼저 적어 주세요.');$('nick').focus();return false}me.n=n;mem.set('localStorage','n',n);return true};
function begin(){S.ph='play';S.P.forEach(p=>p.x=0);H={bots:[],dl:0};S.rank=null;G[S.g].start();dirty()}
const DO={async link(){const u=location.origin+location.pathname+'?r='+code;try{await navigator.clipboard.writeText(u);toast('초대 링크를 복사했어요. 친구에게 보내 주세요.')}catch(e){toast(u)}},make(){if(okNick())enter(String(1000+R(9000)),true)},join(){if(!okNick())return;const c=$('code').value.trim();/^\d{4}$/.test(c)?enter(c,false):toast('방 번호는 숫자 4자리예요.')},jr(x){if(okNick()&&/^\d{4}$/.test(x))enter(x,false)},solo(){me.n=$('nick').value.trim().slice(0,8)||me.n;practice()},leave,
 bot:addBot,rm(x){S.P.splice(+x,1);S.P.forEach((p,i)=>p.c=i);dirty()},game(x){S.g=x;dirty()},opt(x,k){S.o[k]=k==='rd'||k==='cr'?+x:x;dirty()},nd(){S.o.nd=!S.o.nd;dirty()},
 dsp(){dsp=true;document.body.classList.add('dsp');if(S)room.presence({d:1});if(host)roster(ppl());speak('준비');render()},undsp(){dsp=false;document.body.classList.remove('dsp');room.presence({d:null});if(host)roster(ppl());render()},
 start(){if(!problem())begin()},again(){problem()?DO.lobby():begin()},lobby(){S.ph='lobby';S.G=null;H.bots=[];H.dl=0;if(room)roster(ppl());dirty()},
 stop(){if(S.ph!=='play')return;G[S.g].over?G[S.g].over():finish(byScore())}};
const HO=['bot','rm','game','opt','nd','start','again','lobby','stop'];
addEventListener('click',e=>{wake();const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(HO.includes(a)&&!host)return;DO[a](b.dataset.x,b.dataset.k)});
addEventListener('pointerdown',e=>{wake();const b=e.target.closest('[data-g]');if(!b||b.disabled||!S||S.ph!=='play')return;e.preventDefault();const g=S.G,t=Math.round(el()),a=b.dataset.g;buzz(15);
 if(a==='ring')send(a,{f:g.f,t});else if(a==='shoot')send(a,{s:g.p==='word'&&g.real?'real':'no',t});
 else if(a==='pick'){myPick=b.dataset.x;send(a,{c:myPick});render()}else if(a==='vote')send(a,{y:+b.dataset.x});else{if(a==='say')tone(700,.08);send(a,{t})}});
addEventListener('contextmenu',e=>e.preventDefault());
render();
boot();
