let suits = ["♠️", "♥️", "♦️", "♣️"];
let cards = ["2-2", "3-3", "4-4", "5-5", "6-6", "7-7", "8-8", "9-9", "10-10", "10-Jack", "10-Queen", "10-King", "11-Ace"];
let deck = [];
let playerHand = [];
let player = document.getElementById("player");
player.innerHTML = "";
let computerHand = [];
let computer = document.getElementById("computer");
computer.innerHTML = "";
let playerScore = 0;
let computerScore = 0;
let playing = true;
let hiddenCard = "";

// gets stats from localstorage if anything is there
let stats = localStorage.getItem("stats");
if(stats != null){
    document.getElementById("winLose").innerHTML = stats;
}

// set up inital game
makeGame();

function makeGame(){
    // sets up the game
    document.getElementById("status").innerText = "";
    playing = true;
    deck = [];
    playerHand = [];
    computerHand = [];
    player.innerHTML = "";
    computer.innerHTML = "";
    playerScore = 0;
    computerScore = 0;
    let tempDeck = [];
    for(j = 0; j < suits.length; j++){
        for(let i = 0; i < cards.length; i++){
            tempDeck.push(cards[i] + suits[j]);
        }
    }
    while(tempDeck.length != 0){
        index = Math.floor(Math.random() * tempDeck.length);
        deck.push(tempDeck[index]);
        tempDeck.splice(index, 1);
    }
    drawCard(playerHand, player);
    drawCard(playerHand, player);
    drawCard(computerHand, computer);
    drawCard(computerHand, computer);
}

function drawCard(hand, parent){
    //adds a card from the deck to hand
    let newCard = deck.pop();
    let div = document.createElement("div");
    hand.push(div);
    div.className = "card";
    parent.appendChild(div);
    if(parent == computer){
        if(hand.length == 1){
            div.innerText = "?";
            div.style.fontSize = "24px";
            hiddenCard = newCard;
        }
        else{
            div.innerText = newCard.split("-")[1];
            computerScore += Number(newCard.split("-")[0]);
        }
        document.getElementById("computerTotal").innerText = "Computer total: " + computerScore;
    }
    else{
        div.innerText = newCard.split("-")[1];
        playerScore += Number(newCard.split("-")[0]);
        document.getElementById("playerTotal").innerText = "Player total: " + playerScore;
    }
}

document.getElementById("deck").addEventListener("click", handleClickOnDeck);
function handleClickOnDeck(){
    // handles click on deck
    if(!playing) return;
    drawCard(playerHand, player);
    if(playerScore > 21){
        for(let i = 0; i < playerHand.length; i++){
            if(playerHand[i].innerText.includes("Ace")){
                playerHand[i].innerText = playerHand[i].innerText.toLowerCase();
                playerScore -= 10;
                document.getElementById("playerTotal").innerText = "Player total: " + playerScore;
                return;
            }
        }
        document.getElementById("status").innerText = "You lost!";
        document.getElementById("winLose").innerHTML += "<td>Lose</td><td>" + playerScore + "</td>";
        playing = false;
        localStorage.setItem("stats", document.getElementById("winLose").innerHTML);
    }
    else if(playerScore == 21){
        computerTurn();
    }
}

function computerTurn(){
    // computer turn
    if(!playing)return;
    playing = false;
    computerHand[0].innerText = hiddenCard.split("-")[1];
    computerHand[0].style.fontSize = "16px";
    computerScore += Number(hiddenCard.split("-")[0]);
    document.getElementById("computerTotal").innerText = "Computer total: " + computerScore;
    while(computerScore < playerScore){
        drawCard(computerHand, computer);
        if(computerScore > 21){
            for(let i = 0; i < computerHand.length; i++){
                if(computerHand[i].innerText.includes("Ace")){
                    computerHand[i].innerText = computerHand[i].innerText.toLowerCase();
                    computerScore -= 10;
                    document.getElementById("computerTotal").innerText = "Computer total: " + computerScore;
                }
            }
        }
    }
    if(computerScore > 21){
        document.getElementById("status").innerText = "You won!";
        document.getElementById("winLose").innerHTML += "<td>Win</td><td>" + playerScore + "</td>";
    }
    else if(playerScore == computerScore){
        document.getElementById("status").innerText = "Its a tie!";
        document.getElementById("winLose").innerHTML += "<td>Tie</td><td>" + playerScore + "</td>";
    }
    else{
        document.getElementById("status").innerText = "You lost!";
        document.getElementById("winLose").innerHTML += "<td>Lose</td><td>" + playerScore + "</td>";
    }
    localStorage.setItem("stats", document.getElementById("winLose").innerHTML);
}

function resetTable(){
    localStorage.removeItem("stats");
    document.getElementById("winLose").innerHTML = "<tr><th>Win/Lose</th><th>Points</th></tr>";
}
