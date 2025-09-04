const input = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");

const pokemonName = document.getElementById("pokemon-name");

const pokemonId = document.getElementById("pokemon-id");
const pokemonImage = document.getElementById("pokemon-image");
const pokemonWeight = document.getElementById("weight");
const pokemonHeight = document.getElementById("height");
const pokemonTypes = document.getElementById("types");

const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

const output = document.getElementById("results-div");

searchBtn.addEventListener("click", async ()=>{
const inpStr= input.value;
  
  try{
    const res = await fetch(`https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/${input.value.toLowerCase()}`);
    const data = await res.json();

  pokemonImage.innerHTML = `<img src="${data.sprites.front_default}"id="sprite">`;

  pokemonName.innerHTML = data.name.toUpperCase();
    pokemonId.innerHTML = `#${data.id}`;

    pokemonWeight.innerHTML = `Weight: ${data.weight}`;
    pokemonHeight.innerHTML = `Height: ${data.height}`;
    pokemonTypes.innerHTML = data.types.map(pokeType => `<p class="${pokeType.type.name.toLowerCase()}">${pokeType.type.name.toUpperCase()}</p>`).join(" ");

    hp.innerHTML = data.stats[0].base_stat;
    attack.innerHTML = data.stats[1].base_stat;
    defense.innerHTML = data.stats[2].base_stat;
    specialAttack.innerHTML = data.stats[3].base_stat;
    specialDefense.innerHTML = data.stats[4].base_stat;
    speed.innerHTML = data.stats[5].base_stat;
  }
  catch(err){
    alert("Pokémon not found")
  }
});
