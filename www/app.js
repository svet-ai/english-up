const $=s=>document.querySelector(s);
const storeKey='englishup_offline_v1';
const ADMIN={login:'admin@english-up',password:'englishup'};
const lessons=window.LESSON_BANK||[];
let lessonPage=0;
const LESSONS_PER_PAGE=30;
function read(){try{return JSON.parse(localStorage.getItem(storeKey))||{users:[],progress:{}}}catch(e){return {users:[],progress:{}}}}
function save(d){localStorage.setItem(storeKey,JSON.stringify(d))}
let data=read(),mode='student',current=null;
let appLang=localStorage.getItem('englishup_lang')||'kk';
const ui={
 kk:{login:'Кіру',admin:'Админ',username:'Логин',password:'Құпиясөз',signIn:'Жүйеге кіру',hint:'Аккаунтты тек админ ашады. Жаңа аккаунт керек болса, админге хабарлас.',logout:'Шығу',panel:'БАСҚАРУ ПАНЕЛІ',welcome:'Қош келдіңіз, Admin 👑',adminDesc:'Оқушылардың аккаунттарын осы жерден басқарыңыз.',create:'＋ Жаңа аккаунт ашу',name:'Оқушының аты',newLogin:'Логин',newPass:'Құпиясөз',createBtn:'Аккаунт ашу',accounts:'👥 Аккаунттар',level:'Деңгей',save:'Сақтау',delete:'Өшіру',empty:'Әзірге аккаунт ашылмаған.',student:'STUDENT SPACE',goal:'БҮГІНГІ МАҚСАТЫҢДЫ ОРЫНДА',lessons:'📚 Сабақтар',vocab:'Сөздік',done:'Аяқталды',start:'Бастау',repeat:'Қайталау',back:'← Сабақтарға',currentLevel:'Сіздің деңгейіңіз'},
 ru:{login:'Вход',admin:'Админ',username:'Логин',password:'Пароль',signIn:'Войти',hint:'Аккаунты создаёт только администратор. Для нового аккаунта обратитесь к админу.',logout:'Выйти',panel:'ПАНЕЛЬ УПРАВЛЕНИЯ',welcome:'Добро пожаловать, Admin 👑',adminDesc:'Управляйте аккаунтами учеников здесь.',create:'＋ Создать аккаунт',name:'Имя ученика',newLogin:'Логин',newPass:'Пароль',createBtn:'Создать аккаунт',accounts:'👥 Аккаунты',level:'Уровень',save:'Сохранить',delete:'Удалить',empty:'Пока аккаунтов нет.',student:'КАБИНЕТ УЧЕНИКА',goal:'ВЫПОЛНИТЕ СЕГОДНЯШНЮЮ ЦЕЛЬ',lessons:'📚 Уроки',vocab:'Словарь',done:'Завершено',start:'Начать',repeat:'Повторить',back:'← К урокам',currentLevel:'Ваш уровень'},
 en:{login:'Login',admin:'Admin',username:'Username',password:'Password',signIn:'Sign in',hint:'Only the admin can create accounts. Contact the admin for a new account.',logout:'Log out',panel:'ADMIN PANEL',welcome:'Welcome, Admin 👑',adminDesc:'Manage student accounts here.',create:'＋ Create account',name:'Student name',newLogin:'Username',newPass:'Password',createBtn:'Create account',accounts:'👥 Accounts',level:'Level',save:'Save',delete:'Delete',empty:'No accounts yet.',student:'STUDENT SPACE',goal:'REACH TODAY’S GOAL',lessons:'📚 Lessons',vocab:'Vocabulary',done:'Completed',start:'Start',repeat:'Review',back:'← Back to lessons',currentLevel:'Your level'}
};
const t=k=>(ui[appLang]||ui.kk)[k]||ui.kk[k]||k;
function applyLanguage(){document.documentElement.lang=appLang;const sel=$('#appLanguage');if(sel)sel.value=appLang;$('#studentTab').textContent=t('login');$('#adminTab').textContent=t('admin');document.querySelector('label[for="login"]')?.replaceChildren(document.createTextNode(t('username')),document.querySelector('#login'));document.querySelector('label[for="password"]')?.replaceChildren(document.createTextNode(t('password')),document.querySelector('#password'));$('#loginForm button[type="submit"]').innerHTML=t('signIn')+' <span>→</span>';document.querySelector('.hint').textContent=t('hint');}
function setAppLanguage(value){appLang=value;localStorage.setItem('englishup_lang',appLang);applyLanguage();if(current?.role==='admin')renderAdmin();else if(current?.role==='student')renderStudent();}
const languageSelect=$('#appLanguage');if(languageSelect){languageSelect.value=appLang;languageSelect.onchange=()=>setAppLanguage(languageSelect.value);}

