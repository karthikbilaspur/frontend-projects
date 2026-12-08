document.addEventListener('DOMContentLoaded', () => {
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const navIcon = navToggle.querySelector('i');

  /* 1. NAV - scroll + hamburger (FIXED: toggle now in HTML, not JS-created) */
  const onScrollNav = () => mainNav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  const closeMenu = () => {
    navLinks.classList.remove('active');
    navIcon.className = 'fas fa-bars';
    navToggle.setAttribute('aria-expanded', 'false');
  };
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    navIcon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  /* 2. SMOOTH SCROLL + ACTIVE LINK */
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMenu();
    });
  });

  // Active nav on scroll (IntersectionObserver)
  const sections = document.querySelectorAll('section[id]');
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* 3. REVEAL ON SCROLL - single observer, .reveal class */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* 4. PORTFOLIO FILTER + LOAD MORE */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.category !== f));
    });
  });

  const extraProjects = [
    { title: 'SaaS Dashboard', cat: 'Web Development & UI', img: 'https://picsum.photos/400/300?random=7', category: 'web' },
    { title: 'Fashion Brand Site', cat: 'E-commerce & Branding', img: 'https://picsum.photos/400/300?random=8', category: 'design' },
    { title: 'SEO Growth Campaign', cat: 'SEO & Content', img: 'https://picsum.photos/400/300?random=9', category: 'marketing' },
  ];
  let loaded = false;
  document.getElementById('loadMoreBtn').addEventListener('click', function () {
    if (loaded) return;
    const grid = document.getElementById('portfolioGrid');
    extraProjects.forEach(p => {
      const el = document.createElement('article');
      el.className = 'portfolio-item reveal visible';
      el.dataset.category = p.category;
      el.innerHTML = `<img loading="lazy" src="${p.img}" alt="${p.title}"><div class="portfolio-caption"><h3>${p.title}</h3><p>${p.cat}</p><a href="#" class="view-project-btn">View Project <i class="fas fa-arrow-right"></i></a></div>`;
      grid.appendChild(el);
    });
    loaded = true;
    this.textContent = 'All Work Loaded ✓';
    this.disabled = true;
  });

  /* 5. TESTIMONIAL CAROUSEL - FIXED: dots now match testimonials count (4) */
  const testimonials = [
    { quote: '"Our experience with this team was exceptional. They transformed our vision into a stunning reality, exceeding all our expectations. Truly professional and highly skilled!"', author: '- Sarah Chen, CEO of InnovateCorp' },
    { quote: '"Working with them was a breeze! They understood our needs perfectly and delivered a product that not only looks great but also performs flawlessly. Highly recommend!"', author: '- Michael Rodriguez, Founder of GlobalConnect' },
    { quote: '"The attention to detail and creative solutions provided were outstanding. Our project was complex, but they handled it with expertise and delivered beyond what we imagined."', author: '- Jessica Lee, Marketing Director at FutureSolutions' },
    { quote: '"Absolutely thrilled with the results! The team\'s communication and dedication were top-notch. Our new website is a game-changer for our business."', author: '- Alex P., Director at InnovateLabs' },
  ];
  const quoteText = document.getElementById('quoteText');
  const authorName = document.getElementById('authorName');
  const dotsWrap = document.getElementById('carouselDots');
  let idx = 0, timer;

  testimonials.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.setAttribute('aria-label', 'Testimonial ' + (i + 1));
    d.addEventListener('click', () => { idx = i; show(); restart(); });
    dotsWrap.appendChild(d);
  });
  const dots = dotsWrap.querySelectorAll('.dot');

  function show() {
    quoteText.classList.add('fade-out'); authorName.classList.add('fade-out');
    setTimeout(() => {
      quoteText.textContent = testimonials[idx].quote;
      authorName.textContent = testimonials[idx].author;
      quoteText.classList.remove('fade-out'); authorName.classList.remove('fade-out');
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }, 250);
  }
  function restart() { clearInterval(timer); timer = setInterval(() => { idx = (idx + 1) % testimonials.length; show(); }, 5000); }
  document.getElementById('prevTestimonial').addEventListener('click', () => { idx = (idx - 1 + testimonials.length) % testimonials.length; show(); restart(); });
  document.getElementById('nextTestimonial').addEventListener('click', () => { idx = (idx + 1) % testimonials.length; show(); restart(); });
  // Init without fade
  quoteText.textContent = testimonials[0].quote; authorName.textContent = testimonials[0].author;
  dots[0].classList.add('active'); restart();

  /* 6. BACK TO TOP */
  const backBtn = document.createElement('button');
  backBtn.className = 'back-to-top'; backBtn.setAttribute('aria-label', 'Back to top');
  backBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  document.body.appendChild(backBtn);
  window.addEventListener('scroll', () => backBtn.classList.toggle('show', window.scrollY > 300), { passive: true });
  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* 7. CONTACT FORM - validation + success message (no alert) */
  const form = document.getElementById('contactForm');
  const showError = (input, msg) => {
    let err = input.parentElement.querySelector('.error-message');
    if (!err) { err = document.createElement('div'); err.className = 'error-message'; input.parentElement.appendChild(err); }
    err.textContent = msg; input.classList.add('input-error');
  };
  const clearError = input => {
    input.classList.remove('input-error');
    const err = input.parentElement.querySelector('.error-message');
    if (err) err.remove();
  };
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const name = document.getElementById('name'), email = document.getElementById('email'),
          subject = document.getElementById('subject'), message = document.getElementById('message');
    [[name, 'Name cannot be empty.'], [subject, 'Subject cannot be empty.'], [message, 'Message cannot be empty.']].forEach(([inp, msg]) => {
      if (!inp.value.trim()) { showError(inp, msg); ok = false; } else clearError(inp);
    });
    if (!email.value.trim() || !isEmail(email.value)) { showError(email, 'Please enter a valid email address.'); ok = false; } else clearError(email);
    if (ok) {
      document.getElementById('formSuccess').hidden = false;
      form.reset();
      setTimeout(() => document.getElementById('formSuccess').hidden = true, 5000);
    }
  });

  /* 8. NEWSLETTER */
  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('newsletterMsg').hidden = false;
    e.target.reset();
  });
});
