// Initial game variables
let points = 0;
let power = 1;
let powercost = 10;
let powerreward = 1;
let autocost = 200;
let autoreward = 0;

let isStoreOpen = false;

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


// Update the UI elements with current values
function UpdateUI(){
    PointsCounter.textContent = "Points: " + String(points);
    PowerCounter.textContent = "Power: " + String(power);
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
    CreateMinivirus();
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
    if (points>=autocost){
        points -= autocost
        autoreward += 1;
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
    
}

function CreateMinivirus() {
    // Creates a small virus that steals points over time
    const virus = document.createElement("div");
    virus.innerHTML =`
    <h1>Hello Sucker</h1>
    <p>Let me steal your pityful points!</p>
    `;

    virus.classList.add("virus");

    // Style the virus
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