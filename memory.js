let first = null;
let second = null;
let lock = false;
let matched = 0;
let timer = 0;
let interval;
let moves = 0;
let currentLevel = "easy";

const configs = {
    easy: { size: 4, symbols: ["🍎", "🍌", "🍇", "🍓"] },
    medium: { size: 4, symbols: ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝"] },
    hard: { size: 5, symbols: ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝", "🍍", "🍉"] }
};

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function startGame() {
    clearInterval(interval);
    timer = 0;
    moves = 0;
    matched = 0;
    first = second = null;
    lock = false;

    document.getElementById("timer").innerText = 0;
    document.getElementById("score").innerText = 0;
    document.getElementById("msg").innerText = "";

    interval = setInterval(() => {
        timer++;
        document.getElementById("timer").innerText = timer;
    }, 1000);

    currentLevel = document.getElementById("level").value;
    const { size, symbols } = configs[currentLevel];

    const cards = shuffle([...symbols, ...symbols]);
    const grid = document.getElementById("grid");
    grid.innerHTML = "";
    grid.style.gridTemplateColumns = `repeat(${size}, 70px)`;

    cards.forEach(sym => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
      <div class="face front">?</div>
      <div class="face back">${sym}</div>
    `;

        card.onclick = () => flip(card, sym, cards.length);
        grid.appendChild(card);
    });

    loadLeaderboard();
}

function flip(card, sym, total) {
    if (lock || card.classList.contains("matched") || card === first) return;

    card.classList.add("flip");

    if (!first) {
        first = card;
    } else {
        second = card;
        lock = true;
        moves++;

        if (
            first.querySelector(".back").innerText ===
            second.querySelector(".back").innerText
        ) {
            first.classList.add("matched");
            second.classList.add("matched");
            matched += 2;
            reset();

            if (matched === total) finishGame();
        } else {
            setTimeout(() => {
                first.classList.remove("flip");
                second.classList.remove("flip");
                reset();
            }, 800);
        }
    }
}

function reset() {
    first = second = null;
    lock = false;
}

function finishGame() {
    clearInterval(interval);
    const score = Math.max(0, 1000 - timer * 3 - moves * 10);
    document.getElementById("score").innerText = score;
    document.getElementById("msg").innerText =
        `🎉 You Win! Final Score: ${score}`;

    saveScore(score);
    loadLeaderboard();
    celebrate();
}

/* -------- LEADERBOARD -------- */

function saveScore(score) {
    const key = `memory_${currentLevel}`;
    const scores = JSON.parse(localStorage.getItem(key)) || [];
    scores.push(score);
    scores.sort((a, b) => b - a);
    localStorage.setItem(key, JSON.stringify(scores.slice(0, 5)));
}

function loadLeaderboard() {
    const key = `memory_${currentLevel}`;
    const scores = JSON.parse(localStorage.getItem(key)) || [];
    const list = document.getElementById("leaders");
    list.innerHTML = "";

    scores.forEach(s => {
        const li = document.createElement("li");
        li.innerText = s;
        list.appendChild(li);
    });
}

/* -------- CONFETTI -------- */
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

startGame();
