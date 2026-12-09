let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = null;
let moods = {};
let notes = {};
try { moods = JSON.parse(localStorage.getItem('moodCalendarMoods') || '{}'); } catch(e) { moods = {}; }
try { notes = JSON.parse(localStorage.getItem('moodCalendarNotes') || '{}'); } catch(e) { notes = {}; }
let theme = localStorage.getItem('moodCalendarTheme') || 'light';
if (theme === 'dark') document.body.classList.add('dark-theme');
const MOODS = ['happy','sad','neutral','excited','tired'];
function key(y,m,d){ return y + '-' + String(m+1).padStart(2,'0') + '-' + String(d).padStart(2,'0'); }
function save(){ localStorage.setItem('moodCalendarMoods', JSON.stringify(moods)); localStorage.setItem('moodCalendarNotes', JSON.stringify(notes)); }
function generateCalendar(){
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const daysInWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const calendar = document.getElementById('calendar');
  calendar.innerHTML = '';
  daysInWeek.forEach(day => { const el = document.createElement('div'); el.textContent = day; el.className = 'weekday'; calendar.appendChild(el); });
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  for (let i = 0; i < firstDayOfWeek; i++) { calendar.appendChild(document.createElement('div')); }
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const today = new Date();
  for (let i = 1; i <= daysInMonth; i++) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = i;
    el.className = 'day';
    const k = key(currentYear, currentMonth, i);
    el.dataset.date = k;
    if (moods[k]) el.classList.add(moods[k]);
    if (notes[k]) el.classList.add('has-note');
    if (k === selectedDate) el.classList.add('active');
    if (today.getFullYear() === currentYear && today.getMonth() === currentMonth && today.getDate() === i) el.classList.add('today');
    el.addEventListener('click', () => selectDay(k, el));
    calendar.appendChild(el);
  }
  document.getElementById('month-year').textContent = monthNames[currentMonth] + ' ' + currentYear;
  updateMoodStats();
}
function selectDay(k, el){
  selectedDate = k;
  document.querySelectorAll('.day').forEach(d => d.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('selected-day').textContent = 'Selected: ' + k + (moods[k] ? ' - ' + moods[k] : ' - no mood yet');
  document.querySelectorAll('input[name="mood"]').forEach(r => { r.checked = (r.value === moods[k]); });
  document.getElementById('mood-note').value = notes[k] || '';
  document.getElementById('note-display').textContent = notes[k] ? 'Note: ' + notes[k] : '';
}
function updateMoodStats(){
  const counts = {};
  Object.values(moods).forEach(m => { counts[m] = (counts[m] || 0) + 1; });
  const total = Object.keys(moods).length;
  const mostEl = document.getElementById('most-common-mood');
  const trendEl = document.getElementById('mood-trend');
  const countEl = document.getElementById('mood-count');
  const barsEl = document.getElementById('mood-bars');
  countEl.textContent = 'Days logged: ' + total;
  if (total === 0) {
    mostEl.textContent = 'Most common mood: -';
    trendEl.textContent = 'Mood trend: -';
    barsEl.innerHTML = '';
    return;
  }
  const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]);
  mostEl.textContent = 'Most common mood: ' + sorted[0][0] + ' (' + sorted[0][1] + ' days)';
  trendEl.textContent = 'Mood trend: ' + sorted.map(([m,c]) => m + ' ' + c).join(', ');
  barsEl.innerHTML = sorted.map(([m,c]) => '<div class="bar-row"><span>' + m + '</span><div class="bar"><span class="fill ' + m + '" style="width:' + Math.round(c/total*100) + '%"></span></div><span>' + c + '</span></div>').join('');
}
document.querySelectorAll('input[name="mood"]').forEach(r => {
  r.addEventListener('change', () => {
    if (!selectedDate) { alert('Select a day first'); r.checked = false; return; }
    moods[selectedDate] = r.value; save(); generateCalendar();
    document.querySelectorAll('.day').forEach(d => { if (d.dataset.date === selectedDate) d.classList.add('active'); });
    document.getElementById('selected-day').textContent = 'Selected: ' + selectedDate + ' - ' + r.value;
  });
});
document.getElementById('clear-mood').addEventListener('click', () => {
  if (!selectedDate) return;
  delete moods[selectedDate]; save(); generateCalendar();
  document.querySelectorAll('input[name="mood"]').forEach(r => r.checked = false);
});
document.getElementById('save-note').addEventListener('click', () => {
  if (!selectedDate) { alert('Select a day first'); return; }
  const note = document.getElementById('mood-note').value.trim();
  if (note) notes[selectedDate] = note; else delete notes[selectedDate];
  save(); generateCalendar();
  document.getElementById('note-display').textContent = note ? 'Note: ' + note : '';
});
document.getElementById('theme-toggle').addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  document.body.classList.toggle('dark-theme', theme === 'dark');
  localStorage.setItem('moodCalendarTheme', theme);
});
document.getElementById('prev-month').addEventListener('click', () => {
  if (currentMonth === 0) { currentMonth = 11; currentYear--; } else currentMonth--;
  generateCalendar();
});
document.getElementById('next-month').addEventListener('click', () => {
  if (currentMonth === 11) { currentMonth = 0; currentYear++; } else currentMonth++;
  generateCalendar();
});
document.getElementById('export-btn').addEventListener('click', () => {
  const data = JSON.stringify({ moods, notes }, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'mood-calendar.json'; a.click();
});
document.getElementById('clear-all-btn').addEventListener('click', () => {
  if (!confirm('Clear all moods and notes?')) return;
  moods = {}; notes = {}; selectedDate = null; save(); generateCalendar();
});
document.getElementById('share-copy').addEventListener('click', async () => {
  const counts = {};
  Object.values(moods).forEach(m => { counts[m] = (counts[m] || 0) + 1; });
  const text = 'My mood this month: ' + (Object.entries(counts).map(([m,c]) => m + ' ' + c).join(', ') || 'no entries yet');
  try { await navigator.clipboard.writeText(text); alert('Copied: ' + text); } catch(e) { prompt('Copy your summary:', text); }
});
generateCalendar();
