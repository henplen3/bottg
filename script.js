const movies = [
  {
    title: "Neon Pulse",
    genre: "Hành động",
    rating: 8.7,
    year: 2024,
    length: "126 phút",
    poster:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80",
    description: "Đường đua tử thần dưới lòng thành phố với âm mưu thao túng AI.",
  },
  {
    title: "Velvet Nights",
    genre: "Tâm lý",
    rating: 8.9,
    year: 2023,
    length: "142 phút",
    poster:
      "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=900&q=80",
    description: "Bí mật gia đình thượng lưu và cuộc điều tra trong thế giới xa hoa.",
  },
  {
    title: "Parallel Echoes",
    genre: "Khoa học viễn tưởng",
    rating: 9.1,
    year: 2024,
    length: "118 phút",
    poster:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    description: "Cuộc gặp gỡ song song giữa hai vũ trụ dẫn đến lựa chọn sinh tử.",
  },
  {
    title: "Crimson Tide",
    genre: "Hành động",
    rating: 8.4,
    year: 2022,
    length: "134 phút",
    poster:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=900&q=80",
    description: "Đội thủy quân lục chiến đối đầu thế lực ngầm trong cơn bão dữ."},
  {
    title: "Aurora Bloom",
    genre: "Lãng mạn",
    rating: 8.2,
    year: 2023,
    length: "109 phút",
    poster:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
    description: "Mối tình mùa tuyết rơi giữa nhiếp ảnh gia và nhà thiên văn."},
  {
    title: "Iron Mandala",
    genre: "Giả tưởng",
    rating: 8.6,
    year: 2024,
    length: "131 phút",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    description: "Chiến binh kim loại bảo vệ di sản cổ trong cuộc xâm lăng thời gian."},
  {
    title: "Glass Empire",
    genre: "Tâm lý",
    rating: 9.0,
    year: 2022,
    length: "125 phút",
    poster:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    description: "Trận chiến quyền lực giữa các tập đoàn truyền thông toàn cầu."},
  {
    title: "Silent Archive",
    genre: "Kinh dị",
    rating: 8.3,
    year: 2023,
    length: "101 phút",
    poster:
      "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=900&q=80",
    description: "Thư viện cổ lưu giữ linh hồn bị lãng quên thức tỉnh trong đêm."},
];

const series = [
  {
    title: "Noir Circuit",
    season: "Season 3",
    score: 9.2,
    desc: "Thám tử mạng theo dấu hacker bí ẩn xuyên lục địa.",
    thumb:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Crownless",
    season: "Season 1",
    score: 8.8,
    desc: "Vương triều sụp đổ, công chúa lưu lạc dựng nên đế chế mới.",
    thumb:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Neptune Rising",
    season: "Season 2",
    score: 9.0,
    desc: "Cuộc đua khai phá đại dương sâu với công nghệ sinh học tiên phong.",
    thumb:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Orbit 27",
    season: "Season 4",
    score: 8.9,
    desc: "Trạm quỹ đạo bí mật trở thành chiến trường giữa các phe thuộc địa.",
    thumb:
      "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=500&q=80",
  },
];

const genres = [
  "Tất cả",
  "Hành động",
  "Tâm lý",
  "Khoa học viễn tưởng",
  "Lãng mạn",
  "Giả tưởng",
  "Kinh dị",
];

const trendingGrid = document.getElementById("trending-grid");
const filters = document.getElementById("genre-filters");
const searchInput = document.getElementById("search-input");
const seriesList = document.getElementById("series-list");

function renderGenres() {
  genres.forEach((genre, index) => {
    const button = document.createElement("button");
    button.textContent = genre;
    button.className = index === 0 ? "active" : "";
    button.addEventListener("click", () => {
      document
        .querySelectorAll(".filters button")
        .forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      renderMovies(genre, searchInput.value.trim());
    });
    filters.appendChild(button);
  });
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <img src="${movie.poster}" alt="${movie.title}" />
    <div class="content">
      <div class="meta">
        <span class="tag">${movie.genre}</span>
        <span>${movie.year}</span>
        <span>⭐ ${movie.rating}</span>
      </div>
      <h3>${movie.title}</h3>
      <p class="card-desc">${movie.description}</p>
    </div>
  `;
  return card;
}

function renderMovies(selectedGenre = "Tất cả", keyword = "") {
  trendingGrid.innerHTML = "";
  const filtered = movies.filter((movie) => {
    const matchGenre = selectedGenre === "Tất cả" || movie.genre === selectedGenre;
    const term = keyword.toLowerCase();
    const matchKeyword =
      term.length === 0 ||
      movie.title.toLowerCase().includes(term) ||
      movie.description.toLowerCase().includes(term);
    return matchGenre && matchKeyword;
  });

  filtered.forEach((movie) => trendingGrid.appendChild(createMovieCard(movie)));
}

function renderSeries() {
  seriesList.innerHTML = "";
  series.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <div class="thumb" style="background-image:url('${item.thumb}')"></div>
      <div>
        <h4 class="title">${idx + 1}. ${item.title}</h4>
        <p class="desc">${item.desc}</p>
      </div>
      <div class="pill">${item.season} · ⭐ ${item.score}</div>
    `;
    seriesList.appendChild(row);
  });
}

function setupSearch() {
  const triggerSearch = () => {
    const activeGenre = document.querySelector(".filters button.active")?.textContent;
    renderMovies(activeGenre, searchInput.value.trim());
  };

  document.getElementById("search-button").addEventListener("click", triggerSearch);
  searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") triggerSearch();
  });
}

renderGenres();
renderMovies();
renderSeries();
setupSearch();
