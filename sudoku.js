let solution = [];
let puzzle = [];
let timer = 0;
let interval;
let hintsUsed = 0;

const baseGrid = [
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [4, 5, 6, 7, 8, 9, 1, 2, 3],
    [7, 8, 9, 1, 2, 3, 4, 5, 6],
    [2, 3, 4, 5, 6, 7, 8, 9, 1],
    [5, 6, 7, 8, 9, 1, 2, 3, 4],
    [8, 9, 1, 2, 3, 4, 5, 6, 7],
    [3, 4, 5, 6, 7, 8, 9, 1, 2],
    [6, 7, 8, 9, 1, 2, 3, 4, 5],
    [9, 1, 2, 3, 4, 5, 6, 7, 8]
];

// ---------- UTIL ----------
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

// ---------- GENERATE SUDOKU ----------
function generateSudoku(removeCount) {
    let grid = JSON.parse(JSON.stringify(baseGrid));

    shuffle(grid);
    for (let i = 0; i < 9; i++) shuffle(grid[i]);

    solution = JSON.parse(JSON.stringify(grid));
    puzzle = JSON.parse(JSON.stringify(grid));

    let removed = 0;
    while (removed < removeCount) {
        let r = Math.floor(Math.random() * 9);
        let c = Math.floor(Math.random() * 9);
        if (puzzle[r][c] !== "") {
            puzzle[r][c] = "";
            removed++;
        }
    }
}

// ---------- START GAME ----------
function startGame() {
    clearInterval(interval);
    timer = 0;
    hintsUsed = 0;
    document.getElementById("timer").innerText = 0;
    document.getElementById("score").innerText = 0;
    document.getElementById("result").innerText = "";

    interval = setInterval(() => {
        timer++;
        document.getElementById("timer").innerText = timer;
    }, 1000);

    const level = document.getElementById("difficulty").value;
    const removeMap = { easy: 30, medium: 40, hard: 50 };
    generateSudoku(removeMap[level]);
    buildBoard();
}

// ---------- BUILD BOARD ----------
function buildBoard() {
    const table = document.getElementById("sudoku");
    table.innerHTML = "";

    for (let r = 0; r < 9; r++) {
        const row = document.createElement("tr");
        for (let c = 0; c < 9; c++) {
            const cell = document.createElement("td");
            if (puzzle[r][c] !== "") {
                cell.innerHTML = `<input value="${puzzle[r][c]}" disabled class="fixed">`;
            } else {
                cell.innerHTML =
                    `<input maxlength="1" oninput="validate(this,${r},${c})">`;
            }
            row.appendChild(cell);
        }
        table.appendChild(row);
    }
}

// ---------- VALIDATION ----------
function validate(inp, r, c) {
    inp.classList.remove("error");
    if (inp.value && Number(inp.value) !== solution[r][c]) {
        inp.classList.add("error");
    }
}

// ---------- CHECK + SCORE ----------
function check() {
    let correct = true;
    document.querySelectorAll("input").forEach((inp, i) => {
        const r = Math.floor(i / 9);
        const c = i % 9;
        if (Number(inp.value) !== solution[r][c]) {
            inp.classList.add("error");
            correct = false;
        }
    });

    if (correct) {
        clearInterval(interval);
        const score = Math.max(0, 1000 - timer * 2 - hintsUsed * 50);
        document.getElementById("score").innerText = score;
        document.getElementById("result").innerText =
            `🎉 Solved! Final Score: ${score}`;
        celebrate();
    } else {
        document.getElementById("result").innerText =
            "❌ Errors found. Keep trying!";
    }
}

// ---------- HINT ----------
function hint() {
    const inputs = document.querySelectorAll("input");
    for (let i = 0; i < inputs.length; i++) {
        if (!inputs[i].value) {
            const r = Math.floor(i / 9);
            const c = i % 9;
            inputs[i].value = solution[r][c];
            inputs[i].disabled = true;
            inputs[i].classList.add("fixed");
            hintsUsed++;
            break;
        }
    }
}

// ---------- INIT ----------
startGame();