function setMode(m){mode=m;$('#studentTab').classList.toggle('active',m==='student');$('#adminTab').classList.toggle('active',m==='admin');$('#login').value='';$('#password').value='';$('#loginError').textContent=''}
$('#studentTab').onclick=()=>setMode('student');$('#adminTab').onclick=()=>setMode('admin');applyLanguage();
$('#loginForm').addEventListener('submit',e=>{e.preventDefault();const l=$('#login').value.trim(),p=$('#password').value;$('#loginError').textContent='';
 if(l===ADMIN.login&&p===ADMIN.password){current={role:'admin',login:l};showAdmin();return}
 if(mode==='admin'){ $('#loginError').textContent='Админ логині немесе құпиясөзі қате.';return}
 const u=data.users.find(x=>x.login.toLowerCase()===l.toLowerCase()&&x.password===p);
 if(!u){$('#loginError').textContent='Логин немесе құпиясөз қате. Аккаунтты тек админ ашады.';return}
 current={role:'student',user:u};showStudent();
});
function header(sub){return `<div class="topbar"><div class="brand"><div class="logo">EU</div><div><div class="brand-name">ENGLISH <span>UP</span></div><div class="muted small">${sub}</div></div></div><div class="top-actions"><select class="header-language" aria-label="Language" onchange="setAppLanguage(this.value)"><option value="kk" ${appLang==='kk'?'selected':''}>ҚАЗ</option><option value="ru" ${appLang==='ru'?'selected':''}>РУС</option><option value="en" ${appLang==='en'?'selected':''}>ENG</option></select><button class="ghost" onclick="logout()">${t('logout')} ↗</button></div></div>`}
function logout(){current=null;$('#adminView').classList.add('hidden');$('#studentView').classList.add('hidden');$('#loginView').classList.remove('hidden');$('#login').value='';$('#password').value=''}
function showAdmin(){
 $('#loginView').classList.add('hidden');$('#studentView').classList.add('hidden');$('#adminView').classList.remove('hidden');
 renderAdmin();
}
function renderAdmin(){
 const root=$('#adminView');
 root.innerHTML=header('ADMIN CONTROL PANEL')+`
 <div class="panel welcome"><div class="eyebrow">${t('panel')}</div><h1>${t('welcome')}</h1><p>${t('adminDesc')}</p></div>
 <div class="stats"><div class="stat"><strong>${data.users.length}</strong><span>АККАУНТ</span></div><div class="stat"><strong>${lessons.length}</strong><span>САБАҚ</span></div><div class="stat"><strong>OFF</strong><span>ИНТЕРНЕТ</span></div></div>
 <div class="admin-layout">
 <div class="panel"><h2 class="section-title">${t('create')}</h2><form id="createUser">
 <label>${t('name')}<input id="newName" placeholder="Мысалы: Аружан" required maxlength="30"></label>
 <label>${t('newLogin')}<input id="newLogin" placeholder="Мысалы: aruzhan01" required maxlength="40"></label>
 <label>${t('newPass')}<input id="newPass" placeholder="Кемінде 4 таңба" required minlength="4" maxlength="40"></label>
 <button class="primary wide">${t('createBtn')}</button><div id="adminMsg" class="error"></div></form></div>
 <div class="panel"><h2 class="section-title">${t('accounts')}</h2><div id="usersList" class="user-list"></div></div>
 </div><div class="hint">Ескерту: аккаунттар осы телефонда ғана сақталады. Қосымшаны өшірсеңіз, деректер де өшуі мүмкін.</div>`;
 $('#createUser').onsubmit=e=>{e.preventDefault();const name=$('#newName').value.trim(),login=$('#newLogin').value.trim(),password=$('#newPass').value;
 if(login.toLowerCase()===ADMIN.login||data.users.some(x=>x.login.toLowerCase()===login.toLowerCase())){$('#adminMsg').textContent='Бұл логин бос емес.';return}
 data.users.push({id:Date.now(),name,login,password,level:'A1',created:new Date().toLocaleDateString('kk-KZ')});save(data);renderAdmin();};
 renderUsers();
}
function renderUsers(){const el=$('#usersList');if(!data.users.length){el.innerHTML=`<div class="empty">${t('empty')}</div>`;return}
 el.innerHTML=data.users.map(u=>`<div class="user-row"><div class="user-main"><b>${esc(u.name)}</b><small>${esc(u.login)} · ${u.created}</small><label class="level-control">${t('level')}<select id="level-${u.id}"><option ${((u.level||'A1')==='A1')?'selected':''}>A1</option><option ${u.level==='A2'?'selected':''}>A2</option><option ${u.level==='B1'?'selected':''}>B1</option><option ${u.level==='B2'?'selected':''}>B2</option><option ${u.level==='C1'?'selected':''}>C1</option><option ${u.level==='C2'?'selected':''}>C2</option></select><button class="primary small-btn" onclick="changeLevel(${u.id})">${t('save')}</button></label></div><button class="ghost danger small-btn" onclick="deleteUser(${u.id})">${t('delete')}</button></div>`).join('')}
