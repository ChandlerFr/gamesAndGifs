let savedGifs = JSON.parse(localStorage.getItem("gifs"));
let randomGifs = [];
// sets inital saved gifs to the ones on local storage if there are any there
if(savedGifs == null){
    randomGifs = [
        "https://giphy.com/embed/AXmgkbAArNg6A",
        "https://giphy.com/embed/ljUXHv2x2BpjG",
        "https://giphy.com/embed/qQWufo6HvuGtO",
        "https://giphy.com/embed/YQCp9d6HrlnoI",
        "https://giphy.com/embed/VAzhi9GfotTXy",
        "https://giphy.com/embed/wsJHi6a1JwoXC",
        "https://giphy.com/embed/rnkSmbEKJQ73W",
        "https://giphy.com/embed/dBNnorhWYpoxG"
    ];
}
else{
    randomGifs = savedGifs;
}
// initial randomization of shown gif
randomize();

function randomize(){
    // randomize shown gif to a gif that is not currently shown
    let randomIndex = Math.floor(Math.random() * randomGifs.length);
    while(randomGifs.length != 1 && randomIndex == randomGifs.indexOf(document.getElementById("gif").src)){
        randomIndex = Math.floor(Math.random() * randomGifs.length);
    }
    document.getElementById("gif").src = randomGifs[randomIndex];
}

function updateGifs(){
    // Called to add a gif to the list via the form
    if(!document.getElementById("userLink").value.includes("giphy")){
        document.getElementById("addGifs").innerText = "That is not a giphy link";
        return;
    }
    event.preventDefault();
    document.getElementById("addGifs").innerText = "Add gifs via this input";
    randomGifs.push(document.getElementById("userLink").value);
    document.getElementById("gif").src = document.getElementById("userLink").value;
    document.getElementById("userLink").value = "";
}

function saveList(){
    // saves list to localStorage
    let gifs = JSON.stringify(randomGifs);
    localStorage.setItem("gifs", gifs);
}

function clearGifs(){
    // resets saved gifs to original list
    document.getElementById("addGifs").innerText = "Add gifs via this input";
    localStorage.removeItem("gifs");
    randomGifs = [
        "https://giphy.com/embed/AXmgkbAArNg6A",
        "https://giphy.com/embed/ljUXHv2x2BpjG",
        "https://giphy.com/embed/qQWufo6HvuGtO",
        "https://giphy.com/embed/YQCp9d6HrlnoI",
        "https://giphy.com/embed/VAzhi9GfotTXy",
        "https://giphy.com/embed/wsJHi6a1JwoXC",
        "https://giphy.com/embed/rnkSmbEKJQ73W",
        "https://giphy.com/embed/dBNnorhWYpoxG"
    ];
    randomize();
}

function removeGif(){
    // removes current shown gif if there are enough gifs to do so
    if(randomGifs.length <= 1){
        document.getElementById("addGifs").innerText = "You are out of gifs! Add gifs via this input";
        return;
    }
    randomGifs.splice(randomGifs.indexOf(document.getElementById("gif").src), 1)
    randomize();
}
