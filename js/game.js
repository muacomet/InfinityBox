'use strict';

// ─────────────────────────────────────────
//  상수
// ─────────────────────────────────────────
const BOX_COUNT    = 10;
const BOX_UP_NUM   = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const BOX_TRUE_NUM = [3,  4,  5,  6,  7,  8,  9, 10, 11, 12];

const BOX_NAMES = [
  '허름한 상자', '빨간나무 상자', '철 상자', '금 상자', '보석 상자',
  '혼돈의 상자', '에메랄드 상자', '얼음 상자', '물 상자', '무지개 상자'
];

const BOX_TEXTS = [
  '허름한 상자가 나왔습니다!!', '빨간 나무상자가 나왔습니다!!',
  '철 상자가 나왔습니다!!',    '금 상자가 나왔습니다!!',
  '보석상자가 나왔습니다!!',   '혼돈의 상자가 나왔습니다!!',
  '에메랄드상자가 나왔습니다!!','얼음상자가 나왔습니다!!',
  '물상자가 나왔습니다!!',     '무지개상자가 나왔습니다!!'
];

// 성공 팝업 데이터 (index = 새로 얻은 상자 번호)
const SUCCESS_DATA = [
  null,
  { head: '빨간나무 상자 획득!\n지금 기분이 어떠신가요 ?',
    btns: ['- 너무 신나! 친구들에게 자랑해야지.','- 이제 겨우 한 발자국 나아갔군.','- 아직 한참 멀었어.'],
    answer: 1 },
  { head: '철 상자 획득!\n너무 무겁진 않으신가요 ?',
    btns: ['- 내가 견뎌내야 할 무게인걸.','- 너무 무거워서 못 열겠어.','- 평소에 운동을 해서 괜찮아.'],
    answer: 3 },
  { head: '금 상자 획득!\n상자만 팔아도 비싸겠는걸요.',
    btns: ['- 그래. 상자를 팔아야겠어!','- 비상금으로 가지고 있어야지.','- 앞으로 나아가기 위한 수단일 뿐이야.'],
    answer: 3 },
  { head: '보석 상자 획득!\n상자에 보관할 보석이 있으신가요',
    btns: ['- 지금 나 놀리는 거야?','- 가끔 꺼내보는 보석이 있긴 해.','- 모아둔 보석이 없어.','- 보석은 내가 들고 다녀야 안심돼.'],
    answer: 2 },
  { head: '혼돈의 상자 획득!\n처음으로 돌아가면 어쩌죠 ?',
    btns: ['- 다시 오면 되지.','- 게임 그만 해야지.','- 그것 참 걱정이네.'],
    answer: 1 },
  { head: '에메랄드 상자 획득!\n여기까지 오시다니 대단해요!!',
    btns: ['- 운이 좋았어.','- 많이 노력했지.','- 내가 이런 사람이야!','- 감사합니다.'],
    answer: 4 },
  { head: '얼음 상자 획득!\n차가우신가요 ?',
    btns: ['- 영하 10도는 되는 거 같아.','- 시원한데?','- 참을만 해.','- 안차가워.'],
    answer: 4 },
  { head: '물 상자 획득!\n물 온도가 몇도 일까요?',
    btns: ['- 영하 24도','- 0도','- 1도','- 100도','- 1000도'],
    answer: 2 },
  { head: '무지개 상자 획득!\n꿈이 있으신가요',
    btns: ['- 아니.','- 응!','- 모르겠어'],
    answer: 2 },
];

// 실패 팝업 데이터
const FAIL_DATA = [
  { head: '힘내세요! 기회는 다시 온답니다.', btns: ['- 좋았어! 열심히 해보자!','- 운이 없는 세상, 어떻게 이겨내.','- 기회는 놓쳤어... 인생 망했네.'] },
  { head: '여기서 포기하는 건 아니시죠?',   btns: ['- 포기하지 않아!','- 힘들어 쉬어갈래.','- 포기할래.'] },
  { head: '힘드세요??',                      btns: ['- 응... 힘드네.','- 남들도 다 힘들어.','- 내가 제일 힘들어.'] },
  { head: '실패할 수도 있죠.',               btns: ['- 성공은 언제 해?','- 하루 이틀 이여야지.','- 실패만 해서 문제야.'] },
  { head: '위로가 필요하시군요.',            btns: ['- 어떻게 알았지??','- 이야기 할 친구도 없어...','- 그런 거 필요 없어.'] },
  { head: '생각이 너무 많아 보여요.',        btns: ['- 고뇌하는 중이야.','- 신경쓸 게 많네.','- 어쩌라고!'] },
  { head: '끝이 얼마 안남았어요!!',          btns: ['- 초심을 잃지 않아야지!','- 지금도 충분히 많이 왔어.','- 안해!! 안할꺼야.'] },
  { head: '몇 번이나 강화실패 하셨나요?',    btns: ['- 많이','- 적당히','- 조금'] },
  { head: '다 왔어요!!',                     btns: ['- 한 발자국만 더 나아가자!!','- 쉬면서 재정비를 해야지.','- 다 오긴 뭘 다와... 코앞에서 실패했는데.'] },
  { head: '물상자로 돌아갑니다.',            btns: ['- 아... 정말 다됬는데...','- 이걸 실패해??','- ㅋ'] },
];

