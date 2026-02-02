// 1) Array met minstens 3 Pokémon objecten
const pokemons = [
  { naam: "Charmander", type: "fire", powerlevel: 62, emoji: "🔥🦎" },
  { naam: "Squirtle",   type: "water", powerlevel: 58, emoji: "💧🐢" },
  { naam: "Bulbasaur",  type: "grass", powerlevel: 60, emoji: "🌿🐸" },
  // extra (mag): 
  { naam: "Pikachu",    type: "electric", powerlevel: 72, emoji: "⚡🐭" }
];

const chooseBtn = document.getElementById("chooseBtn");
const result = document.getElementById("result");

// Helper: random index
function randomIndex(maxExclusive) {
  return Math.floor(Math.random() * maxExclusive);
}

// 2) Klik -> 1 willekeurige Pokémon tonen
chooseBtn.addEventListener("click", () => {
  const randomPokemon = pokemons[randomIndex(pokemons.length)];
  renderPokemon(randomPokemon);
});

// 3) Render in kaart met type-kleur + naam animatie
function renderPokemon(p) {
  // Kaartkleur via class: type-fire, type-water
  result.innerHTML = `
    <article class="card type-${p.type}">
      <div class="card-top">
        <div class="emoji" aria-hidden="true">${p.emoji}</div>
        <div>
          <div class="name pop">${p.naam}</div>
          <div class="meta">
            <span class="pill">Type: ${prettyType(p.type)}</span>
            <span class="pill">Powerlevel: ${p.powerlevel}</span>
          </div>
        </div>
      </div>
    </article>
  `;

  // Bonus
  const nameEl = result.querySelector(".name");
  nameEl.classList.remove("pop");
  void nameEl.offsetWidth; // force reflow
  nameEl.classList.add("pop");
}

function prettyType(type) {
  const map = {
    fire: "Vuur",
    water: "Water",
    grass: "Grass",
    electric: "Electric",
    psychic: "Psychic",
    normal: "Normal"
  };
  return map[type] ?? type;
}