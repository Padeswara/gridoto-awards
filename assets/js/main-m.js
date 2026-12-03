/* Mobile interactions for index-m.html and detail-m.html. */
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
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('main-nav');

  function selectYear(year) {
    document.querySelectorAll('.year-picker [data-year]').forEach(button => {
      const active = button.dataset.year === String(year);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function selectCategory(category) {
    if (!['mobil', 'motor'].includes(category)) return;
    // Switch the two hardcoded groups; card contents stay in HTML.
    tabs.forEach(tab => {
      const active = tab.dataset.category === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
  }

  document.querySelector('.year-picker')?.addEventListener('click', event => {
    const button = event.target.closest('[data-year]');
    if (button) selectYear(button.dataset.year);
  });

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

function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
    navigation.classList.remove('is-open');
  }

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    navigation.classList.toggle('is-open', open);
  });

navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.categoryLink) {
      selectCategory(link.dataset.categoryLink);
    }
    closeMenu();
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.header-inner')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  const networkButton = document.querySelector('.open-modal');
  const networkPopup = document.getElementById('network-popup');
  const closeNetworkButton = networkPopup.querySelector('.close-modal');

  function closeNetworks() {
    networkPopup.hidden = true;
    networkButton.setAttribute('aria-expanded', 'false');
    networkButton.focus();
  }

  networkButton.addEventListener('click', () => {
    networkPopup.hidden = false;
    networkButton.setAttribute('aria-expanded', 'true');
    closeNetworkButton.focus();
  });
  closeNetworkButton.addEventListener('click', closeNetworks);
  document.addEventListener('keydown', event => {
    if (networkPopup.hidden) return;
    if (event.key === 'Escape') closeNetworks();
    if (event.key !== 'Tab') return;
    const controls = Array.from(networkPopup.querySelectorAll('button, a[href]'));
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

})();
