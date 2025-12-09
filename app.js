const movies = [
  {
    title: 'Stellar Odyssey',
    category: 'scifi',
    quality: '4k',
    rating: 9.1,
    year: 2024,
    tags: ['Không gian', 'IMAX', 'PG-13'],
    label: 'Mới'
  },
  {
    title: 'Nhiệt Thành Phố Đêm',
    category: 'action',
    quality: '4k',
    rating: 8.8,
    year: 2023,
    tags: ['Hành động', '18+', 'HDR'],
    label: 'Hot'
  },
  {
    title: 'Moonlit Promise',
    category: 'romance',
    quality: '1080p',
    rating: 8.1,
    year: 2022,
    tags: ['Lãng mạn', 'Âm nhạc'],
    label: 'Đề cử'
  },
  {
    title: 'Điệp Vụ Sóng Ngầm',
    category: 'action',
    quality: '1080p',
    rating: 8.3,
    year: 2021,
    tags: ['Trinh thám', 'Gia đình'],
    label: 'Phổ biến'
  },
  {
    title: 'The Silent Meadow',
    category: 'drama',
    quality: '4k',
    rating: 8.6,
    year: 2024,
    tags: ['Tâm lý', 'Phim nghệ thuật'],
    label: 'Mới'
  },
  {
    title: 'Neon Runner',
    category: 'scifi',
    quality: '4k',
    rating: 9.0,
    year: 2023,
    tags: ['Cyberpunk', 'Parkour', 'HDR'],
    label: 'Hot'
  },
  {
    title: 'Gấu Nhỏ Và Khu Rừng',
    category: 'animation',
    quality: '1080p',
    rating: 7.9,
    year: 2021,
    tags: ['Gia đình', 'Dễ thương'],
    label: 'Gia đình'
  },
  {
    title: 'Hẹn Cuối Mùa',
    category: 'romance',
    quality: '1080p',
    rating: 8.0,
    year: 2022,
    tags: ['Châu Âu', 'Road trip'],
    label: 'Lãng mạn'
  }
];

const movieGrid = document.getElementById('movie-grid');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const qualitySelect = document.getElementById('quality');

function renderMovies(list) {
  movieGrid.innerHTML = '';

  list.forEach((movie) => {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.innerHTML = `
      <span class="pill">${movie.label}</span>
      <div class="movie-meta"><span>${movie.year}</span><span>${movie.rating.toFixed(1)} ★</span></div>
      <h3 class="movie-title">${movie.title}</h3>
      <div class="badges">${movie.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
    `;
    movieGrid.appendChild(card);
  });
}

function filterMovies() {
  const term = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const quality = qualitySelect.value;

  const filtered = movies.filter((movie) => {
    const matchesTerm = movie.title.toLowerCase().includes(term);
    const matchesCategory = category === 'all' || movie.category === category;
    const matchesQuality = quality === 'all' || movie.quality === quality;
    return matchesTerm && matchesCategory && matchesQuality;
  });

  renderMovies(filtered);
}

renderMovies(movies);

searchInput.addEventListener('input', filterMovies);
categorySelect.addEventListener('change', filterMovies);
qualitySelect.addEventListener('change', filterMovies);
