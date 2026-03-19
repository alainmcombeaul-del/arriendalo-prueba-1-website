/* arriendalo.com — main.js */

// ── Mobile menu toggle ──
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // ── Filter chips ──
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Toggle active on siblings in same group
      const group = chip.closest('.filter-bar');
      if (!group) return;

      // Special chips that toggle independently
      if (chip.dataset.filter === 'stock') {
        chip.classList.toggle('active');
      } else {
        // Type filters: only one active at a time in the type group
        const typeChips = group.querySelectorAll('[data-filter-group="type"]');
        const gamaChips = group.querySelectorAll('[data-filter-group="gama"]');

        if (chip.dataset.filterGroup === 'type') {
          typeChips.forEach(c => c.classList.remove('active'));
          chip.classList.toggle('active');
        } else if (chip.dataset.filterGroup === 'gama') {
          gamaChips.forEach(c => c.classList.remove('active'));
          chip.classList.toggle('active');
        }
      }
      filterProducts();
    });
  });

  // ── Search ──
  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }

  // ── Option pills (product detail) ──
  const optionGroups = document.querySelectorAll('.option-pills');
  optionGroups.forEach(group => {
    const pills = group.querySelectorAll('.option-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
      });
    });
  });

  // ── Chat widget ──
  const chatToggle = document.getElementById('chat-toggle');
  const chatBubbles = document.getElementById('chat-bubbles');
  if (chatToggle && chatBubbles) {
    let chatOpen = true;
    chatToggle.addEventListener('click', () => {
      chatOpen = !chatOpen;
      chatBubbles.style.display = chatOpen ? 'flex' : 'none';
    });
  }

  // ── Smooth number formatting ──
  document.querySelectorAll('[data-price]').forEach(el => {
    const v = parseInt(el.dataset.price);
    el.textContent = formatCOP(v);
  });
});

// ── Product filtering ──
function filterProducts() {
  const cards = document.querySelectorAll('.product-card[data-type]');
  if (!cards.length) return;

  const activeType = document.querySelector('[data-filter-group="type"].active')?.dataset.filter;
  const activeGama = document.querySelector('[data-filter-group="gama"].active')?.dataset.filter;
  const stockOnly = document.querySelector('[data-filter="stock"]')?.classList.contains('active');
  const query = (document.getElementById('product-search')?.value || '').toLowerCase();

  cards.forEach(card => {
    const type = card.dataset.type;
    const gama = card.dataset.gama;
    const name = card.querySelector('.product-card-name')?.textContent.toLowerCase() || '';
    const inStock = card.dataset.stock !== 'false';

    let show = true;
    if (activeType && activeType !== 'all' && type !== activeType) show = false;
    if (activeGama && activeGama !== 'all' && gama !== activeGama) show = false;
    if (stockOnly && !inStock) show = false;
    if (query && !name.includes(query)) show = false;

    card.style.display = show ? '' : 'none';
  });
}

// ── Format COP currency ──
function formatCOP(amount) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP',
    minimumFractionDigits: 0, maximumFractionDigits: 0
  }).format(amount);
}
