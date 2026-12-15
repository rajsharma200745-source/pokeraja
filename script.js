const correctSound = new Audio("sounds/correct.wav");
const wrongSound = new Audio("sounds/wrong.wav");

function playSound(sound) {
    sound.currentTime = 0;
    sound.play();
}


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

// Game variables
let selectedPokemon;
let pokemonNumber;

let hearts = 3;
let correctGuesses = 0;
let answered = false;
let timerValue = 10;
let timerInterval;

let remainingPokemon = [...pokemon];

// Load JPG first, then PNG
function loadImageWithFallback(image, path) {
    let extensions = ["jpg", "png"];
    let index = 0;

    image.onerror = function () {
        index++;

        if (index < extensions.length) {
            image.src = path + "." + extensions[index];
        } else {
            image.onerror = null;
            console.log("Image not found:", path);
        }
    };

    image.src = path + "." + extensions[index];
}

// Update hearts
function updateHearts() {
    document.getElementById("hearts").innerText =
        "❤️ ".repeat(hearts);
}

// Start timer
function startTimer() {
    clearInterval(timerInterval);

    timerValue = 10;

    document.getElementById("timer").innerText =
        "Time: " + timerValue + "s";

    timerInterval = setInterval(function () {
        timerValue--;

        document.getElementById("timer").innerText =
            "Time: " + timerValue + "s";

        if (timerValue <= 0) {
            clearInterval(timerInterval);
            handleWrongAnswer(true);
        }

    }, 1000);
}

// Load a new Pokémon
function loadPokemon() {
    if (remainingPokemon.length === 0) {
        remainingPokemon = [...pokemon];
    }

    let randomIndex = Math.floor(
        Math.random() * remainingPokemon.length
    );

    selectedPokemon = remainingPokemon.splice(
        randomIndex, 1
    )[0];

    let originalIndex = pokemon.indexOf(selectedPokemon);

    pokemonNumber = String(originalIndex + 1).padStart(3, "0");

    let pokemonImage = document.getElementById("pokemonImage");

    loadImageWithFallback(
        pokemonImage,
        "silhouette/" + pokemonNumber
    );

    document.getElementById("guessInput").value = "";
    document.getElementById("feedback").innerText = "";

    document.getElementById("guessInput").disabled = false;
    document.getElementById("submitButton").disabled = false;

    answered = false;

    startTimer();
}

// Check answer
function checkGuess() {
    if (answered) return;

    let guess = document.getElementById("guessInput")
        .value.trim();

    if (guess.toLowerCase() === selectedPokemon.toLowerCase()) {
        correctGuesses++;

        playSound(correctSound);

        showAnswerPopup(true);

    } else {
        handleWrongAnswer(false);
    }
}

// Wrong answer or timeout
function handleWrongAnswer(timedOut) {
    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    hearts--;

    updateHearts();

    playSound(wrongSound);

    showAnswerPopup(false, timedOut);
}

// Show answer popup
function showAnswerPopup(isCorrect, timedOut = false) {
    answered = true;

    clearInterval(timerInterval);

    document.getElementById("guessInput").disabled = true;
    document.getElementById("submitButton").disabled = true;

    if (isCorrect) {
        document.getElementById("popupTitle").innerText =
            "CORRECT!";

        document.getElementById("popupMessage").innerText =
            "Correct! It's " + selectedPokemon + "!";
    } else {
        document.getElementById("popupTitle").innerText =
            timedOut ? "TIME'S UP!" : "WRONG ANSWER!";

        document.getElementById("popupMessage").innerText =
            "It was " + selectedPokemon + "!";
    }

    let realImage = document.getElementById("realPokemonImage");

    realImage.style.display = "block";

    loadImageWithFallback(
        realImage,
        "no-silhouette/real-" + pokemonNumber
    );

    document.getElementById("nextPokemonButton").innerText =
        hearts <= 0 ? "SEE RESULTS" : "NEXT POKÉMON";

    document.getElementById("answerPopup").style.display =
        "flex";
}

// Next Pokémon button
function nextPokemon() {
    document.getElementById("answerPopup").style.display =
        "none";

    if (hearts <= 0) {
        showGameOver();
        return;
    }

    loadPokemon();
}

// Game Over
function showGameOver() {
    clearInterval(timerInterval);

    document.getElementById("finalGuesses").innerText =
        correctGuesses;

    document.getElementById("gameOverPopup").style.display =
        "flex";
}

// Restart game
function restartGame() {
    clearInterval(timerInterval);

    hearts = 3;
    correctGuesses = 0;
    answered = false;

    remainingPokemon = [...pokemon];

    updateHearts();

    document.getElementById("gameOverPopup").style.display =
        "none";

    document.getElementById("answerPopup").style.display =
        "none";

    loadPokemon();
}

// Start game
updateHearts();
loadPokemon();

console.log("PokeRaja Unlimited Mode loaded!");
