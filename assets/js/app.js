(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#navigation');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-copy], [data-copy-target]').forEach(button => {
    button.addEventListener('click', async () => {
      const original = button.textContent;
      const target = button.dataset.copyTarget
        ? document.getElementById(button.dataset.copyTarget)
        : null;
      const textToCopy = target?.textContent.trim() || button.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(textToCopy);
        button.textContent = 'Copié';
        button.setAttribute('aria-live', 'polite');
      } catch {
        button.textContent = 'Copie indisponible';
      }
      window.setTimeout(() => { button.textContent = original; }, 1600);
    });
  });

  const checklist = document.querySelector('[data-checklist]');
  if (checklist) {
    const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
    const value = document.querySelector('[data-progress-value]');
    const bar = document.querySelector('[data-progress-bar]');
    const storageKey = 'lnia-automne2026-seance21-checklist';
    const update = () => {
      const state = boxes.map(box => box.checked);
      const progress = Math.round((state.filter(Boolean).length / boxes.length) * 100);
      if (value) value.textContent = String(progress);
      if (bar) bar.style.width = `${progress}%`;
      localStorage.setItem(storageKey, JSON.stringify(state));
    };
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      boxes.forEach((box, index) => { box.checked = Boolean(saved[index]); });
    } catch { /* état local illisible : repartir de zéro */ }
    boxes.forEach(box => box.addEventListener('change', update));
    document.querySelector('[data-reset]')?.addEventListener('click', () => {
      boxes.forEach(box => { box.checked = false; });
      update();
    });
    update();
  }

  const dialog = document.querySelector('.lightbox');
  if (dialog) {
    const image = dialog.querySelector('img');
    document.querySelectorAll('[data-lightbox]').forEach(button => {
      button.addEventListener('click', () => {
        image.src = button.dataset.lightbox;
        image.alt = button.querySelector('img')?.alt || 'Affiche agrandie';
        dialog.showModal();
      });
    });
    dialog.querySelector('.lightbox-close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
