// Filtert en sorteert de pokemon lijst
export const filterEnSorteer = (pokemonLijst, zoekterm, type, sorteer) => {
  let resultaat = [...pokemonLijst];

  // Zoeken op naam
  if (zoekterm) {
    resultaat = resultaat.filter(p =>
      p.name.toLowerCase().includes(zoekterm.toLowerCase())
    );
  }

  // Filteren op type
  if (type) {
    resultaat = resultaat.filter(p =>
      p.types.some(t => t.type.name === type)
    );
  }

  // Sorteren
  if (sorteer === 'name') {
    resultaat.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sorteer === 'hp') {
    resultaat.sort((a, b) => {
      const hpA = a.stats.find(s => s.stat.name === 'hp').base_stat;
      const hpB = b.stats.find(s => s.stat.name === 'hp').base_stat;
      return hpB - hpA;
    });
    } else if (sorteer === 'attack') {
    resultaat.sort((a, b) => {
      const attA = a.stats.find(s => s.stat.name === 'attack').base_stat;
      const attB = b.stats.find(s => s.stat.name === 'attack').base_stat;
      return attB - attA;
    });
    } else if (sorteer === 'defense') {
    resultaat.sort((a, b) => {
      const defA = a.stats.find(s => s.stat.name === 'defense').base_stat;
      const defB = b.stats.find(s => s.stat.name === 'defense').base_stat;
      return defB - defA;
    });
    } else if (sorteer === 'overall') {
    resultaat.sort((a, b) => {
      const totalA = a.stats.reduce((som, s) => som + s.base_stat, 0);
      const totalB = b.stats.reduce((som, s) => som + s.base_stat, 0);
      return totalB - totalA;
    });
    } else {
    resultaat.sort((a, b) => a.id - b.id);
  }

  return resultaat;
};
