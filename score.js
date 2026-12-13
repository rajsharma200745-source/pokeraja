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


let randomIndex;
let selectedPokemon;
let pokemonNumber;

let currentQuestion = 1;
let totalScore = 0;
let answered = false;

function loadPokemon() {
    randomIndex = Math.floor(Math.random() * pokemon.length);
    selectedPokemon = pokemon[randomIndex];

    pokemonNumber = String(randomIndex + 1).padStart(3, "0");

    let pokemonImage = document.getElementById("pokemonImage");

    pokemonImage.onerror = function () {
        pokemonImage.onerror = function () {
            document.getElementById("feedback").innerText =
                "Image not found: " + pokemonNumber;
        };

        pokemonImage.src = "silhouette/" + pokemonNumber + ".png";
    };

    pokemonImage.src = "silhouette/" + pokemonNumber + ".jpg";

    document.getElementById("guessInput").value = "";
    document.getElementById("feedback").innerText = "";
    answered = false;
}

function checkScoreGuess() {
    if (answered) return;

    let guess = document.getElementById("guessInput").value.trim();

    if (guess.toLowerCase() === selectedPokemon.toLowerCase()) {
        totalScore += 5;
        document.getElementById("feedback").innerText = "Correct! +5 points!";
    } else {
        document.getElementById("feedback").innerText =
            "Incorrect! It was " + selectedPokemon;
    }

    answered = true;

    document.getElementById("score").innerText =
        "Score: " + totalScore;

    document.getElementById("submitButton").innerText = "NEXT POKÉMON";
    document.getElementById("submitButton").onclick = nextQuestion;
}

function nextQuestion() {
    if (currentQuestion === 20) {
        showFinalScore();
        return;
    }

    currentQuestion++;

    document.getElementById("progress").innerText =
        "Question: " + currentQuestion + " / 20";

    document.getElementById("submitButton").innerText = "SUBMIT GUESS";
    document.getElementById("submitButton").onclick = checkScoreGuess;

    loadPokemon();
}

function showFinalScore() {
    document.getElementById("pokemonImage").style.display = "none";
    document.getElementById("guessInput").style.display = "none";
    document.getElementById("submitButton").style.display = "none";

    document.getElementById("feedback").innerText =
        "Round completed! Your final score is " + totalScore + " / 100!";
}

loadPokemon();
