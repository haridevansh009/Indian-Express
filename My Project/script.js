(() => {
  const $ = (selector) => document.querySelector(selector);
  const searchToggle = $('#searchToggle');
  const searchbar = $('#searchbar');
  const searchInput = $('#searchInput');
  const searchForm = $('#searchForm');
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');
  const emptyState = $('#emptyState');
  const cards = [...document.querySelectorAll('.searchable')];

  $('#today').textContent = new Intl.DateTimeFormat(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }).format(new Date());
  $('#year').textContent = new Date().getFullYear();

  searchToggle.addEventListener('click', () => {
    const isOpen = searchbar.classList.toggle('open');
    searchToggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) searchInput.focus();
    else { searchInput.value = ''; filterStories(''); }
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.querySelectorAll('a').forEach(item => item.classList.remove('active'));
      link.classList.add('active');
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  function filterStories(query) {
    const term = query.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const haystack = (card.innerText + ' ' + (card.dataset.search || '')).toLowerCase();
      const match = !term || haystack.includes(term);
      card.hidden = !match;
      if (match) visible++;
    });
    emptyState.style.display = term && visible === 0 ? 'block' : 'none';
  }

  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const query = searchInput.value;
    filterStories(query);
    if (query.trim()) {
      $('#top').scrollIntoView({ behavior: 'smooth' });
    }
  });
  searchInput.addEventListener('input', () => filterStories(searchInput.value));

  $('#newsletterForm').addEventListener('submit', event => {
    event.preventDefault();
    const email = $('#emailInput').value.trim();
    if (!email) return;
    $('#newsletterMessage').textContent = 'Thanks! This demo form is not connected to a mailing list yet.';
    $('#emailInput').value = '';
  });
})();