// 테마 엔딩 (isEnding=true 일 때 실패 시)
const THEME_ENDINGS = [
  null,
  { title: '반복되는 일상', body: '비슷한 일상이 반복되는 하루하루가\n지루하신가요? 그 일상 속에도 재밌\n고 신나는 일들이 많은걸요.\n.\n..\n…\n아닌가요 ?' },
  { title: '건강',          body: '평소에 체력을 길러놔야 하고 싶은 \n일을 할 수 있어요. 무리하지 않고,\n포기하지 않을 수 있죠.\n.\n..\n…\n아프지마' },
  { title: '돈',            body: '돈을 위해 살았어. 더 많은걸 원했\n어. 떠나는 돈을 보며 같이 있으려고\n한 없이 뒤쫒기만 했네.\n.\n..\n…\n지치고 피곤한걸..' },
  { title: '친구',          body: '날 이해해주는 사람은 없다고, 항상\n혼자라고 생각했어. 착각 이였지.\n.\n..\n…\n언제나 옆에 있었는데..' },
  { title: '걱정',          body: '지금 걱정하는 일의 최악의 상황을\n상상해보세요. 그게 실제로 일어날\n거에요. 많이 심각한가요?\n.\n..\n그것 참 걱정이군요…' },
  { title: '명예',          body: '에메랄드 상자까지 획득하다니 놀\n랍군요! 얼마나 많은 클릭을 했을지\n상상이 안가는 걸요.\n.\n..\n…\n그럼 이만...' },
  { title: '웃음',          body: '웃지 않는 얼굴이 너무 차가워 보여\n요. 정말 즐거워서 행복하게 웃어본\n적이 언제이신가요?\n.\n..\n…\n/) ^ -^ /)' },
  { title: '사랑',          body: '뜨거운 사랑도 차가운 사랑도 좋네\n요. 사랑하고 있다는 것 자체가.\n.\n..\n...\n사랑하세요.' },
  { title: '꿈',            body: '꿈이 있어도, 꿈이 없어도 좋아요.\n하고 싶은 일을 하세요!\n하고 싶은 일이 없다면 하기 싫은\n일 말고 전부 해보세요.\n.\n..\n…\n응원할게요' },
];

// ─────────────────────────────────────────
//  게임 상태
// ─────────────────────────────────────────
const state = {
  myBoxNum:      0,
  boxTouchNum:   0,
  boxUpTouchNum: 0,
  boxFailNum:    0,
  isEnding:      false,
  boxGetBool:    new Array(BOX_COUNT).fill(0),
  locked:        false,
};

// ─────────────────────────────────────────
//  DOM 참조
// ─────────────────────────────────────────
const $ = id => document.getElementById(id);
const elMainBox          = $('main-box');
const elBoxWrapper       = $('box-wrapper');
const elTouchCount       = $('touch-count');
const elFailCount        = $('fail-count');
const elFlyContainer     = $('fly-container');
const elFloatContainer   = $('float-container');
const elParticleCanvas   = $('particle-canvas');
const elPopupOverlay     = $('popup-overlay');
const elGetView          = $('get-view');
const elBoxResult        = $('box-result');
const elEndingImgWrap    = $('ending-image-wrap');
const elEndingImg        = $('ending-image');
const elEndingHead       = $('ending-head');
const elEndingBody       = $('ending-body');
const elHeadText         = $('head-text');
const elBtnGroup         = $('btn-group');
const elCollectionBtn    = $('collection-btn');
const elCollectionOverlay= $('collection-overlay');
const elCollectionGrid   = $('collection-grid');
const elCollectionClose  = $('collection-close');

