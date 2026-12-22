const missions = {
  data: { number: '01', icon: '⌁', title: '資料燈塔島', lead: 'AI 導入的第一步，不是買模型，而是讓現場資料說話。', scenario: '產線機台、MES 與人工紀錄各自獨立，主管每天仍靠 Excel 拼湊昨天的產能。', question: '你會優先做哪一件事？', answers: ['建立即時資料看板，串連設備、製程與品質訊號', '直接導入生成式 AI，請它幫忙寫每日報表', '要求每位同仁每天多填一份巡檢表'], correct: 0, done: '資料基座已點亮！AIxWARE 把分散訊號整理成可行動的洞察。', tag: '資料整合' },
  quality: { number: '02', icon: '◈', title: '品質守護島', lead: '讓 AI 成為經驗豐富、永不疲倦的現場夥伴。', scenario: '精密零件表面瑕疵細小又多變，人工目檢速度跟不上產線，漏檢成本很高。', question: '最適合的 AI 應用是？', answers: ['以影像辨識即時偵測瑕疵，將結果回饋製程', '只在出貨前抽檢，降低現場工作量', '收集更多紙本照片，月底再集中判讀'], correct: 0, done: '品質哨兵已上線！異常被更早發現，也讓經驗能被複製。', tag: '智慧品檢' },
  energy: { number: '03', icon: '✦', title: '永續能量島', lead: '當資料與 AI 連起來，最佳化可以每天發生。', scenario: '尖峰用電與空壓系統耗能居高不下，但產量、設備狀態與能源資料從未一起分析。', question: '你的下一步會是？', answers: ['用預測模型找出能耗關鍵因子，提出排程與節能建議', '全面關閉設備，從今天起壓低電費', '等到年度盤查時，再回頭估算能源問題'], correct: 0, done: '永續引擎已啟動！AI 協助把每度電用在最有價值的地方。', tag: '智慧決策' }
};

const state = { completed: [], tags: [] };
const panel = document.querySelector('#missionPanel');
const feedback = document.querySelector('#feedback');
let currentId = 'data';

function renderMission(id) {
  const mission = missions[id]; currentId = id;
  document.querySelector('#panelNumber').textContent = `MISSION ${mission.number}`;
  document.querySelector('#panelIcon').textContent = mission.icon;
  document.querySelector('#panelTitle').textContent = mission.title;
  document.querySelector('#panelLead').textContent = mission.lead;
  document.querySelector('#panelScenario').textContent = mission.scenario;
  document.querySelector('#panelQuestion').textContent = mission.question;
  feedback.textContent = '';
  const choices = document.querySelector('#choices'); choices.innerHTML = '';
  mission.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'choice'; button.type = 'button'; button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(index, button)); choices.append(button);
  });
  panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false');
}

function chooseAnswer(index, button) {
  const mission = missions[currentId];
  if (state.completed.includes(currentId)) return;
  if (index !== mission.correct) {
    button.classList.add('wrong'); feedback.textContent = '再想想：好的 AI 導入要能直接改善現場決策。'; return;
  }
  button.classList.add('correct');
  panel.querySelectorAll('.choice').forEach(choice => choice.disabled = true);
  feedback.textContent = mission.done;
  state.completed.push(currentId); state.tags.push(mission.tag); updateWorld(currentId);
  setTimeout(() => { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); if (state.completed.length === 3) showComplete(); }, 1400);
}

function updateWorld(id) {
  const island = document.querySelector(`[data-id="${id}"]`); island.classList.remove('unlocked'); island.classList.add('done'); island.querySelector('.lock')?.remove();
  const order = ['data', 'quality', 'energy']; const next = order[order.indexOf(id) + 1];
  if (next) { const nextIsland = document.querySelector(`[data-id="${next}"]`); nextIsland.classList.remove('locked'); nextIsland.classList.add('unlocked'); nextIsland.querySelector('.lock')?.remove(); }
  document.querySelector('#meterFill').style.width = `${state.completed.length / 3 * 100}%`;
  document.querySelector('#meterLabel').textContent = `${state.completed.length} / 3`;
  document.querySelector('.map-hint').textContent = next ? `新的島嶼已亮起：探索「${missions[next].title}」` : '所有島嶼已點亮，正在生成你的 AI 導入藍圖…';
}

function showComplete() {
  document.querySelector('#pathText').textContent = state.tags.join(' → ');
  document.querySelector('#blueprint').innerHTML = state.tags.map(tag => `<span>${tag}</span>`).join('');
  document.querySelector('#completeCard').classList.add('show'); document.querySelector('#completeCard').setAttribute('aria-hidden', 'false');
}
function resetGame() { window.location.hash = ''; window.location.reload(); }

document.querySelectorAll('.island').forEach(island => {
  const open = () => { if (!island.classList.contains('locked') && !island.classList.contains('done')) renderMission(island.dataset.id); };
  island.addEventListener('click', open); island.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
});
document.querySelector('#startButton').addEventListener('click', () => { document.querySelector('#islandWorld').scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => renderMission('data'), 520); });
document.querySelector('#closePanel').addEventListener('click', () => { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); });
document.querySelector('#restartButton').addEventListener('click', resetGame);
document.querySelector('#playAgain').addEventListener('click', resetGame);
