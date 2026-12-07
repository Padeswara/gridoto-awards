/* Desktop interactions for index.html and detail.html. */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  if (header) {
    const headerSlot = document.createElement('div');
    headerSlot.className = 'site-header-slot';
    headerSlot.id = header.id;
    header.removeAttribute('id');
    header.before(headerSlot);
    headerSlot.append(header);

    function updateStickyHeader() {
      header.classList.toggle('is-sticky', headerSlot.getBoundingClientRect().bottom <= 0);
    }

    function resizeHeaderSlot() {
      headerSlot.style.height = `${header.offsetHeight}px`;
      updateStickyHeader();
    }

    resizeHeaderSlot();
    new ResizeObserver(resizeHeaderSlot).observe(header);
    window.addEventListener('scroll', updateStickyHeader, { passive: true });
  }

  const yearOptions = document.getElementById('year-options');
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  function selectCategory(category) {
    if (!['mobil', 'motor'].includes(category)) return;
    tabs.forEach(tab => {
      const active = tab.dataset.category === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const controlledIds = tab.getAttribute('aria-controls').split(/\s+/);
      controlledIds.forEach(id => {
        const panel = document.getElementById(id);
        if (panel) panel.hidden = !active;
      });
    });
  }

  document.querySelector('.year-next')?.addEventListener('click', () => {
    if (!yearOptions) return;
    const atEnd = yearOptions.scrollLeft >= yearOptions.scrollWidth - yearOptions.clientWidth - 2;
    yearOptions.scrollTo({ left: atEnd ? 0 : yearOptions.scrollLeft + yearOptions.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectCategory(tab.dataset.category));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      selectCategory(tabs[target].dataset.category);
    });
  });

  document.querySelector('.button-network').addEventListener('click', () => {
    window.open('https://www.gridnetwork.id/', '_blank', 'noopener,noreferrer');
  });

})();
