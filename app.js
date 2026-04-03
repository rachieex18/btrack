// --- State Management ---
let state = {
  activeWeek: 1,
  activeView: 'overview',
  completedDays: {}, // dayNumber: true/false
  notes: {}, // dayNumber: string
  certsEarned: {}, // certId: true/false
};

function loadState() {
  const saved = localStorage.getItem('aloo-tracker-state');
  if (saved) state = { ...state, ...JSON.parse(saved) };
}

function saveState() {
  localStorage.setItem('aloo-tracker-state', JSON.stringify(state));
  updateStats();
}

// --- Utils ---
const getDayNumber = (week, dayIndex) => (week - 1) * 7 + (dayIndex + 1);

function updateStats() {
  const completed = Object.values(state.completedDays).filter(Boolean).length;
  const totalDays = 504; // 18 months * 4 weeks * 7 days
  const percentage = Math.round((completed / totalDays) * 100);
  const streak = calculateStreak();

  document.getElementById('stat-completed').textContent = completed;
  document.getElementById('stat-streak').textContent = streak;
  document.getElementById('stat-percentage').textContent = percentage + '%';
  
  const megaFill = document.getElementById('mega-fill');
  if (megaFill) megaFill.style.width = percentage + '%';

  // Stats for the overview panel
  const ovCompleted = document.getElementById('ov-completed');
  if (ovCompleted) ovCompleted.textContent = completed;
  
  const ovWeeks = document.getElementById('ov-weeks');
  if (ovWeeks) {
    const doneWeeks = new Set();
    Object.keys(state.completedDays).filter(k => state.completedDays[k]).forEach(k => doneWeeks.add(Math.ceil(parseInt(k)/7)));
    ovWeeks.textContent = doneWeeks.size;
  }

  const ovHours = document.getElementById('ov-hours');
  if (ovHours) ovHours.textContent = completed * 6; // 6 hours per day

  renderHeatmap();
  renderSidebar();
}

function calculateStreak() {
  let streak = 0;
  // A real streak would use dates. For simplicity, we'll check the last X completed days in sequence from current day.
  // In a real app, you'd store timestamps.
  return Object.values(state.completedDays).filter(Boolean).length; // Placeholder
}

// --- Rendering ---
function renderSidebar() {
  const sidebar = document.getElementById('sidebar-weeks');
  if (!sidebar) return;
  
  let html = '';
  const { PHASES, WEEK_DATA } = window.trackerData;
  
  PHASES.forEach(phase => {
    html += `<div class="sidebar-label">${phase.name}</div>`;
    phase.weeks.forEach(wNum => {
      const data = WEEK_DATA[wNum];
      const doneInWeek = data.days.filter((_, i) => state.completedDays[getDayNumber(wNum, i)]).length;
      const statusClass = doneInWeek === 7 ? 'completed' : doneInWeek > 0 ? 'partial' : '';
      const activeClass = state.activeWeek === wNum ? 'active' : '';
      
      html += `
        <div class="week-link ${activeClass}" onclick="selectWeek(${wNum})">
          <div class="week-status-dot ${statusClass}"></div>
          Week ${wNum}
          <span style="margin-left: auto; font-size: 9px; opacity: 0.5;">${Math.round((doneInWeek/7)*100)}%</span>
        </div>`;
    });
  });
  
  sidebar.innerHTML = html;
}

function selectWeek(wNum) {
  state.activeWeek = wNum;
  state.activeView = 'tracker';
  render();
}

function renderHeatmap() {
  const container = document.getElementById('heatmap');
  if (!container) return;
  
  let html = '';
  // Show 540 cells (roughly 18 months)
  for (let d = 1; d <= 504; d++) {
    const isDone = state.completedDays[d];
    html += `<div class="heatmap-cell ${isDone ? 'level-3' : ''}" title="Day ${d}" onclick="selectWeek(${Math.ceil(d/7)})"></div>`;
  }
  container.innerHTML = html;
}

