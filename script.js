// 🎵 Button click sound
const clickSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-game-click-1114.mp3");

document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON" || e.target.tagName === "A") {
        clickSound.currentTime = 0;
        clickSound.play();
    }
});

// Faster tap response on mobile
document.addEventListener("touchstart", function () { }, { passive: true });


// 🎉 Celebration Effect (Reusable)
function celebrate() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.width = "8px";
        confetti.style.height = "8px";
        confetti.style.background = ["gold", "cyan", "lime", "pink"]
        [Math.floor(Math.random() * 4)];
        confetti.style.animation = "fall 2s linear";
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2000);
    }
}
