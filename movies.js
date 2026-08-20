const moviesData = [
  { id: 1, title: "Inception 🌌", genre: "Sci-Fi", rating: "⭐ 8.8/10", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80" },
  { id: 2, title: "The Dark Knight 🦇", genre: "Action", rating: "⭐ 9.0/10", image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80" },
  { id: 3, title: "Interstellar 🚀", genre: "Sci-Fi", rating: "⭐ 8.7/10", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=80" },
  { id: 4, title: "The Godfather 🎭", genre: "Drama", rating: "⭐ 9.2/10", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=500&q=80" },
  { id: 5, title: "Mad Max: Fury Road 🔥", genre: "Action", rating: "⭐ 8.1/10", image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=500&q=80" },
  { id: 6, title: "The Shawshank Redemption 📜", genre: "Drama", rating: "⭐ 9.3/10", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80" }
];

const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('search-input');
const genreFilter = document.getElementById('genre-filter');

function displayMovies(movies) {
  if (!moviesGrid) return;
  moviesGrid.innerHTML = '';
  
  if (movies.length === 0) {
    moviesGrid.innerHTML = '<p style="color: #888; grid-column: 1/-1; text-align: center;">No movies found matching your search 😢</p>';
    return;
  }
  
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <span class="movie-genre">${movie.genre}</span>
                <h3>${movie.title}</h3>
                <div class="movie-rating">${movie.rating}</div>
                <button class="watch-btn" onclick="addToWatchlist(${movie.id})">Add to Watchlist ⭐</button>
            </div>
        `;
    moviesGrid.appendChild(card);
  });
}

if (searchInput && genreFilter) {
  function filterAndSearchMovies() {
    const query = searchInput.value.toLowerCase();
    const selectedGenre = genreFilter.value;
    
    const filtered = moviesData.filter(movie => {
      const matchesQuery = movie.title.toLowerCase().includes(query);
      const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
      return matchesQuery && matchesGenre;
    });
    
    displayMovies(filtered);
  }
  
  searchInput.addEventListener('input', filterAndSearchMovies);
  genreFilter.addEventListener('change', filterAndSearchMovies);
  displayMovies(moviesData);
}

function addToWatchlist(movieId) {
  let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
  const movie = moviesData.find(m => m.id === movieId);
  
  if (!watchlist.some(m => m.id === movieId)) {
    watchlist.push(movie);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    alert(`Successfully added "${movie.title}" to your Watchlist! 📌✨`);
  } else {
    alert(`This movie is already in your Watchlist! ⚠️`);
  }
}