let colors = ["Rouge", "Bleu", "Vert", "Jaune"];
let currentColor = "";
let score = 0;
let errors = 0;
let startTime = 0;
let attempts = 0;
let totalReactionTime = 0;
let gameEnded = false;

const colorDisplay = document.getElementById("colorDisplay");
const scoreDisplay = document.getElementById("score");
const errorDisplay = document.getElementById("errors");
const reactionDisplay = document.getElementById("reaction");

function generateNewColor() {
    if (gameEnded) return;

    let displayedWord = colors[Math.floor(Math.random() * colors.length)];
    colorDisplay.textContent = displayedWord.toUpperCase();

    let realColor = colors[Math.floor(Math.random() * colors.length)];
    currentColor = realColor;

    const colorMap = {
        Rouge: "red",
        Bleu: "blue",
        Vert: "green",
        Jaune: "gold"
    };

    colorDisplay.style.color = colorMap[realColor];
    startTime = Date.now();
}

function handleAnswer(color) {
    if (gameEnded) return;

    attempts++;

    const endTime = Date.now();
    const reaction = endTime - startTime;

    if (color.toLowerCase() === currentColor.toLowerCase()) {
        score++;
        totalReactionTime += reaction;
        reactionDisplay.textContent = reaction + " ms";
    } else {
        errors++;
    }

    scoreDisplay.textContent = score;
    errorDisplay.textContent = errors;

    if (attempts >= 25) {
        endGame();
        return;
    }

    generateNewColor();
}

function endGame() {
    gameEnded = true;

    const avg = Math.round(totalReactionTime / score) || 0;

    document.body.innerHTML = `
        <div class="end-screen">
            <h1>Fin du test 🎉</h1>

            <div class="result-box">
                <p><strong>Score total :</strong> ${score} / 25</p>
                <p><strong>Moyenne du temps de réaction :</strong> ${avg} ms</p>
                <p><strong>Erreurs :</strong> ${errors}</p>
            </div>

            <h2>Bravo pour ta performance ! 👏</h2>

            <button id="retryBtn">Rejouer</button>
        </div>
    `;

    document.getElementById("retryBtn").onclick = () => location.reload();
}

generateNewColor();
