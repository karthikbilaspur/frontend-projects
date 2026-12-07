// Get all panels
const panels = document.querySelectorAll('.panel');

panels.forEach(panel => {
  // Click / Tap to expand
  panel.addEventListener('click', () => {
    // Remove active from all
    panels.forEach(p => p.classList.remove('active'));
    // Add active to clicked one
    panel.classList.add('active');
  });

  // Keyboard support - Enter / Space
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      panel.click();
    }
  });
});

// How it works toggle
const howBtn = document.getElementById('howBtn');
const explain = document.getElementById('explain');

howBtn.addEventListener('click', () => {
  explain.classList.toggle('show');
  howBtn.textContent = explain.classList.contains('show')
    ? 'Hide explanation ✕'
    : 'How it works ?';
});
