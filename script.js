const searchInput = document.getElementById('search');
const cards = Array.from(document.querySelectorAll('[data-title]'));
const chips = Array.from(document.querySelectorAll('.chip'));

function filterCards(keyword, category) {
  const normalized = keyword.trim().toLowerCase();
  cards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    const tags = card.dataset.tags.toLowerCase();
    const matchKeyword = !normalized || title.includes(normalized) || tags.includes(normalized);
    const matchCategory = category === 'Tất cả' || tags.includes(category.toLowerCase());
    const visible = matchKeyword && matchCategory;
    card.style.display = visible ? '' : 'none';
    card.classList.toggle('highlighted', visible && normalized.length > 0);
  });
}

searchInput.addEventListener('input', (e) => {
  const activeChip = chips.find((chip) => chip.classList.contains('active'));
  filterCards(e.target.value, activeChip?.textContent.trim() || 'Tất cả');
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    filterCards(searchInput.value, chip.textContent.trim());
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.35 }
);

[...document.querySelectorAll('.card'), ...document.querySelectorAll('.collection-card'), document.querySelector('.hero__card')].forEach((el) => {
  if (el) observer.observe(el);
});
