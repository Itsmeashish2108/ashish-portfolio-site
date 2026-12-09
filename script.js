(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    document.documentElement.classList.add('has-js');
    toggle.hidden = false;
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  const filters = document.querySelector('.filters');
  const cards = [...document.querySelectorAll('.case-card')];
  const count = document.querySelector('#project-count');
  if (filters && cards.length && count) {
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    filters.hidden = false;
    const apply = (filter, announce = true) => {
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
      for (const card of cards) card.hidden = filter !== 'all' && !card.dataset.category.split(/\s+/).includes(filter);
      const shown = cards.filter((card) => !card.hidden).length;
      if (announce) count.textContent = shown + (shown === 1 ? ' project shown' : ' projects shown');
    };
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-filter]');
      if (buttons.includes(button)) apply(button.dataset.filter);
    });
    const openLinkedProject = () => {
      const card = cards.find((item) => '#' + item.id === location.hash);
      if (!card) return;
      if (card.hidden) {
        apply('all', false);
        card.scrollIntoView({block: 'start'});
      }
      const details = card.querySelector('details');
      if (details) details.open = true;
    };
    window.addEventListener('hashchange', openLinkedProject);
    openLinkedProject();
    const labels = filters.querySelectorAll('button');
    labels.forEach((button) => {
      button.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
        const index = buttons.indexOf(button);
        const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
        event.preventDefault();
        buttons[next].focus();
      });
    });
  }
})();
