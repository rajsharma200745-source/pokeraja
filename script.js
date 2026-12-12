
const pokemon = [
    "Bulbasaur", "Ivysaur", "Venusaur", "Charmander",
    "Charmeleon", "Charizard", "Squirtle", "Wartortle",
    "Blastoise", "Caterpie", "Metapod", "Butterfree",
    "Weedle", "Kakuna", "Beedrill", "Pidgey",
    "Pidgeotto", "Pidgeot", "Rattata", "Raticate",
    "Spearow", "Fearow", "Ekans", "Arbok",
    "Pikachu", "Raichu", "Sandshrew", "Sandslash",
    "Nidoran Female", "Nidorina", "Nidoqueen",
    "Nidoran Male", "Nidorino", "Nidoking",
    "Clefairy", "Clefable", "Vulpix", "Ninetales",
    "Jigglypuff", "Wigglytuff", "Zubat", "Golbat",
    "Oddish", "Gloom", "Vileplume", "Paras",
    "Parasect", "Venonat", "Venomoth", "Diglett",
    "Dugtrio", "Meowth", "Persian", "Psyduck",
    "Golduck", "Mankey", "Primeape", "Growlithe",
    "Arcanine", "Poliwag", "Poliwhirl", "Poliwrath",
    "Abra", "Kadabra", "Alakazam", "Machop",
    "Machoke", "Machamp", "Bellsprout", "Weepinbell",
    "Victreebel", "Tentacool", "Tentacruel", "Geodude",
    "Graveler", "Golem", "Ponyta", "Rapidash",
    "Slowpoke", "Slowbro", "Magnemite", "Magneton",
    "Farfetch'd", "Doduo", "Dodrio", "Seel",
    "Dewgong", "Grimer", "Muk", "Shellder",
    "Cloyster", "Gastly", "Haunter", "Gengar",
    "Onix", "Drowzee", "Hypno", "Krabby",
    "Kingler", "Voltorb", "Electrode", "Exeggcute",
    "Exeggutor", "Cubone", "Marowak", "Hitmonlee",
    "Hitmonchan", "Lickitung", "Koffing", "Weezing",
    "Rhyhorn", "Rhydon", "Chansey", "Tangela",
    "Kangaskhan", "Horsea", "Seadra", "Goldeen",
    "Seaking", "Staryu", "Starmie", "Mr. Mime",
    "Scyther", "Jynx", "Electabuzz", "Magmar",
    "Pinsir", "Tauros", "Magikarp", "Gyarados",
    "Lapras", "Ditto", "Eevee", "Vaporeon",
    "Jolteon", "Flareon", "Porygon", "Omanyte",
    "Omastar", "Kabuto", "Kabutops", "Aerodactyl",
    "Snorlax", "Articuno", "Zapdos", "Moltres",
    "Dratini", "Dragonair", "Dragonite", "Mewtwo",
    "Mew"
];

console.log("PokeRaja database loaded!");
console.log("Total Pokémon:", pokemon.length);

// Select a random Pokémon
let randomIndex = Math.floor(Math.random() * pokemon.length);

// Get its name
let selectedPokemon = pokemon[randomIndex];

// Convert number into 001, 002, 003...
let pokemonNumber = String(randomIndex + 1).padStart(3, "0");

// Find the image element
let pokemonImage = document.getElementById("pokemonImage");

// Load JPG first
pokemonImage.src = "silhouette/" + pokemonNumber + ".jpg";

// If JPG fails, try PNG
pokemonImage.onerror = function () {
    pokemonImage.onerror = function () {
        console.log("Image not found: " + pokemonNumber);
    };

    pokemonImage.src = "silhouette/" + pokemonNumber + ".png";
};

// Check the player's guess
function checkGuess() {
    let guess = document.getElementById("guessInput").value;

   if (guess.toLowerCase() === selectedPokemon.toLowerCase()) {
    document.getElementById("feedback").innerText = "Correct! Well done!";

    nextPokemon();
    } else {
        document.getElementById("feedback").innerText = "Incorrect! Try again!";
    }
}

function nextPokemon() {
    randomIndex = Math.floor(Math.random() * pokemon.length);

    selectedPokemon = pokemon[randomIndex];

    pokemonNumber = String(randomIndex + 1).padStart(3, "0");

    let pokemonImage = document.getElementById("pokemonImage");

    pokemonImage.onerror = function () {
        pokemonImage.onerror = function () {
            console.log("Image not found: " + pokemonNumber);
        };

        pokemonImage.src = "silhouette/" + pokemonNumber + ".png";
    };

    pokemonImage.src = "silhouette/" + pokemonNumber + ".jpg";

    document.getElementById("guessInput").value = "";
    document.getElementById("feedback").innerText = "";
}

console.log("CHECK GUESS FUNCTION LOADED!");