function changeLevel(id){const u=data.users.find(x=>x.id===id);const select=$(`#level-${id}`);if(!u||!select)return;u.level=select.value;save(data);renderUsers();}
function deleteUser(id){if(!confirm('Осы аккаунтты өшіресіз бе?'))return;data.users=data.users.filter(u=>u.id!==id);delete data.progress[id];save(data);renderAdmin()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function getProg(){const p=data.progress[current.user.id]||{done:[],xp:0};if(!Array.isArray(p.done))p.done=[];if(!Number.isFinite(p.xp))p.xp=0;return p}
function putProg(p){data.progress[current.user.id]=p;save(data)}
function showStudent(){ $('#loginView').classList.add('hidden');$('#adminView').classList.add('hidden');$('#studentView').classList.remove('hidden');renderStudent()}
function getStudentLessons(){return lessons.filter(l=>l.level===(current.user.level||'A1'))}
function renderStudent(){
 const studentLessons=getStudentLessons(),p=getProg(),done=p.done.filter(id=>studentLessons.some(l=>l.id===id)).length,percent=Math.round(done/Math.max(1,studentLessons.length)*100),pages=Math.ceil(studentLessons.length/LESSONS_PER_PAGE);
 lessonPage=Math.min(lessonPage,Math.max(0,pages-1));
 const visible=studentLessons.slice(lessonPage*LESSONS_PER_PAGE,(lessonPage+1)*LESSONS_PER_PAGE);
 $('#studentView').innerHTML=header('STUDENT SPACE')+
 `<div class="panel welcome"><div class="eyebrow">${t('goal')}</div><h1>Сәлем, ${esc(current.user.name)}! 👋</h1><p class="level-badge">${t('currentLevel')}: <b>${esc(current.user.level||'A1')}</b></p><p>Кішкентай қадам — үлкен нәтиже. Бүгін де ағылшын үйрен!</p>
 <div class="stats"><div class="stat"><strong>${p.xp}</strong><span>⭐ XP</span></div><div class="stat"><strong>${done}/${studentLessons.length}</strong><span>САБАҚ</span></div><div class="stat"><strong>${percent}%</strong><span>ПРОГРЕСС</span></div></div><div class="bar"><i style="width:${percent}%"></i></div></div>
 <div class="row"><h2 class="section-title">${t('lessons')} · ${studentLessons.length.toLocaleString('en-US')}</h2><button class="ghost" onclick="showVocabulary()">${t('vocab')} ↗</button></div>
 <div class="grid">${visible.map(l=>`<div class="lesson"><div class="tag">${l.level} · LESSON ${l.id}</div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p><div class="row"><span class="muted small">${p.done.includes(l.id)?'✓ '+t('done'):'5–10 минут'}</span><button class="primary small-btn" onclick="openLesson(${l.id})">${p.done.includes(l.id)?t('repeat'):t('start')} →</button></div></div>`).join('')}</div>
 <div class="lesson-pagination"><button class="ghost" onclick="changeLessonPage(-1)" ${lessonPage===0?'disabled':''}>← Алдыңғы</button><span>${pages?lessonPage+1:0} / ${pages}</span><button class="ghost" onclick="changeLessonPage(1)" ${lessonPage>=pages-1?'disabled':''}>Келесі →</button></div>`;
}
function changeLessonPage(delta){const total=getStudentLessons().length;lessonPage=Math.max(0,Math.min(Math.ceil(total/LESSONS_PER_PAGE)-1,lessonPage+delta));renderStudent();}

function openLesson(id){
 const l=getStudentLessons().find(x=>x.id===id);if(!l)return;
 let idx=0,correct=0;const root=$('#studentView');
 root.innerHTML=header('LESSON')+`<div class="quiz"><button class="ghost back" onclick="renderStudent()">${t('back')}</button><div class="panel">
 <div class="eyebrow">${l.level} · LESSON ${l.id}</div><h1>${esc(l.title)}</h1><p class="muted">${esc(l.desc)}</p>
 <div class="lesson-block"><h2 class="section-title">🎯 Сабақ мақсаты</h2><p>${esc(l.lessonGoal||'')}</p></div>
 <div class="lesson-block"><h2 class="section-title">📘 Грамматика: ${esc(l.focus||'Қайталау')}</h2><p>${esc(l.grammar||'')}</p><p>${esc(l.grammarTip||'')}</p><div class="word"><b>Example</b><span>${esc(l.example||'')}</span></div></div>
 <div class="lesson-block"><h2 class="section-title">📚 Жаңа сөздер</h2>${l.words.map(w=>`<div class="word"><b>${esc(w[0].trim())}</b><span>${esc(w[1])}</span></div>`).join('')}</div>
 <div class="lesson-block"><h2 class="section-title">🗣️ Сөйлеу жаттығуы</h2><p>${esc(l.speakingTask||'')}</p><h2 class="section-title">✍️ Жазу жаттығуы</h2><p>${esc(l.writingTask||'')}</p></div>
 <div class="lesson-block"><h2 class="section-title">🧠 Практикалық тапсырмалар</h2><p class="muted">5 түрлі тапсырма · әрқайсысына бір дұрыс жауап</p><div id="quizArea"></div></div>
 </div></div>`;
 showQuestion();
 function showQuestion(){
  const area=$('#quizArea');
  if(idx>=l.q.length){const p=getProg(),first=!p.done.includes(id);if(first){p.done.push(id);p.xp+=correct*10+20;putProg(p)}area.innerHTML=`<h2>${correct}/${l.q.length} дұрыс!</h2><p class="muted">Сабақ аяқталды. ${first?'20 XP + дұрыс жауаптар үшін XP қосылды.':'Қайталау аяқталды.'}</p><button class="primary wide" onclick="renderStudent()">Жалғастыру →</button>`;return}
  const q=l.q[idx];
  area.innerHTML=`<div class="muted small">${esc(q.label||'ТАПСЫРМА')} · ${idx+1}/${l.q.length}</div>${q.passage?`<div class="reading-box"><b>📖 Reading</b><p>${esc(q.passage)}</p></div>`:''}${q.dialogue?`<div class="reading-box"><b>💬 Dialogue</b><p>${esc(q.dialogue).replace(/\n/g,'<br>')}</p></div>`:''}<h3>${esc(q.prompt)}</h3>${q.options.map(a=>`<button class="choice">${esc(a)}</button>`).join('')}`;
  [...area.querySelectorAll('.choice')].forEach(b=>b.onclick=()=>{const good=b.textContent===q.answer;if(good)correct++;b.classList.add(good?'correct':'wrong');[...area.querySelectorAll('button')].forEach(x=>x.disabled=true);setTimeout(()=>{idx++;showQuestion()},650)});
 }
}
function showVocabulary(){const all=getStudentLessons().flatMap(l=>l.words);$('#studentView').innerHTML=header('VOCABULARY')+`<button class="ghost back" onclick="renderStudent()">← Артқа</button><div class="panel"><h1>📖 Сөздік</h1><input id="wordSearch" placeholder="Сөзді іздеу..."><div id="wordList">${all.map(w=>`<div class="word"><b>${esc(w[0].trim())}</b><span>${esc(w[1])}</span></div>`).join('')}</div></div>`;$('#wordSearch').oninput=e=>{const q=e.target.value.toLowerCase();$('#wordList').innerHTML=all.filter(w=>(w[0]+w[1]).toLowerCase().includes(q)).map(w=>`<div class="word"><b>${esc(w[0].trim())}</b><span>${esc(w[1])}</span></div>`).join('')||'<div class="empty">Сөз табылмады.</div>'}}