// ─────────────────────────────────────────
//  팝업 선택 콜백 (이벤트 위임)
// ─────────────────────────────────────────
let _popupHandler = null; // (btnIndex: number) => void

elBtnGroup.addEventListener('click', e => {
  const btn = e.target.closest('.choice-btn');
  if (!btn || !_popupHandler) return;
  const idx = parseInt(btn.dataset.idx);
  _popupHandler(idx);
});

// ─────────────────────────────────────────
//  오디오
// ─────────────────────────────────────────
function makeAudio(src, loop, vol) {
  const a = new Audio(src);
  a.loop   = loop;
  a.volume = vol;
  return a;
}
const audio = {
  main:   makeAudio('assets/sounds/main_bgm.mp3',   true,  0.5),
  win:    makeAudio('assets/sounds/win_bgm.mp3',    false, 0.7),
  lose:   makeAudio('assets/sounds/lose_bgm.mp3',   false, 0.7),
  ending: makeAudio('assets/sounds/ending_bgm.mp3', false, 0.7),
  open:   makeAudio('assets/sounds/open.wav',        false, 0.4),
};

function stopAll() { Object.values(audio).forEach(a => { a.pause(); a.currentTime = 0; }); }
function playBgm(key) { stopAll(); audio[key].play().catch(() => {}); }
function playSfx(key) { const a = audio[key]; a.currentTime = 0; a.play().catch(() => {}); }

// ─────────────────────────────────────────
//  localStorage 저장/로드
// ─────────────────────────────────────────
function saveState() {
  localStorage.setItem('ib_box',    state.myBoxNum);
  localStorage.setItem('ib_touch',  state.boxTouchNum);
  localStorage.setItem('ib_fail',   state.boxFailNum);
  localStorage.setItem('ib_ending', state.isEnding ? '1' : '0');
  localStorage.setItem('ib_got',    state.boxGetBool.join(','));
}

function loadState() {
  const n = localStorage.getItem('ib_box');
  const t = localStorage.getItem('ib_touch');
  const f = localStorage.getItem('ib_fail');
  const e = localStorage.getItem('ib_ending');
  const g = localStorage.getItem('ib_got');
  if (n) state.myBoxNum    = +n;
  if (t) state.boxTouchNum = +t;
  if (f) state.boxFailNum  = +f;
  if (e) state.isEnding    = e === '1';
  if (g) g.split(',').forEach((v, i) => { if (i < BOX_COUNT) state.boxGetBool[i] = +v; });
}

// ─────────────────────────────────────────
//  UI 헬퍼
// ─────────────────────────────────────────
function updateHud() {
  elTouchCount.textContent = `${state.boxTouchNum}번째 상자`;
  elFailCount.textContent  = `${state.boxFailNum}번째 강화실패`;
}

