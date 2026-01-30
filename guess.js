const number = Math.floor(Math.random() * 50) + 1;
let attempts = 0;

function checkGuess() {
    const guess = Number(document.getElementById("guess").value);
    const msg = document.getElementById("msg");
    attempts++;

    if (!guess || guess < 1 || guess > 50) {
        msg.innerText = "⚠ Please enter a valid number (1–50)";
        return;
    }

    if (guess === number) {
        msg.innerText = `🎉 Correct! You guessed it in ${attempts} tries. Excellent!`;
    }
    else if (guess > number) {
        msg.innerText = "📉 Too High! Try again.";
    }
    else {
        msg.innerText = "📈 Too Low! Try again.";
    }
}

function celebrate() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.background = "gold";
        confetti.style.animation = "fall 2s linear";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2000);
    }
}

