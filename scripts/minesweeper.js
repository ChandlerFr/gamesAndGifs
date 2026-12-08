let board = [];
let boardSize = 6;
let numOfMines = 7;
let mines = [];
let spacesLeft = boardSize * boardSize - numOfMines;
let playing = true;
let flags = [];
let seconds = 0;
let timerFunction;

// set up game grid
drawGameGridWithFlexbox();

// gets stored stats if anything is there
let stats = localStorage.getItem("mineSweeperStats");
if(stats != null){
    document.getElementById("winLose").innerHTML = stats;
}

function drawGameGridWithFlexbox() {
    // sets up game board
    clearInterval(timerFunction);
    let grid = document.getElementById("grid");
    grid.innerHTML = "";
    board = [];
    mines = [];
    flags = [];
    seconds = 0;
    spacesLeft = boardSize * boardSize - numOfMines;
    playing = true;
    document.getElementById("status").innerText = "Mines left: " + numOfMines;
    document.getElementById("timer").innerText = "seconds passed: " + seconds;


    for (let j = 1; j <= boardSize; j++) {
        boardRow = [];
        for (let i = 1; i <= boardSize; i++) {
            let div = document.createElement("div");
            div.id = j + "-square-" + i;
            div.className = "square";
            div.addEventListener("click", handleClickOnSquare);
            div.addEventListener("contextmenu", handleRightClickOnSquare);
            grid.appendChild(div);
            boardRow.push(div);
        }
        board.push(boardRow);
    }
}

function makeMines(id){
    // makes mines making sure not to add any around the 9 squares the player picked
    for(let i = 0; i < numOfMines; i++){
        let row = Math.floor(Math.random() * boardSize);
        let col = Math.floor(Math.random() * boardSize);
        if(mines.includes(board[row][col]) || checkInput(id, row + 1, col + 1)){
            i--;
        }
        else{
            mines.push(board[row][col]);
        }
    }
}

function checkInput(id, r, c){
    let idRow = parseInt(id[0], 10);
    let idCol = parseInt(id[id.length - 1], 10);
    for(let i = -1; i < 2; i++){
        for(let j = -1; j < 2; j++){
            if(r === (idRow + i) && c === (idCol + j)){
                return true;
            }
        }
    }
    return false;
}

function handleClickOnSquare(){
    // handles click
    if(!playing || flags.includes(event.target)) return;
    if(mines.length == 0){
        makeMines(event.target.id);
        timerFunction = setInterval(updateTimer, 1000);
    }
    if (mines.includes(event.target)){
        for(let i = 0; i < mines.length; i++){
            mines[i].className = "square mine";
            mines[i].innerText = "M";
        }
        document.getElementById("status").innerText = "You lost!";
        playing = false;
        document.getElementById("winLose").innerHTML += "<td>Lost</td><td>" + seconds + "</td>";
        localStorage.setItem("mineSweeperStats", document.getElementById("winLose").innerHTML);
    }
    else{
        revealNum(event.target.id);
    }
    if(spacesLeft == 0){
        document.getElementById("status").innerText = "You won!";
        playing = false;
        document.getElementById("winLose").innerHTML += "<td>Win</td><td>" + seconds + "</td>";
        localStorage.setItem("mineSweeperStats", document.getElementById("winLose").innerHTML);
    }
}

function updateTimer(){
    // updates timer
    if(playing){
        seconds++;
        document.getElementById("timer").innerText = "seconds passed: " + seconds;
    }
    else{
        clearInterval(timerFunction);
    }
}

function handleRightClickOnSquare(){
    // adds a mine to square on right click
    event.preventDefault();
    if(!playing) return;
    if(flags.includes(event.target)){
        flags.splice(flags.indexOf(event.target), 1);
        event.target.innerText = "";
    }
    else if(event.target.innerText == ""){
        flags.push(event.target);
        event.target.innerText = "🚩";
    }
    document.getElementById("status").innerText = "Mines left: " + (numOfMines - flags.length);
}

function revealNum(id){
    // reveals the number of mines around the given square
    // if its zero reveal all the squares around that square as well
    if(document.getElementById(id) == null || document.getElementById(id).innerText != "") return;
    let count = 0;
    let row = parseInt(id[0], 10);
    let col = parseInt(id[id.length - 1], 10);
    for(let i = -1; i < 2; i++){
        for(let j = -1; j < 2; j++){
            if(mines.includes(document.getElementById((row + i) + "-square-" + (col + j))))
            {
                count++;
            }
        }
    }
    document.getElementById(id).innerText = count;
    document.getElementById(id).style.background = "darkgreen";
    spacesLeft--;
    if(count == 0){
        for(let i = -1; i < 2; i++){
            for(let j = -1; j < 2; j++){
                tempId = ((row + i) + "-square-" + (col + j));
                if(tempId != id){
                    revealNum(tempId);
                }
            }
        }
    }
}

function resetTable(){
    localStorage.removeItem("mineSweeperStats");
    document.getElementById("winLose").innerHTML = "<tr><th>Win/Lose</th><th>Time</th></tr>";
}