function updateMainBox(open = false) {
  const n = state.myBoxNum + 1;
  elMainBox.src = open
    ? `assets/sprites/box/box${n}_${n}.png`
    : `assets/sprites/box/box${n}.png`;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─────────────────────────────────────────
//  시각 효과
// ─────────────────────────────────────────
function spawnFlyBox() {
  const img = document.createElement('img');
  img.className = 'fly-box';
  img.src = `assets/sprites/box/box${state.myBoxNum + 1}.png`;
  img.alt = '';
  const dirs = ['fly-left','fly-up','fly-right'];
  img.classList.add(dirs[Math.floor(Math.random() * 3)]);
  elFlyContainer.appendChild(img);
  img.addEventListener('animationend', () => img.remove(), { once: true });
}

function spawnFloatText(text) {
  const el = document.createElement('div');
  el.className   = 'float-text';
  el.textContent = text;
  elFloatContainer.appendChild(el);
  el.addEventListener('animationend', () => el.remove(), { once: true });
}

// 파티클
const ctx = elParticleCanvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  elParticleCanvas.width  = window.innerWidth;
  elParticleCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnParticles(x, y, count = 18) {
  const colors = ['#ffd700','#ff6b6b','#6bffb8','#6bd0ff','#ff6bdf'];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      alpha: 1,
      radius: 3 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}
(function loop() {
  ctx.clearRect(0, 0, elParticleCanvas.width, elParticleCanvas.height);
  particles = particles.filter(p => p.alpha > 0.01);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.alpha -= 0.022;
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
})();

// 상자 열기 (1초 후 닫힘)
async function boxOpenEffect() {
  updateMainBox(true);
  await sleep(1000);
  updateMainBox(false);
}

// 강화 깜빡임
async function boxBlinkEffect() {
  for (let i = 0; i < 10; i++) {
    elMainBox.style.opacity = i % 2 === 0 ? '0.3' : '0.9';
    await sleep(300);
  }
  elMainBox.style.opacity = '1';
}

// ─────────────────────────────────────────
//  팝업 유틸
// ─────────────────────────────────────────
function clearPopup() {
  elGetView.classList.add('hidden');
  elEndingImgWrap.classList.add('hidden');
  document.getElementById('question-wrap').classList.remove('hidden');
  elHeadText.textContent = '';
  elBoxResult.style.filter = '';
  renderBtns([]);
  _popupHandler = null;
}

function renderBtns(labels) {
  elBtnGroup.innerHTML = '';
  labels.forEach((label, i) => {
    const btn = document.createElement('button');
    btn.className      = 'choice-btn';
    btn.dataset.idx    = i + 1;
    btn.textContent    = label;
    elBtnGroup.appendChild(btn);
  });
}

function openPopup()  { elPopupOverlay.classList.remove('hidden'); }
function closePopup() { elPopupOverlay.classList.add('hidden'); clearPopup(); }

// ─────────────────────────────────────────
//  팝업 시스템
// ─────────────────────────────────────────
function showSuccessPopup(boxNum) {
  return new Promise(resolve => {
    clearPopup();
    openPopup();

    const data = SUCCESS_DATA[boxNum];
    if (!data) { closePopup(); resolve(false); return; }

    // 획득 이미지 (닫힌 상자로 표시)
    elGetView.classList.remove('hidden');
    elBoxResult.src = `assets/sprites/box/box${boxNum}.png`;
    elBoxResult.style.filter = '';

    // 질문
    elHeadText.textContent = data.head;
    renderBtns(data.btns);
    playBgm('win');

    _popupHandler = idx => {
      const correct = idx === data.answer;
      // 정답/오답 표시
      elBtnGroup.querySelectorAll('.choice-btn').forEach(b => {
        b.classList.add(+b.dataset.idx === data.answer ? 'correct' : 'wrong');
        b.style.pointerEvents = 'none';
      });
      setTimeout(() => {
        closePopup();
        playBgm('main');
        resolve(correct);
      }, 1200);
      _popupHandler = null;
    };
  });
}

function showFailPopup(boxNum) {
  return new Promise(resolve => {
    clearPopup();
    openPopup();

    const data = FAIL_DATA[boxNum];

    // 다음 상자 미리보기 (회색)
    const previewIdx = Math.min(boxNum + 1, BOX_COUNT - 1) + 1;
    elGetView.classList.remove('hidden');
    elBoxResult.src          = `assets/sprites/box/box${previewIdx}.png`;
    elBoxResult.style.filter = 'grayscale(1) brightness(0.45)';

    elHeadText.textContent = data.head;
    renderBtns(data.btns);
    playBgm('lose');

    _popupHandler = () => {
      closePopup();
      playBgm('main');
      resolve();
      _popupHandler = null;
    };
  });
}

function showThemeEnding(boxNum) {
  return new Promise(resolve => {
    clearPopup();
    openPopup();

    const theme = THEME_ENDINGS[boxNum];
    elEndingImgWrap.classList.remove('hidden');
    document.getElementById('question-wrap').classList.add('hidden');
    elEndingImg.src         = `assets/sprites/endings/${boxNum + 1}_Ending.jpg`;
    elEndingHead.textContent = theme.title;
    elEndingBody.textContent = theme.body;
    playBgm('ending');

    setTimeout(() => {
      closePopup();
      resolve();
    }, 8000);
  });
}

// ─────────────────────────────────────────
//  강화 시도
// ─────────────────────────────────────────
async function tryUpgrade(cx, cy) {
  const roll      = Math.floor(Math.random() * (BOX_TRUE_NUM[state.myBoxNum] + 1));
  const isSuccess = roll === BOX_TRUE_NUM[state.myBoxNum];

  if (isSuccess) {
    if (state.myBoxNum === BOX_COUNT - 1) {
      // 이미 최고 단계 → 진 엔딩 (테마 엔딩 중 마지막)
      state.isEnding = true;
      await showThemeEnding(state.myBoxNum);
      state.myBoxNum = 0;
      state.isEnding = false;
      updateMainBox(false);
    } else {
      state.myBoxNum++;
      state.boxGetBool[state.myBoxNum] = 1;
      spawnParticles(cx, cy, 40);
      elMainBox.classList.add('upgrade-flash');
      elMainBox.addEventListener('animationend',
        () => elMainBox.classList.remove('upgrade-flash'), { once: true });
      updateMainBox(false);
      updateCollectionGrid();

      const answeredCorrectly = await showSuccessPopup(state.myBoxNum);
      if (!answeredCorrectly) state.isEnding = true;
      if (state.myBoxNum === BOX_COUNT - 1) state.isEnding = true;
    }
  } else {
    state.boxFailNum++;
    updateHud();

    if (state.isEnding && THEME_ENDINGS[state.myBoxNum]) {
      // 테마 엔딩 연출 후 처음으로
      await showThemeEnding(state.myBoxNum);
      state.myBoxNum = 0;
      state.isEnding = false;
      updateMainBox(false);
    } else {
      // 일반 실패
      if (state.myBoxNum === BOX_COUNT - 1) {
        // 9단계 실패 → 8단계로
        state.myBoxNum = BOX_COUNT - 2;
        updateMainBox(false);
      }
      await showFailPopup(state.myBoxNum);
    }
  }

  saveState();
}

// ─────────────────────────────────────────
//  메인 클릭 핸들러
// ─────────────────────────────────────────
async function onBoxClick() {
  if (state.locked) return;

  state.boxTouchNum++;
  state.boxUpTouchNum++;
  updateHud();
  playSfx('open');

  const rect = elBoxWrapper.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;

  spawnFlyBox();
  spawnFloatText(BOX_TEXTS[state.myBoxNum]);
  spawnParticles(cx, cy, 10);
  boxOpenEffect(); // await 없이 병렬 실행

  if (state.boxUpTouchNum >= BOX_UP_NUM[state.myBoxNum]) {
    state.boxUpTouchNum = 0;

    // 50% 확률로 강화 시도
    const ran = Math.floor(Math.random() * 6);
    if (ran === 1 || ran === 3 || ran === 5) {
      saveState();
      return;
    }

    state.locked = true;
    await boxBlinkEffect();
    await tryUpgrade(cx, cy);
    state.locked = false;
  }

  saveState();
}

// ─────────────────────────────────────────
//  도감
// ─────────────────────────────────────────
function buildCollectionGrid() {
  elCollectionGrid.innerHTML = '';
  for (let i = 1; i < BOX_COUNT; i++) {
    const unlocked = state.boxGetBool[i] === 1;
    const item = document.createElement('div');
    item.className    = `collection-item${unlocked ? ' unlocked' : ''}`;
    item.dataset.idx  = i;

    const img = document.createElement('img');
    img.src = `assets/sprites/box/box${i + 1}.png`;
    img.alt = BOX_NAMES[i];
    if (!unlocked) img.classList.add('locked');

    const label = document.createElement('span');
    label.textContent = unlocked ? BOX_NAMES[i] : '???';

    item.appendChild(img);
    item.appendChild(label);
    elCollectionGrid.appendChild(item);
  }
}

function updateCollectionGrid() {
  elCollectionGrid.querySelectorAll('.collection-item').forEach(item => {
    const i = +item.dataset.idx;
    if (state.boxGetBool[i] !== 1) return;
    item.classList.add('unlocked');
    item.querySelector('img').classList.remove('locked');
    item.querySelector('span').textContent = BOX_NAMES[i];
  });
}

// ─────────────────────────────────────────
//  이벤트 바인딩
// ─────────────────────────────────────────
elBoxWrapper.addEventListener('click', onBoxClick);
elBoxWrapper.addEventListener('touchstart', e => { e.preventDefault(); onBoxClick(); }, { passive: false });

elCollectionBtn.addEventListener('click', () => elCollectionOverlay.classList.remove('hidden'));
elCollectionClose.addEventListener('click', () => elCollectionOverlay.classList.add('hidden'));
elCollectionOverlay.addEventListener('click', e => {
  if (e.target === elCollectionOverlay) elCollectionOverlay.classList.add('hidden');
});

// 첫 상호작용 시 BGM 시작 (자동재생 정책 대응)
function startBgm() {
  if (audio.main.paused) audio.main.play().catch(() => {});
}
document.addEventListener('click',      startBgm, { once: true });
document.addEventListener('touchstart', startBgm, { once: true });

// ─────────────────────────────────────────
//  초기화
// ─────────────────────────────────────────
function init() {
  loadState();
  // 현재 레벨까지 도감 자동 등록
  for (let i = 1; i <= state.myBoxNum; i++) state.boxGetBool[i] = 1;
  updateHud();
  updateMainBox(false);
  buildCollectionGrid();
}

init();
