// Haalt de favorieten op uit localStorage
export const getFavorieten = () => {
  const data = localStorage.getItem('favorieten');
  return data ? JSON.parse(data) : [];
};

// Voegt een Pokémon toe aan favorieten
export const addFavoriet = (pokemon) => {
  const favorieten = getFavorieten();
  const bestaatAl = favorieten.find(p => p.id === pokemon.id);
  if (!bestaatAl) {
    favorieten.push(pokemon);
    localStorage.setItem('favorieten', JSON.stringify(favorieten));
  }
};

// Verwijdert een Pokémon uit favorieten
export const removeFavoriet = (id) => {
  const favorieten = getFavorieten().filter(p => p.id !== id);
  localStorage.setItem('favorieten', JSON.stringify(favorieten));
};