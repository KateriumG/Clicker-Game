let points = 0;
let power = 1;
let powercost = 10;
let powerreward = 1;

let isStoreOpen = false;

let Game = document.getElementById("Game");
let PointsCounter = document.getElementById("PointsCounter");
let PowerCounter = document.getElementById("PowerCounter");
let Store = document.getElementById("Store");
let PowerButton = document.getElementById("AddPower");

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
}

function AddScore(){
    //Adds points
    points += power;
    UpdateUI();
}

function SwitchStore(){
    //Opens and closes the store depending on the current state
    if (isStoreOpen) {
        Store.style.visibility = "hidden";
        isStoreOpen = !isStoreOpen;
        Game.style.float = "none";
        Game.style.width = "100%";

    } else {
        Store.style.visibility = "visible";
        isStoreOpen = !isStoreOpen;
        Game.style.float = "left";
        Game.style.width = "50%";
    }
}

function AddPower(){
    if (points>powercost || points==powercost){
        power += 1;
        points -= powercost;
        powercost = power * 1.5 * 10;
        UpdateUI();
        PowerCounter.style.visibility = "visible";
    }
}