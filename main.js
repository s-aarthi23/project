let currentPlayer = "X";
let gameActive = true;

function makeMove(cell) {
    if (cell.innerText !== "" || !gameActive) return;

    cell.innerText = currentPlayer;

    if (checkWinner()) {
        document.getElementById("status").innerText =
            "Player " + currentPlayer + " Wins! 🎉";
        gameActive = false;
        return;
    }

    if (isDraw()) {
        document.getElementById("status").innerText = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerText =
        "Player " + currentPlayer + " Turn";
}

function checkWinner() {
    let cells = document.getElementsByClassName("cell");

    let winPatterns = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // columns
        [0,4,8],[2,4,6]          // diagonals
    ];

    for (let pattern of winPatterns) {
        let [a,b,c] = pattern;

        if (
            cells[a].innerText &&
            cells[a].innerText === cells[b].innerText &&
            cells[a].innerText === cells[c].innerText
        ) {
            return true;
        }
    }
    return false;
}

function isDraw() {
    let cells = document.getElementsByClassName("cell");

    for (let cell of cells) {
        if (cell.innerText === "") return false;
    }
    return true;
}

function resetGame() {
    let cells = document.getElementsByClassName("cell");

    for (let cell of cells) {
        cell.innerText = "";
    }

    currentPlayer = "X";
    gameActive = true;
    document.getElementById("status").innerText = "Player X Turn";
}