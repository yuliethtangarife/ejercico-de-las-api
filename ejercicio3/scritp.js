document.getElementById("searchBtn").addEventListener("click", () => {
  const nombre = document.getElementById("pokemonInput").value.trim().toLowerCase();
  if (nombre) {
    buscarPokemon(nombre);
  } else {
    alert("Por favor, escribe el nombre o número de un Pokémon");
  }
});

// Mostrar un Pokémon por defecto al cargar
window.addEventListener("DOMContentLoaded", () => {
  buscarPokemon("pikachu");
});

function buscarPokemon(pokemon) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    .then(response => {
      if (!response.ok) throw new Error("Pokémon no encontrado");
      return response.json();
    })
    .then(data => {
      mostrarPokemon(data);
    })
    .catch(error => {
      document.getElementById("pokemonCard").innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}

function mostrarPokemon(pokemon) {
  const habilidades = pokemon.abilities.map(hab => hab.ability.name).join(", ");
  const tipos = pokemon.types.map(t => t.type.name).join(", ");
  const statsHTML = pokemon.stats.map(stat => 
    `<p><strong>${stat.stat.name}:</strong> ${stat.base_stat}</p>`
  ).join("");

  document.getElementById("pokemonCard").innerHTML = `
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <img src="${pokemon.sprites.back_default}" alt="${pokemon.name} trasero">
    <h2>${pokemon.name.toUpperCase()}</h2>
    <p><strong>ID:</strong> ${pokemon.id}</p>
    <p><strong>Tipo(s):</strong> ${tipos}</p>
    <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
    <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
    <p><strong>Habilidades:</strong> ${habilidades}</p>
    <div class="stats">
      <h3>Estadísticas</h3>
      ${statsHTML}
    </div>
  `;
}

