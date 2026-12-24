
const pokemon = [
    "Bulbasaur", "Ivysaur", "Venusaur", "Charmander","Charmeleon", "Charizard", "Squirtle", "Wartortle","Blastoise", "Caterpie", 
    "Metapod", "Butterfree","Weedle", "Kakuna", "Beedrill","Pidgey","Pidgeotto", "Pidgeot", "Rattata", "Raticate",
    "Spearow", "Fearow", "Ekans", "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran Female", "Nidorina", 
    "Nidoqueen","Nidoran Male", "Nidorino", "Nidoking", "Clefairy", "Clefable", "Vulpix", "Ninetales","Jigglypuff", "Wigglytuff", 
    "Zubat", "Golbat","Oddish", "Gloom", "Vileplume", "Paras","Parasect", "Venonat", "Venomoth", "Diglett",
    "Dugtrio", "Meowth", "Persian", "Psyduck","Golduck", "Mankey", "Primeape", "Growlithe","Arcanine", "Poliwag", 
    "Poliwhirl", "Poliwrath","Abra", "Kadabra", "Alakazam", "Machop","Machoke", "Machamp", "Bellsprout", "Weepinbell",
    "Victreebel", "Tentacool", "Tentacruel", "Geodude","Graveler", "Golem", "Ponyta", "Rapidash","Slowpoke", "Slowbro", 
    "Magnemite", "Magneton","Farfetch'd", "Doduo", "Dodrio", "Seel", "Dewgong", "Grimer", "Muk", "Shellder",
    "Cloyster", "Gastly", "Haunter", "Gengar","Onix", "Drowzee", "Hypno", "Krabby","Kingler", "Voltorb", 
    "Electrode", "Exeggcute","Exeggutor", "Cubone", "Marowak", "Hitmonlee","Hitmonchan", "Lickitung", "Koffing", "Weezing",
    "Rhyhorn", "Rhydon", "Chansey", "Tangela", "Kangaskhan", "Horsea", "Seadra", "Goldeen","Seaking", "Staryu", 
    "Starmie", "Mr. Mime","Scyther", "Jynx", "Electabuzz", "Magmar","Pinsir", "Tauros", "Magikarp", "Gyarados",
    "Lapras", "Ditto", "Eevee", "Vaporeon","Jolteon", "Flareon", "Porygon", "Omanyte","Omastar", "Kabuto", 
    "Kabutops", "Aerodactyl", "Snorlax", "Articuno", "Zapdos", "Moltres", "Dratini", "Dragonair", "Dragonite", "Mewtwo",
    "Mew","chikorita","bayleef","meganium","cyndaquil","quilava","typhlosion","totodile","croconaw","feraligatr",
    "sentret","furret","hoothoot","noctowl","ledyba","ledian","spinarak","ariados","crobat","chinchou",
    "lanturn","pichu","cleffa","igglybuff","togepi","togetic","natu","xatu","mareep","flaffy",
    "ampharos","bellossom","marill","azumarill","sudowoodo","politoed","hoppip","skiploom","jumpluff","aipom",
    "sunkern","sunflora","yanma","wooper","quagsire","espeon","umbreon","murkrow","slowking","misdreavus",
    "unown","wobbuffet","girafarig","pineco","forretress","dunsparce","gligar","steelix","snubbull","granbull",
    "qwilfish","scizor","shuckle","heracross","sneasel","teddiursa","ursaring","slugma","magcargo","swinub",
    "piloswine","corsola","remoraid","octillery","delibird","mantine","skarmory","houndour","houndoom","kingdra",
    "phanpy","donphan","porygon2","stantler","smeargle","tyrogue","hitmontop","smoochum","elekid","magby",
    "miltank","blissey","raikou","entei","suicune","larvitar","pupitar","tyranitar","lugia","ho-oh",
    "celebi","treecko","grovyle","sceptile","torchic","combusken","blaziken","mudkip","marshtomp","swampert",
    "poochyena","mightyena","zigzagoon","linoone","wurmple","silcoon","beautifly","cascoon","dustox","lotad",
    "lombre","ludicolo","seedot","nuzleaf","shiftry","taillow","swellow","wingull","pelipper","ralts",
    "kirlia","gardevoir","surskit","masquerain","shroomish","breloom","slakoth","vigoroth","slaking","nincada",
    "ninjask","shedinja","whismur","loudred","exploud","makuhita","hariyama","azurill","nosepass","skitty",
    "delcatty","sableye","mawile","aron","lairon","aggron","meditite","medicham","electrike","manectric",
    "plusle","minun","volbeat","illumise","roselia","gulpin","swalot","carvanha","sharpedo","wailmer",
    "wailord","numel","camerupt","torkoal","spoink","grumpig","spinda","trapinch","vibrava","flygon",
    "cacnea","cacturne","swablu","altaria","zangoose","seviper","lunatone","solrock","barboach","whiscash",
    "corphish","crawdaunt","baltoy","claydol","lileep","cradily","anorith","armaldo","feebas","milotic",
    "castform","kecleon","shuppet","banette","duskull","dusclops","tropius","chimecho","absol","wynaut",
    "snorunt","glalie","spheal","sealeo","walrein","clamperl","huntail","gorebyss","relicanth","luvdisc",
    "bagon","shelgon","salamence","beldum","metang","metagross","regirock","regice","registeel","latias",
    "latios","kyogre","groudon","rayquaza","jirachi","deoxys","turtwig","grotle","torterra","chimchar",
    "monferno","infernape","piplup","prinplup","empoleon","starly","staravia","staraptor","bidoof","bibarel",
    "kricketot","kricketune","shinx","luxio","luxray","budew","roserade","cranidos","rampardos","shieldon",
    "bastiodon","burmy","wormadam","mothim","combee","vespiquen","pachirisu","buizel","floatzel","cherubi",
    "cherrim","shellos","gastrodon","ambipom","drifloon","drifblim","buneary","lopunny","mismagius","honchkrow",
    "glameow","purugly","chingling","stunky","skuntank","bronzor","bronzong","bonsly","Mime Jr.","happiny",
    "chatot","spiritomb","gible","gabite","garchomp","munchlax","riolu","lucario","hippopotas","hippowdon",
    "skorupi","drapion","croagunk","toxicroak","carnivine","finneon","lumineon","mantyke","snover","abomasnow",
    "weavile","magnezone","lickilicky","rhyperior","tangrowth","electivire","magmortar","togekiss","yanmega","leafeon",
    "glaceon","gliscor","mamoswine","porygon-z","gallade","probopass","dusknoir","froslass","rotom","uxie",
    "mesprit","azelf","dialga","palkia","heatran","regigigas","giratina","cresselia","phione","manaphy",
    "darkrai","shaymin","arceus",
    "victini","snivy","servine","serperior","tepig","pignite","emboar","oshawott","dewott","samurott",
    "patrat","watchog","lillipup","herdier","stoutland","purrloin","liepard","pansage","simisage","pansear",
    "simisear","panpour","simipour","munna","musharna","pidove","tranquill","unfezant","blitzle","zebstrika",
    "roggenrola","boldore","gigalith","woobat","swoobat","drilbur","excadrill","audino","timburr","gurdurr",
    "conkeldurr","tympole","palpitoad","seismitoad","throh","sawk","sewaddle","swadloon","leavanny","venipede",
    "whirlipede","scolipede","cottonee","whimsicott","petilil","lilligant","basculin","sandile","krokorok","krookodile",
    "darumaka","darmanitan","maractus","dwebble","crustle","scraggy","scrafty","sigilyph","yamask","cofagrigus",
    "tirtouga","carracosta","archen","archeops","trubbish","garbodor","zorua","zoroark","minccino","cinccino",
    "gothita","gothorita","gothitelle","solosis","duosion","reuniclus","ducklett","swanna","vanillite","vanillish",
    "vanilluxe","deerling","sawsbuck","emolga","karrablast","escavalier","foongus","amoonguss","frillish","jellicent",
    "alomomola","joltik","galvantula","ferroseed","ferrothorn","klink","klang","klinklang","tynamo","eelektrik",
    "eelektross","elgyem","beheeyem","litwick","lampent","chandelure","axew","fraxure","haxorus","cubchoo",
    "beartic","cryogonal","shelmet","accelgor","stunfisk","mienfoo","mienshao","druddigon","golett","golurk",
    "pawniard","bisharp","bouffalant","rufflet","braviary","vullaby","mandibuzz","heatmor","durant","deino",
    "zweilous","hydreigon","larvesta","volcarona","cobalion","terrakion","virizion","tornadus","thundurus","reshiram",
    "zekrom","landorus","kyurem","keldeo","meloetta","genesect","chespin","quilladin","chesnaught","fennekin",
    "braixen","delphox","froakie","frogadier","greninja","bunnelby","diggersby","fletchling","fletchinder","talonflame",
    "scatterbug","spewpa","vivillon","litleo","pyroar","flabebe","floette","florges","skiddo","gogoat",
    "pancham","pangoro","furfrou","espurr","meowstic","honedge","doublade","aegislash","spritzee","aromatisse",
    "swirlix","slurpuff","inkay","malamar","binacle","barbaracle","skrelp","dragalge","clauncher","clawitzer",
    "helioptile","heliolisk","tyrunt","tyrantrum","amaura","aurorus","sylveon","hawlucha","dedenne","carbink",
    "goomy","sliggoo","goodra","klefki","phantump","trevenant","pumpkaboo","gourgeist","bergmite","avalugg",
    "noibat","noivern","xerneas","yveltal","zygarde","diancie","hoopa","volcanion","rowlet","dartrix",
    "decidueye","litten","torracat","incineroar","popplio","brionne","primarina","pikipek","trumbeak","toucannon",
    "yungoos","gumshoos","grubbin","charjabug","vikavolt","crabrawler","crabominable","oricorio","cutiefly","ribombee",
    "rockruff","lycanroc","wishiwashi","mareanie","toxapex","mudbray","mudsdale","dewpider","araquanid","fomantis",
    "lurantis","morelull","shiinotic","salandit","salazzle","stufful","bewear","bounsweet","steenee","tsareena",
    "comfey","oranguru","passimian","wimpod","golisopod","sandygast","palossand","pyukumuku","type: null","silvally",
    "minior","komala","turtonator","togedemaru","mimikyu","bruxish","drampa","dhelmise","jangmo-o","hakamo-o",
    "kommo-o","tapu koko","tapu lele","tapu bulu","tapu fini","cosmog","cosmoem","solgaleo","lunala","nihilego",
    "buzzwole","pheromosa","xurkitree","celesteela","kartana","guzzlord","necrozma","magearna","marshadow","poipole",
    "naganadel","stakataka","blacephalon","zeraora","meltan","melmetal","grookey","thwackey","rillaboom","scorbunny",
    "raboot","cinderace","sobble","drizzile","inteleon","skwovet","greedent","rookidee","corvisquire","corviknight",
    "blipbug","dottler","orbeetle","nickit","thievul","gossifleur","eldegoss","wooloo","dubwool","chewtle",
    "drednaw","yamper","boltund","rolycoly","carkol","coalossal","applin","flapple","appletun","silicobra",
    "sandaconda","cramorant","arrokuda","barraskewda","toxel","toxtricity","sizzlipede","centiskorch","clobbopus","grapploct",
    "sinistea","polteageist","hatenna","hattrem","hatterene","impidimp","morgrem","grimmsnarl","obstagoon","perrserker",
    "cursola","sirfetch'd","mr. rime","runerigus","milcery","alcremie","falinks","pincurchin","snom","frosmoth",
    "stonjourner","eiscue","indeedee","morpeko","cufant","copperajah","dracozolt","arctozolt","dracovish","arctovish",
    "duraludon","dreepy","drakloak","dragapult","zacian","zamazenta","eternatus","kubfu","urshifu","zarude",
    "regieleki","regidrago","glastrier","spectrier","calyrex","wyrdeer","kleavor","ursaluna","basculegion","sneasler",
    "overqwil","enamorus","sprigatito","floragato","meowscarada","fuecoco","crocalor","skeledirge","quaxly","quaxwell",
    "quaquaval","lechonk","oinkologne","tarountula","spidops","nymble","lokix","pawmi","pawmo","pawmot",
    "tandemaus","maushold","fidough","dachsbun","smoliv","dolliv","arboliva","squawkabilly","nacli","naclstack",
    "garganacl","charcadet","armarouge","ceruledge","tadbulb","bellibolt","wattrel","kilowattrel","maschiff","mabosstiff",
    "shroodle","grafaiai","bramblin","brambleghast","toedscool","toedscruel","klawf","capsakid","scovillain","rellor",
    "rabsca","flittle","espathra","tinkatink","tinkatuff","tinkaton","wiglett","wugtrio","bombirdier","finizen",
    "palafin","varoom","revavroom","cyclizar","orthworm","glimmet","glimmora","greavard","houndstone","flamigo",
    "cetoddle","cetitan","veluza","dondozo","tatsugiri","annihilape","clodsire","farigiraf","dudunsparce","kingambit",
    "great tusk","scream tail","brute bonnet","flutter mane","slither wing","sandy shocks","iron treads","iron bundle","iron hands","iron jugulis",
    "iron moth","iron thorns","frigibax","arctibax","baxcalibur","gimmighoul","gholdengo","wo-chien","chien-pao","ting-lu",
    "chi-yu","roaring moon","iron valiant","koraidon","miraidon","walking wake","iron leaves","dipplin","poltchageist","sinistcha",
    "okidogi","munkidori","fezandipiti","ogerpon","archaludon","hydrapple","gouging fire","raging bolt","iron boulder","iron crown",
    "terapagos","pecharunt"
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


// Preload Pokémon images
function preloadPokemonImage(path) {
    let image = new Image();
    let extensions = ["jpg", "png"];
    let index = 0;

    image.onerror = function () {
        index++;

        if (index < extensions.length) {
            image.src = path + "." + extensions[index];
        }
    };

    image.src = path + "." + extensions[index];
}

// Preload current real image and upcoming silhouettes
function preloadUpcomingPokemon() {

    // Preload current Pokémon's real image
    preloadPokemonImage(
        "no-silhouette/real-" + pokemonNumber
    );

    // Preload up to 3 upcoming Pokémon silhouettes
    for (let i = 0; i < Math.min(3, remainingPokemon.length); i++) {

        let nextPokemon = remainingPokemon[i];

        let nextNumber = String(
            pokemon.indexOf(nextPokemon) + 1
        ).padStart(3, "0");

        preloadPokemonImage(
            "silhouette/" + nextNumber
        );
    }
}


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

    preloadUpcomingPokemon();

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
