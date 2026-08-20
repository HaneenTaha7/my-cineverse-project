const favoritesGrid = document.getElementById('favorites-grid');

function loadFavorites() {
  if (!favoritesGrid) return;
  let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
  
  favoritesGrid.innerHTML = '';
  
  if (watchlist.length === 0) {
    favoritesGrid.innerHTML = '<p style="color: #888; grid-column: 1/-1; text-align: center;">Your watchlist is currently empty. Start adding movies! 🍿</p>';
    return;
  }
  
  watchlist.forEach((movie, index) => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <span class="movie-genre">${movie.genre}</span>
                <h3>${movie.title}</h3>
                <div class="movie-rating">${movie.rating}</div>
                <button class="watch-btn" style="background-color: #c0392b;" onclick="removeFromWatchlist(${index})">Remove 🗑️</button>
            </div>
        `;
    favoritesGrid.appendChild(card);
  });
}

function removeFromWatchlist(index) {
  let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
  watchlist.splice(index, 1);
  localStorage.setItem('watchlist', JSON.stringify(watchlist));
  loadFavorites();
}

loadFavorites();