const missions = [
  { icon: '◎', title: '良率與品質', lead: '先找出最讓你在意的製造結果。', scenario: '請以目前最常發生、也最影響營運的情況作答。', question: '你的工廠最急迫的痛點是？', answers: [
    ['產品良率低、重工或報廢偏高', 'aoi'], ['設備突發停機，影響交期', 'predict'], ['急單與插單頻繁，排程總是重來', 'schedule'], ['能源成本高，難掌握耗能原因', 'energy'] ] },
  { icon: '◈', title: '現場如何發現問題？', lead: '辨識方式決定最適合的 AI 技術路徑。', scenario: '想想問題通常在哪一個環節才被發現。', question: '品質或異常目前主要怎麼被發現？', answers: [
    ['大量依賴人眼檢測，判定標準不易一致', 'aoi'], ['靠老師傅聽聲音、看數據或巡檢經驗', 'predict'], ['等到成品檢驗或客訴才知道', 'aoi'], ['機台有警報，但缺少原因與預警分析', 'predict'] ] },
  { icon: '⌁', title: '資料現況', lead: '了解可用資料，才能讓第一個專案更快落地。', scenario: '不需要資料完美；請選最接近現況的描述。', question: '現場資料目前的樣子是？', answers: [
    ['已有產品影像或可加裝相機蒐集影像', 'aoi'], ['已有機台感測、稼動或維修紀錄', 'predict'], ['MES／ERP 有訂單、工時、庫存等資料', 'schedule'], ['有電表、空壓或能源管理資料', 'energy'] ] },
  { icon: '↻', title: '影響範圍', lead: '選擇最常造成等待、損失或壓力的場景。', scenario: '從下列情況中挑出最符合現場的一項。', question: '哪種狀況最常拖慢你的產線？', answers: [
    ['瑕疵判讀慢，產線要等人員確認', 'aoi'], ['故障來得突然，維修與備料來不及', 'predict'], ['人員花許多時間人工排程、追料與催交期', 'schedule'], ['尖離峰或空壓設備運轉方式難以最佳化', 'energy'] ] },
  { icon: '✦', title: '優先目標', lead: '好的第一個 AI 專案，要能清楚量化成果。', scenario: '請選擇未來 3 到 6 個月最希望改善的 KPI。', question: '你最想優先看到哪個成果？', answers: [
    ['降低漏檢、報廢與客訴', 'aoi'], ['降低非預期停機與維修成本', 'predict'], ['提升準時交貨與設備稼動率', 'schedule'], ['降低單位產品能耗與電費', 'energy'] ] },
  { icon: '⚑', title: '導入起點', lead: '最後一步，選出最容易開始驗證的場域。', scenario: '從一條產線、一台設備或一個明確流程開始，最容易做出 PoC 成果。', question: '目前最適合當作試點的是？', answers: [
    ['有固定缺陷類型、檢測量大的產品工站', 'aoi'], ['一台關鍵瓶頸設備或常故障設備', 'predict'], ['一組常變動的訂單與產線排程流程', 'schedule'], ['一套高耗能的空壓、空調或設備系統', 'energy'] ] }
];

const recommendations = {
  aoi: { island: 'AOI 瑕疵檢測島', icon: '◈', tag: 'AI 視覺品檢', copy: '你的回答顯示：品質與人工檢測是最值得優先處理的關卡。建議先在單一高檢測量工站導入 AOI，建立瑕疵影像、判定規則與製程回饋閉環。', steps: ['選定一個高頻檢測工站', '蒐集正常品與瑕疵品影像', '以漏檢率、判定時間驗證 PoC'] },
  predict: { island: '設備預知保養島', icon: '♥', tag: '設備預警', copy: '你的回答集中在設備異常與非預期停機。建議從一台關鍵設備的感測、警報及維修資料開始，建立故障預警與維護建議。', steps: ['鎖定一台瓶頸設備', '整理感測與維修紀錄', '以停機時數驗證 PoC'] },
  schedule: { island: '智慧排程島', icon: '↻', tag: 'AI 智慧排程', copy: '你的主要瓶頸在交期、插單與資源協調。建議先串接訂單、產能與工時資料，讓 AI 產生可比較的排程方案。', steps: ['選擇一個產品族群或產線', '整理訂單、工時與設備限制', '以準交率與換線時間驗證 PoC'] },
  energy: { island: '能源最佳化島', icon: '✦', tag: 'AI 能源管理', copy: '你的現場最適合從能源資料找出立即可改善的地方。建議先鎖定空壓、空調或高耗能設備，找出耗能與產能的關聯。', steps: ['選定一套高耗能系統', '串接電表、運轉與產量資料', '以單位產品能耗驗證 PoC'] }
};

const state = { index: 0, busy: false, scores: { aoi: 0, predict: 0, schedule: 0, energy: 0 }, selections: [] };
const panel = document.querySelector('#missionPanel');
const feedback = document.querySelector('#feedback');
function renderMission() {
  const mission = missions[state.index];
  document.querySelector('#panelNumber').textContent = `痛點診斷 ${String(state.index + 1).padStart(2, '0')} / 06`;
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
  if (state.busy) return;
  state.busy = true;
  const mission = missions[state.index];
  const [answer, key] = mission.answers[index];
  button.classList.add('correct');
  panel.querySelectorAll('.choice').forEach(choice => choice.disabled = true);
  feedback.textContent = '已記錄，正在整理你的 AI 導入路徑…';
  state.scores[key] += state.index === 0 ? 2 : 1; state.selections.push(answer); updateWorld();
  setTimeout(() => { if (state.index === missions.length - 1) { panel.classList.remove('open'); showComplete(); } else { state.index += 1; state.busy = false; renderMission(); } }, 520);
}

function updateWorld() {
  const done = state.index + 1;
  document.querySelector('#meterFill').style.width = `${done / missions.length * 100}%`;
  document.querySelector('#meterLabel').textContent = `${done} / 6`;
  document.querySelector('.map-hint').textContent = done < 6 ? `已完成第 ${done} 關，下一關：${missions[done].title}` : '診斷完成，正在生成你的 AI 導入建議…';
}

function showComplete() {
  const key = Object.keys(state.scores).sort((a, b) => state.scores[b] - state.scores[a])[0];
  const result = recommendations[key];
  document.querySelector('.complete-card h2').innerHTML = `${result.icon} 你的第一站是<br>${result.island}`;
  document.querySelector('#pathText').textContent = result.tag;
  document.querySelector('#blueprint').innerHTML = result.steps.map(step => `<span>${step}</span>`).join('');
  document.querySelector('#completeCopy').textContent = result.copy;
  document.querySelector('#completeCard').classList.add('show'); document.querySelector('#completeCard').setAttribute('aria-hidden', 'false');
}
function resetGame() { window.location.hash = ''; window.location.reload(); }

document.querySelectorAll('.island').forEach(island => {
  const open = () => { if (!state.busy && !document.querySelector('#completeCard').classList.contains('show')) renderMission(); };
  island.addEventListener('click', open); island.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
});
document.querySelector('#startButton').addEventListener('click', () => { document.querySelector('#islandWorld').scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(renderMission, 520); });
document.querySelector('#closePanel').addEventListener('click', () => { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); });
document.querySelector('#restartButton').addEventListener('click', resetGame);
document.querySelector('#playAgain').addEventListener('click', resetGame);
