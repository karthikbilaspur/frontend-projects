// KarthikCodingSolutions Chatbot - script.js
const chatBox = document.getElementById('chatBox');
const input = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const charCount = document.getElementById('charCount');
const themeBtn = document.getElementById('themeBtn');
const clearBtn = document.getElementById('clearBtn');
const metaBtn = document.getElementById('metaBtn');
const sidePanel = document.getElementById('sidePanel');
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
const downloadBtn = document.getElementById('downloadBtn');
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function addMsg(text, isUser = false, isHTML = false) {
  const d = document.createElement('div');
  d.className = 'msg ' + (isUser ? 'user' : 'bot');
  d.innerHTML = (isHTML ? text : text.replace(/</g, '&lt;')) + '<span class="time">' + now() + '</span>';
  chatBox.appendChild(d); chatBox.scrollTop = chatBox.scrollHeight; saveChat(); return d;
}
function addCode(title, code) {
  const html = '<b>' + title + '</b><pre>' + code.replace(/</g, '&lt;') + '</pre><button class="copy-btn" onclick="navigator.clipboard.writeText(this.previousElementSibling.innerText);this.innerText=\'Copied!\'">Copy Code</button>';
  addMsg(html, false, true);
}
function typing() { const t = document.createElement('div'); t.className = 'typing'; t.id = 'typing'; t.innerHTML = '<i></i><i></i><i></i>'; chatBox.appendChild(t); chatBox.scrollTop = chatBox.scrollHeight; }
function removeTyping() { document.getElementById('typing')?.remove(); }

function botReply(q) {
  const s = q.toLowerCase(); typing();
  setTimeout(() => {
    removeTyping();
    if (s.includes('hello') || s.includes('hi') || s.includes('hey')) addMsg("Hello! I am <b>Karthik Bot</b> from <b>KarthikCodingSolutions</b>. Ask me about HTML, CSS, JavaScript, projects or roadmaps!", false, true);
    else if (s.includes('html')) { addMsg("<b>HTML = HyperText Markup Language.</b> It creates structure — headings, paragraphs, images, links, forms.", false, true); addCode("Simple HTML Example", "<h1>Hello World</h1>\n<p>Welcome to KarthikCodingSolutions</p>\n<button>Click Me</button>"); }
    else if (s.includes('css') || s.includes('tailwind')) { addMsg("<b>CSS styles your page.</b> Tailwind is utility-first CSS — faster styling, same CSS underneath. Learn core CSS first, then Tailwind.", false, true); addCode("CSS Example", "h1{ color:#7c3aed; text-align:center; }\nbutton{ background:#7c3aed; color:white; padding:10px 18px; border-radius:999px; }"); }
    else if (s.includes('javascript') || s.includes('js')) { addMsg("<b>JavaScript makes pages interactive.</b> Clicks, chatbots, animations, API calls — all JS.", false, true); addCode("JS Example", "const btn = document.querySelector('button');\nbtn.addEventListener('click', () => {\n  alert('Hello from KarthikCodingSolutions!');\n});"); }
    else if (s.includes('project')) addMsg("<b>Project Ideas:</b><br>1. Portfolio Website<br>2. Calculator<br>3. To-Do App<br>4. Weather App (API)<br>5. This Chatbot itself!", false, true);
    else if (s.includes('roadmap')) addMsg("<b>Web Dev Roadmap:</b><br>Week 1-2: HTML<br>Week 3-4: CSS + Flexbox/Grid<br>Week 5-8: JavaScript + DOM<br>Week 9-10: 10 Projects<br>Week 11: Git & GitHub<br>Week 12: Deploy + Portfolio", false, true);
    else if (s.includes('who') || s.includes('karthik')) addMsg("<b>KarthikCodingSolutions</b> creates practical coding tutorials & 100+ web projects in HTML, CSS & JavaScript. © 2026 All Rights Reserved.", false, true);
    else if (s.includes('thank')) addMsg("You're welcome! Keep coding daily. Want a project idea or roadmap next?", false, true);
    else addMsg('Got it — "<b>' + q + '</b>".<br>Try: <i>What is HTML?</i> • <i>Show JS example</i> • <i>Roadmap for web dev</i>', false, true);
  }, 700);
}
function send() {
  const v = input.value.trim(); if (!v) return;
  addMsg(v, true); input.value = ''; charCount.textContent = '0 / 1000'; input.style.height = 'auto'; botReply(v);
}
sendBtn.onclick = send;
input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
input.addEventListener('input', () => { charCount.textContent = input.value.length + ' / 1000'; input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 90) + 'px'; });
document.querySelectorAll('#quickChips button').forEach(b => b.onclick = () => { input.value = b.textContent; send(); });
themeBtn.onclick = () => { document.body.classList.toggle('light'); themeBtn.textContent = document.body.classList.contains('light') ? 'Light Mode' : 'Dark Mode'; };
metaBtn.onclick = () => { sidePanel.scrollIntoView({ behavior: 'smooth' }); };
clearBtn.onclick = () => { if (confirm('Clear chat?')) { chatBox.innerHTML = ''; localStorage.removeItem('kcs_chat'); welcome(); } };
emojiBtn.onclick = (e) => { e.stopPropagation(); emojiPicker.classList.toggle('hidden'); };
emojiPicker.onclick = (e) => { input.value += e.target.textContent; input.focus(); emojiPicker.classList.add('hidden'); };
document.addEventListener('click', () => emojiPicker.classList.add('hidden'));
downloadBtn.onclick = () => { const blob = new Blob(['KarthikCodingSolutions Chat Export\n\n' + chatBox.innerText], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'karthik-chat.txt'; a.click(); };
function saveChat() { localStorage.setItem('kcs_chat', chatBox.innerHTML); }
function welcome() { addMsg("Namaste! I am <b>Karthik Bot</b> from <b>KarthikCodingSolutions</b>.<br>Ask me anything about <b>HTML, CSS &amp; JavaScript</b>. Try a quick chip above!", false, true); }
if (localStorage.getItem('kcs_chat')) { chatBox.innerHTML = localStorage.getItem('kcs_chat'); } else { welcome(); }
