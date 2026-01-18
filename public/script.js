// Initial game variables
let points = 0;
let power = 1;
let powercost = 10;
let powerreward = 1;
let autocost = 200;
let autoreward = 0;

let isStoreOpen = false;

let virusEventRequired = 1000;

// HTML elements
let Game = document.getElementById("Game");
let PointsCounter = document.getElementById("PointsCounter");
let PowerCounter = document.getElementById("PowerCounter");
let Store = document.getElementById("Store");
let PowerButton = document.getElementById("AddPower");
let AutoButton = document.getElementById("AddAuto");
let AutoCounter = document.getElementById("AutoCounter");
let SaveButton = document.getElementById("SaveButton");
let LoadButton = document.getElementById("LoadButton");

// Minigame - Virus Attack! - elements

let VirusNames = [
    "virus.exe",
    "malware.bat",
    "trojan.vbs",
    "ransomware.dll",
    "miner.scr",
    "freeminecraft.exe",
    "robuxgenerator.exe",
]

let VirusTitles = [
    "Hello Sucker",
    "You've been infected!",
    "I'm in your system!",
    "Virus.exe activated!",
    "Hola Amigo!",
    "Free Games Inside!",
    "G'day Mate!",
]

let VirusPhrases = [
    "Let me steal your pityful points!",
    "Stealing your points...",
    "You can't stop me!",
    "What a nice collection of points you have!",
    "Thanks for the fre points!",
    "You can't catch me!",
]

let virusInterval = 1500;

let gamey; // Interval variable for the minigame


// Update the UI elements with current values
function UpdateUI(){
    PointsCounter.textContent = "Points: " + String(points);
    PowerCounter.textContent = "Power: " + String(power);
    AutoCounter.textContent = "Auto-Power: " + String(autoreward) + " Points/sec";
    PowerButton.innerHTML = "Add +" + String(powerreward) + " Power<br>Cost: "+ String(powercost) + " Points";
    IsAvailable();
}

function IsAvailable(){
    //Checks if the player can afford the power upgrade
    if (points>=powercost){
        PowerButton.style.backgroundColor = "lightgreen";
    } else {
        PowerButton.style.backgroundColor = "white";
    }
    if (points>=autocost){
        AutoButton.style.backgroundColor = "lightgreen";
    } else {
        AutoButton.style.backgroundColor = "white";
    }
}

function AddScore(){
    //Adds points
    points += power;
    UpdateUI();
    CheckEvents();
}

function CheckEvents(){
    //Checks for special events
    if (points>=virusEventRequired){
        VirusMinigame();
    }
}

function AddAutoScore(){
    //Adds points automatically
    points += autoreward;
    UpdateUI();
}

function SwitchStore(){
    //Opens and closes the store depending on the current state
    Store.classList.toggle("active");
    Game.classList.toggle("active");
}

function AddPower(){
    // Adds power if the player can afford it
    if (points>powercost || points==powercost){
        power += 1;
        points -= powercost;
        powercost = power * 1.5 * 10;
        UpdateUI();
        PowerCounter.style.visibility = "visible";
    }
}

function AddAuto(){
    // Adds an auto clicker if the player can afford it
    if (points>=autocost || points==autocost){
        points -= autocost
        autoreward += 1;
        autocost = autoreward * 1.5 * 200;
        setInterval(AddAutoScore, 1000);
        UpdateUI();
        AutoCounter.style.visibility = "visible";
    }
}

// Save and Load functions
function SaveGame(){
    let save = {
        points: points,
        power: power,
        powercost: powercost,
        powerreward: powerreward,
        autocost: autocost,
        autoreward: autoreward
    };
    localStorage.setItem("save", JSON.stringify(save));
}

