// Basis URL van de PokéAPI
const BASE_URL = 'https://pokeapi.co/api/v2';

// Haalt een lijst op van de eerste 151 Pokémon
export const fetchPokemonList = async () => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=151`);
  const data = await response.json();
  return data.results; // array van { name, url }
};

// Haalt de details op van 1 Pokémon (stats, types, sprite...)
export const fetchPokemonDetail = async (url) => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};