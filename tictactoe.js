let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let gameOver = false;

let xWins = Number(localStorage.getItem("xWins")) || 0;
let oWins = Number(localStorage.getItem("oWins")) || 0;

document.getElementById("xWins").innerText = xWins;
document.getElementById("oWins").innerText = oWins;

const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function move(i) {
    if (board[i] || gameOver) return;

    board[i] = player;
    document.querySelectorAll("#board button")[i].innerText = player;

    const winCombo = checkWin();
    if (winCombo) {
        winCombo.forEach(i =>
            document.querySelectorAll("#board button")[i].classList.add("win")
        );
        document.getElementById("result").innerText =
            `🎉 Player ${player} Wins!`;

        updateScore(player);
        celebrate();
        gameOver = true;
        return;
    }

    if (!board.includes("")) {
        document.getElementById("result").innerText = "😐 It's a Draw!";
        gameOver = true;
        return;
    }

    player = player === "X" ? "O" : "X";

    if (player === "O" && document.getElementById("mode").value === "ai") {
        setTimeout(aiMove, 400);
    }
}

function checkWin() {
    for (let combo of wins) {
        if (combo.every(i => board[i] === player)) {
            return combo;
        }
    }
    return null;
}

function aiMove() {
    const empty = board
        .map((v, i) => v === "" ? i : null)
        .filter(v => v !== null);

    if (empty.length === 0) return;

    const moveIndex = empty[Math.floor(Math.random() * empty.length)];
    move(moveIndex);
}

function updateScore(p) {
    if (p === "X") {
        xWins++;
        localStorage.setItem("xWins", xWins);
        document.getElementById("xWins").innerText = xWins;
    } else {
        oWins++;
        localStorage.setItem("oWins", oWins);
        document.getElementById("oWins").innerText = oWins;
    }
}

function restart() {
    board = ["", "", "", "", "", "", "", "", ""];
    player = "X";
    gameOver = false;
    document.getElementById("result").innerText = "";

    document.querySelectorAll("#board button").forEach(b => {
        b.innerText = "";
        b.classList.remove("win");
    });
}

/* 🎉 Celebration */
function celebrate() {
    for (let i = 0; i < 30; i++) {
        const c = document.createElement("div");
        c.style.position = "fixed";
        c.style.left = Math.random() * 100 + "vw";
        c.style.top = "-10px";
        c.style.width = "8px";
        c.style.height = "8px";
        c.style.background =
            ["gold", "cyan", "lime", "pink"][Math.floor(Math.random() * 4)];
        c.style.animation = "fall 2s linear";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 2000);
    }
}
