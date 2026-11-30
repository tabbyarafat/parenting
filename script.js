(() => {
  const progress = document.getElementById('readingProgress');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const printButton = document.getElementById('printButton');

  // Reading progress indicator
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'মেনু খুলুন' : 'মেনু বন্ধ করুন');
      mainNav.classList.toggle('open', !isOpen);
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'মেনু খুলুন');
      });
    });
  }

  // Print / Save as PDF
  if (printButton) printButton.addEventListener('click', () => window.print());

  // Reveal sections on scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Count-up figures when the evidence section enters the viewport
  const counters = document.querySelectorAll('.count-up');
  const animateCounter = (element) => {
    if (element.dataset.counted === 'true') return;
    element.dataset.counted = 'true';
    const target = Number(element.dataset.count || 0);
    const duration = 1100;
    const startTime = performance.now();
    const step = (now) => {
      const progressValue = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      const current = target * eased;
      element.textContent = target % 1 === 0 ? Math.round(current).toLocaleString('en-US') : current.toFixed(1);
      if (progressValue < 1) requestAnimationFrame(step);
      else element.textContent = target.toLocaleString('en-US');
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  // Country research filter
  const filterButtons = document.querySelectorAll('.filter-button');
  const researchCards = document.querySelectorAll('.research-card[data-country]');
  const emptyState = document.getElementById('emptyState');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      let visible = 0;
      researchCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.country === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });
      if (emptyState) emptyState.hidden = visible !== 0;
    });
  });

  // Positive Parenting checklist progress
  const checkboxes = document.querySelectorAll('.check-row input[type="checkbox"]');
  const progressText = document.getElementById('checkProgressText');
  const progressBar = document.getElementById('checkProgressBar');
  const updateChecklist = () => {
    const completed = [...checkboxes].filter((box) => box.checked).length;
    if (progressText) progressText.textContent = `${completed} / ${checkboxes.length}`;
    if (progressBar) progressBar.style.width = `${checkboxes.length ? (completed / checkboxes.length) * 100 : 0}%`;
  };
  checkboxes.forEach((box) => box.addEventListener('change', updateChecklist));
  updateChecklist();

  // Highlight the current section in the desktop navigation
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const navSections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    navSections.forEach((section) => navObserver.observe(section));
  }
})();