function LoadGame(){
    let savegame = JSON.parse(localStorage.getItem("save"));
    if (typeof savegame.points !== "undefined") points = savegame.points;
    if (typeof savegame.power !== "undefined"){
        power = savegame.power;
        if (power>1){
            PowerCounter.style.visibility = "visible";
        }
    }
    if (typeof savegame.powercost !== "undefined") powercost = savegame.powercost;
    if (typeof savegame.powerreward !== "undefined") powerreward = savegame.powerreward;
    if (typeof savegame.autocost !== "undefined") autocost = savegame.autocost;
    if (typeof savegame.autoreward !== "undefined") {
        autoreward = savegame.autoreward;
        if (autoreward>0){
            setInterval(AddAutoScore, 1000);
            AutoCounter.style.visibility = "visible";
        }
    }
    UpdateUI();
}

// Check for saved game on load
document.addEventListener("DOMContentLoaded", function(){
    if (localStorage.getItem("save") !== null){
        LoadButton.style.backgroundColor = "lightgreen";
    }
}
);

function AutoSave(){
    setInterval(SaveGame, 30000);
}

function VirusMinigame() {
    const Alert = document.createElement("div");
    Alert.classList.add("legalentity");
    Alert.innerHTML = `
    <div class="legalentity-header">
    <p>Virus Alert!</p>
    </div>
    <div class="legalentity-content">
    <h1>Warning!</h1>
    <p>Your system has been infected with a virus! Click on the viruses to remove them before they steal all your points! Click on the antivirus to defeat them!</p>
    <button onclick="">Got it!</button>
    </div>
    `;

    Alert.querySelector("button").onclick = function() {
        document.body.removeChild(Alert);
        StartVirusMinigame();
    };

    document.body.appendChild(Alert);
}

function StartVirusMinigame() {
    // Starts the virus minigame by creating viruses at intervals
    gamey = setInterval(() => {
        CreateMinivirus();
    }, virusInterval);

    setTimeout(() => {
        EndVirusMinigame();
    }, 30000); // End the minigame after 30 seconds
}

function EndVirusMinigame() {
    const AntiVirus = document.createElement("div");
    AntiVirus.classList.add("legalentity");

    let extraPoints = Math.floor(points * 0.25); // Reward 10% of current points

    AntiVirus.innerHTML = `
    <div class="legalentity-header">
    <p>Antivirus.exe</p>
    </div>
    <div class="legalentity-content">
    <h1>Antivirus Activated!</h1>
    <p>Click to remove all viruses! Have points ${extraPoints} for the troubles!</p>
    </div>
    `;
    AntiVirus.onclick = function() {
        const viruses = document.querySelectorAll(".virus");
        viruses.forEach(virus => {
            document.getElementById("Game").removeChild(virus);
        });
        clearInterval(gamey);
        points += extraPoints;
        virusEventRequired += 2000; // Increase the points required for the next event
        UpdateUI();
        document.body.removeChild(AntiVirus);
    };

    document.body.appendChild(AntiVirus);
}

function CreateMinivirus() {
    // Creates a small virus that steals points over time
    virusInterval = Math.max(300, virusInterval * 0.9); // Decrease interval to increase difficulty

    let EvilPhrase = VirusPhrases[Math.floor(Math.random() * VirusPhrases.length)];
    let TitlePhrase = VirusTitles[Math.floor(Math.random() * VirusTitles.length)];
    let NamePhrase = VirusNames[Math.floor(Math.random() * VirusNames.length)];

    const virus = document.createElement("div");
    virus.innerHTML =`
    <div class="virus-header">
    <p>${NamePhrase}</p>
    </div>
    <div class="virus-content">
    <h1>${TitlePhrase}</h1>
    <p>${EvilPhrase}</p>
    </div>
    `;

    virus.classList.add("virus");

    // Place the virus at a random position
    virus.style.top = Math.random() * (window.innerHeight - 100) + "px";
    virus.style.left = Math.random() * (window.innerWidth - 100) + "px";
    

    const stealing = setInterval(() => {
        stealPoints(1);
    }, 1000);

    // Remove the virus when clicked
    virus.onclick = function() {
        UpdateUI();
        clearInterval(stealing);
        document.getElementById("Game").removeChild(virus);
    };
    document.getElementById("Game").appendChild(virus);
}

function stealPoints(amount) {
    const stealAmount = Math.min(points, amount);
    points -= stealAmount;
    UpdateUI();
}