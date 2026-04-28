import { fetchPokemonList, fetchPokemonDetail } from './api.js';
import { getFavorieten, addFavoriet, removeFavoriet } from './storage.js';
import { filterEnSorteer } from './filters.js';
import { renderPokemon, renderFavorieten, openModal, closeModal, activeerLazyLoading } from './ui.js';

let allePokemon = [];

// Past filters toe en hertekent de kaarten
const updateWeergave = () => {
  const zoekterm = document.getElementById('search').value;
  const type = document.getElementById('type-filter').value;
  const sorteer = document.getElementById('sort-select').value;

  const gefilterd = filterEnSorteer(allePokemon, zoekterm, type, sorteer);
  renderPokemon(gefilterd);
  activeerLazyLoading(); // lazy loading opnieuw activeren na hertekenen
};

document.addEventListener('DOMContentLoaded', async () => {
  // Pokémon ophalen en tonen
  const lijst = await fetchPokemonList();
  allePokemon = await Promise.all(
    lijst.slice(0, 151).map(p => fetchPokemonDetail(p.url))
  );
  renderPokemon(allePokemon);
    activeerLazyLoading();

  // Favorieten tonen
  renderFavorieten(getFavorieten());

  // Zoekbalk
  document.getElementById('search').addEventListener('input', updateWeergave);

  // Type filter
  document.getElementById('type-filter').addEventListener('change', updateWeergave);

  // Sortering
  document.getElementById('sort-select').addEventListener('change', updateWeergave);

  // Klik op favoriet knopje
  document.getElementById('pokemon-grid').addEventListener('click', (e) => {
    if (e.target.classList.contains('fav-btn')) {
      const id = parseInt(e.target.dataset.id);
      const pokemon = allePokemon.find(p => p.id === id);
      addFavoriet(pokemon);
      renderFavorieten(getFavorieten());
    }
  });

    // Dark mode toggle
  const themeBtn = document.getElementById('theme-toggle');

  // Laad opgeslagen voorkeur
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️ Light mode';
  }

  // Klik op de knop
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
  });
  // Klik op kaart om modal te openen
  document.getElementById('pokemon-grid').addEventListener('click', (e) => {
    const kaart = e.target.closest('.pokemon-card');
    if (kaart && !e.target.classList.contains('fav-btn')) {
      const id = parseInt(kaart.querySelector('.fav-btn').dataset.id);
      const pokemon = allePokemon.find(p => p.id === id);
      openModal(pokemon);
    }
  });

  // Modal sluiten
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') closeModal();
  });

});

// Favoriet verwijderen
window.removeFavorietEnHerteken = (id) => {
  removeFavoriet(id);
  renderFavorieten(getFavorieten());
};