function renderDayTracker() {
  const container = document.getElementById('tracker-content');
  const { WEEK_DATA, PHASES } = window.trackerData;
  const week = WEEK_DATA[state.activeWeek];
  if (!week) return;

  const phase = PHASES.find(p => p.id === week.phase);

  let html = `
    <div class="week-info">
      <div class="phase-tag" style="background: ${phase.color}20; color: ${phase.color}">${week.month} · ${phase.name}</div>
      <h2 class="week-title">${week.title}</h2>
    </div>
    <div class="days-container">`;

  week.days.forEach((day, i) => {
    const dayNum = getDayNumber(state.activeWeek, i);
    const completed = !!state.completedDays[dayNum];
    const notes = state.notes[dayNum] || '';
    
    html += `
      <div class="day-card" id="day-${dayNum}">
        <div class="day-header" onclick="toggleDay(${dayNum})">
          <div class="checkbox-custom ${completed ? 'checked' : ''}" onclick="event.stopPropagation(); toggleDayStatus(${dayNum})"></div>
          <div class="day-label">${day.label}</div>
          <div class="day-meta">Day ${dayNum}</div>
        </div>
        <div class="day-content" id="day-content-${dayNum}">
          <div class="slots-grid">
            ${day.slots.map(s => `
              <div class="slot">
                <div class="slot-time">${s.time}</div>
                <div class="slot-tag tag-${s.tag}">${s.tag}</div>
                <div class="slot-title">${s.title}</div>
                <div class="slot-detail">${s.detail}</div>
              </div>
            `).join('')}
          </div>
          <textarea class="notes-field" placeholder="Notes for today..." onchange="updateNotes(${dayNum}, this.value)">${notes}</textarea>
        </div>
      </div>`;
  });

  html += '</div>';
  container.innerHTML = html;
}

function toggleDay(num) {
  const content = document.getElementById(`day-content-${num}`);
  content.classList.toggle('open');
}

function toggleDayStatus(num) {
  state.completedDays[num] = !state.completedDays[num];
  saveState();
  render();
}

function updateNotes(num, val) {
  state.notes[num] = val;
  saveState();
}

function renderCerts() {
  const container = document.getElementById('certs-grid');
  const { CERTS } = window.trackerData;
  
  container.innerHTML = CERTS.map(cert => {
    const earned = state.certsEarned[cert.id];
    return `
      <div class="card-elevated cert-card">
        <div class="cert-icon">${earned ? '🏆' : '🔒'}</div>
        <div class="card-title">${cert.when} · ${cert.phase.toUpperCase()}</div>
        <div class="day-label" style="margin-bottom: 12px;">${cert.name}</div>
        <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 20px;">${cert.why}</p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;">
          ${cert.topics.map(t => `<span class="slot-tag" style="background: var(--bg-surface-elevated); margin: 0;">${t}</span>`).join('')}
        </div>
        <div style="margin-top: auto; display: flex; gap: 12px;">
          <a href="${cert.link}" target="_blank" class="nav-tab" style="padding: 10px 0; font-size: 10px; border: none;">View Detail</a>
          <button class="nav-tab" style="padding: 10px 20px; font-size: 10px; background: ${earned ? 'var(--accent-green)20' : 'var(--bg-surface-hover)'}; color: ${earned ? 'var(--accent-green)' : 'var(--text-primary)'}; border: none; border-radius: 8px;" onclick="toggleCert('${cert.id}')">
            ${earned ? 'Earned ✓' : 'Mark Earned'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleCert(id) {
  state.certsEarned[id] = !state.certsEarned[id];
  saveState();
  renderCerts();
}

function render() {
  // Toggle panel visibility
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`view-${state.activeView}`).classList.add('active');
  
  // Toggle nav state
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('onclick').includes(state.activeView));
  });

  if (state.activeView === 'tracker') {
    renderDayTracker();
  } else if (state.activeView === 'certs') {
    renderCerts();
  }
}

function switchView(view) {
  state.activeView = view;
  render();
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateStats();
  renderSidebar();
  render();
});
