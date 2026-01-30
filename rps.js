let userScore = Number(localStorage.getItem("rpsUser")) || 0;
let cpuScore = Number(localStorage.getItem("rpsCpu")) || 0;

document.getElementById("userScore").innerText = userScore;
document.getElementById("cpuScore").innerText = cpuScore;

function play(user) {
    const choices = ["Rock", "Paper", "Scissors"];
    const cpu = choices[Math.floor(Math.random() * 3)];

    let resultText = "";
    let resultClass = "";

    if (user === cpu) {
        resultText = "😐 It's a Draw!";
        resultClass = "draw";
    }
    else if (
        (user === "Rock" && cpu === "Scissors") ||
        (user === "Paper" && cpu === "Rock") ||
        (user === "Scissors" && cpu === "Paper")
    ) {
        resultText = "🎉 You Win!";
        resultClass = "win";
        userScore++;
        localStorage.setItem("rpsUser", userScore);
        celebrate();
    }
    else {
        resultText = "😢 You Lose!";
        resultClass = "lose";
        cpuScore++;
        localStorage.setItem("rpsCpu", cpuScore);
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("cpuScore").innerText = cpuScore;

    const out = document.getElementById("output");
    out.className = `result ${resultClass}`;
    out.innerHTML = `
    You chose <b>${user}</b><br>
    Computer chose <b>${cpu}</b><br><br>
    ${resultText}
  `;
}

function resetGame() {
    userScore = 0;
    cpuScore = 0;
    localStorage.setItem("rpsUser", 0);
    localStorage.setItem("rpsCpu", 0);
    document.getElementById("userScore").innerText = 0;
    document.getElementById("cpuScore").innerText = 0;
    document.getElementById("output").innerText = "";
}
