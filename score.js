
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

// Sounds
const correctSound = new Audio("sounds/correct.wav");
const wrongSound = new Audio("sounds/wrong.wav");
const victorySound = new Audio("sounds/vistory.wav");
const loseSound = new Audio("sounds/lose.wav");

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

// Game variables
let selectedPokemon;
let pokemonNumber;

let currentQuestion = 1;
let totalScore = 0;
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
            image.style.display = "none";
            console.log("Image not found:", path);
        }
    };

    image.style.display = "block";
    image.src = path + "." + extensions[index];
}

// Start the 10-second timer
function startTimer() {
    clearInterval(timerInterval);

    timerValue = 20;

    document.getElementById("timer").innerText =
        "Time: " + timerValue + "s";

    timerInterval = setInterval(function () {
        timerValue--;

        document.getElementById("timer").innerText =
            "Time: " + timerValue + "s";

        if (timerValue <= 0) {
            clearInterval(timerInterval);
            handleScoreAnswer(false, true);
        }

    }, 1000);
}

// Load a Pokémon
function loadPokemon() {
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
    document.getElementById("guessInput").disabled = false;
    document.getElementById("submitButton").disabled = false;

    document.getElementById("feedback").innerText = "";

    answered = false;

    startTimer();
    setTimeout(() => {
    document.getElementById("guessInput").focus();
}, 100);
}

// Check the player's guess
function checkScoreGuess() {
    if (answered) return;

    let guess = document.getElementById("guessInput")
        .value.trim();

    if (guess.toLowerCase() === selectedPokemon.toLowerCase()) {
        totalScore++;

        playSound(correctSound);

        handleScoreAnswer(true);
    } else {
        handleScoreAnswer(false);
    }

    document.getElementById("score").innerText =
        "Score: " + totalScore;
}

// Handle correct, wrong or timed-out answers
function handleScoreAnswer(isCorrect, timedOut = false) {
    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    document.getElementById("guessInput").disabled = true;
    document.getElementById("submitButton").disabled = true;

    if (!isCorrect) {
        playSound(wrongSound);
    }

    showAnswerPopup(isCorrect, timedOut);
}

// Show the answer popup
function showAnswerPopup(isCorrect, timedOut = false) {
    if (isCorrect) {
        document.getElementById("popupTitle").innerText =
            "CORRECT!";

        document.getElementById("popupMessage").innerText =
            "It's " + selectedPokemon + "! +1 point!";
    } else {
        document.getElementById("popupTitle").innerText =
            timedOut ? "TIME'S UP!" : "WRONG ANSWER!";

        document.getElementById("popupMessage").innerText =
            "It was " + selectedPokemon + "!";
    }

    let realImage = document.getElementById("realPokemonImage");

    loadImageWithFallback(
        realImage,
        "no-silhouette/real-" + pokemonNumber
    );

    console.log("Real image path:", realImage.src);

    document.getElementById("answerPopup").style.display =
        "flex";
}

// Next Pokémon button
function nextScorePokemon() {
    document.getElementById("answerPopup").style.display =
        "none";

    if (currentQuestion === 10) {
        showFinalScore();
        return;
    }

    currentQuestion++;

    document.getElementById("progress").innerText =
        "Question: " + currentQuestion + " / 10";

    loadPokemon();
}

// Show final score
function showFinalScore() {
    clearInterval(timerInterval);

    document.getElementById("timer").innerText = "";

    document.getElementById("resultTitle").innerText =
        totalScore >= 6 ? "VICTORY!" : "GAME OVER!";

    document.getElementById("finalScore").innerText =
        totalScore + " / 10";

    document.getElementById("resultMessage").innerText =
        totalScore >= 6
            ? "Amazing! You won PokeRaja Score Mode!"
            : "Good try! Better luck next time!";

    document.getElementById("scoreResultPopup").style.display =
        "flex";

    if (totalScore >= 6) {
        playSound(victorySound);
    } else {
        playSound(loseSound);
    }
}

// Restart Score Mode
function restartScoreGame() {
    clearInterval(timerInterval);

    currentQuestion = 1;
    totalScore = 0;
    answered = false;

    remainingPokemon = [...pokemon];

    document.getElementById("score").innerText = "Score: 0";

    document.getElementById("progress").innerText =
        "Question: 1 / 10";

    document.getElementById("answerPopup").style.display =
        "none";

    document.getElementById("scoreResultPopup").style.display =
        "none";

    document.getElementById("pokemonImage").style.display =
        "block";

    document.getElementById("guessInput").disabled = false;
    document.getElementById("submitButton").disabled = false;

    loadPokemon();
}

// Start the game
loadPokemon();

console.log("PokeRaja Score Mode loaded!");



function spellingDistance(a, b) {
    let matrix = [];

    for (let i = 0; i <= a.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= b.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            let cost = a[i - 1] === b[j - 1] ? 0 : 1;

            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }

    return matrix[a.length][b.length];
}

function showScoreSpellingHint() {
    let guess = document.getElementById("guessInput")
        .value.trim().toLowerCase();

    let answer = selectedPokemon.toLowerCase();

    let hint = document.getElementById("spellingHint");
    let button = document.getElementById("hintButton");

    if (
        answered ||
        guess.length < 3 ||
        guess === answer ||
        spellingDistance(guess, answer) > 2
    ) {
        hint.style.display = "none";
        button.style.display = "none";
        return;
    }

    document.getElementById("suggestedName").innerText =
        selectedPokemon;

    hint.style.display = "block";
    button.style.display = "inline-block";
}

function useScoreSpellingHint() {
    document.getElementById("guessInput").value =
        selectedPokemon;

    document.getElementById("spellingHint").style.display = "none";
    document.getElementById("hintButton").style.display = "none";

    document.getElementById("guessInput").focus();
}

document.addEventListener("keydown", function(event) {
    if (event.key !== "Enter") return;

    const popup = document.getElementById("answerPopup");

    if (popup.style.display === "flex") {
        event.preventDefault();
        document.getElementById("nextPokemonButton").click();
        return;
    }

    const input = document.getElementById("guessInput");

    if (document.activeElement === input) {
        event.preventDefault();

        const hintButton = document.getElementById("hintButton");

        if (hintButton.style.display !== "none") {
            useScoreSpellingHint();
        } else {
            checkScoreGuess();
        }
    }
});
