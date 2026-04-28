// Tekent alle Pokémon kaarten op de pagina
export const renderPokemon = (pokemonLijst) => {
  const grid = document.getElementById('pokemon-grid');
  grid.innerHTML = ''; // leegmaken voor we opnieuw tekenen

  pokemonLijst.forEach(pokemon => {
    const types = pokemon.types.map(t => t.type.name).join(', ');
    const hp = pokemon.stats.find(s => s.stat.name === 'hp').base_stat;
    const attack = pokemon.stats.find(s => s.stat.name === 'attack').base_stat;
    const defense = pokemon.stats.find(s => s.stat.name === 'defense').base_stat;
    const sprite = pokemon.sprites.front_default;

    const kaart = document.createElement('div');
    kaart.classList.add('pokemon-card');
    kaart.innerHTML = `
      <img data-src="${sprite}" alt="${pokemon.name}" class="lazy" />
      <h3>#${pokemon.id} ${pokemon.name}</h3>
      <p>Type: ${types}</p>
      <p>HP: ${hp}</p>
      <p>Attack: ${attack}</p>
      <p>Defense: ${defense}</p>
      <button class="fav-btn" data-id="${pokemon.id}">⭐ Favoriet</button>
    `;

    grid.appendChild(kaart);
  });
};

// Toont de favorieten onderaan de pagina
export const renderFavorieten = (favorieten) => {
  const grid = document.getElementById('favorites-grid');
  grid.innerHTML = '';

  if (favorieten.length === 0) {
    grid.innerHTML = '<p>Nog geen favorieten opgeslagen.</p>';
    return;
  }

  favorieten.forEach(pokemon => {
    const kaart = document.createElement('div');
    kaart.classList.add('pokemon-card');
    kaart.innerHTML = `
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
      <h3>${pokemon.name}</h3>
      <button class="remove-btn" data-id="${pokemon.id}">🗑️ Verwijder</button>
    `;
    grid.appendChild(kaart);
  });

  // Verwijderknopjes koppelen
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.dataset.id);
      removeFavorietEnHerteken(id);
    });
  });
};

// Opent de modal met details van een Pokémon
export const openModal = (pokemon) => {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');

  const types = pokemon.types.map(t => t.type.name).join(', ');
  const hp = pokemon.stats.find(s => s.stat.name === 'hp').base_stat;
  const attack = pokemon.stats.find(s => s.stat.name === 'attack').base_stat;
  const defense = pokemon.stats.find(s => s.stat.name === 'defense').base_stat;
  const spatk = pokemon.stats.find(s => s.stat.name === 'special-attack').base_stat;
  const spdef = pokemon.stats.find(s => s.stat.name === 'special-defense').base_stat;
  const speed = pokemon.stats.find(s => s.stat.name === 'speed').base_stat;
  const total = pokemon.stats.reduce((som, s) => som + s.base_stat, 0);

  modalBody.innerHTML = `
    <div style="text-align: center;">
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" style="width: 120px;" />
      <img src="${pokemon.sprites.back_default}" alt="${pokemon.name}" style="width: 120px;" />
    </div>
    <h2 style="text-align: center; text-transform: capitalize;">#${pokemon.id} ${pokemon.name}</h2>
    <p style="text-align: center;">Type: ${types}</p>
    <hr style="margin: 12px 0;" />
    <table style="width: 100%; border-collapse: collapse;">
      <tr><td>❤️ HP</td><td><b>${hp}</b></td></tr>
      <tr><td>⚔️ Attack</td><td><b>${attack}</b></td></tr>
      <tr><td>🛡️ Defense</td><td><b>${defense}</b></td></tr>
      <tr><td>✨ Sp. Attack</td><td><b>${spatk}</b></td></tr>
      <tr><td>🔮 Sp. Defense</td><td><b>${spdef}</b></td></tr>
      <tr><td>💨 Speed</td><td><b>${speed}</b></td></tr>
      <tr style="border-top: 2px solid #ddd;"><td><b>💪 Totaal</b></td><td><b>${total}</b></td></tr>
    </table>
    <p style="margin-top: 12px;">Hoogte: ${pokemon.height / 10}m | Gewicht: ${pokemon.weight / 10}kg</p>
  `;

  modal.classList.remove('hidden');
};

// Sluit de modal
export const closeModal = () => {
  document.getElementById('modal').classList.add('hidden');
};

// IntersectionObserver voor lazy loading van afbeeldingen
export const activeerLazyLoading = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img.lazy').forEach(img => {
    observer.observe(img);
  });
};

