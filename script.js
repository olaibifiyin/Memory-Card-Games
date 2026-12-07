const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const restartBtn = document.getElementById("restartBtn");
// Game symbols
const symbols = [
"🍎", "🍌", "🍇", "🍒",
"🍉", "🍍", "🥝", "🍓"
];
let cards = [];
let flippedCards = [];
let moves = 0;
let matches = 0;
let time = 0;
let timerInterval = null;
let gameStarted = false;
let lockBoard = false;
function startGame() {
gameBoard.innerHTML = "";
moves = 0;
matches = 0;
time = 0;
flippedCards = [];
gameStarted = false;
lockBoard = false;
clearInterval(timerInterval);
movesDisplay.textContent = moves;
matchesDisplay.textContent = "0/8";
timerDisplay.textContent = "00:00";
cards = [...symbols, ...symbols];
cards.sort(() => Math.random() - 0.5);
cards.forEach((symbol) => {
    const card = document.createElement("div");

    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.textContent = "❓";

    card.addEventListener("click", () => flipCard(card));

    gameBoard.appendChild(card);
});
}
function startTimer() {
timerInterval = setInterval(() => {
time++;

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

}, 1000);
}
function flipCard(card) {
if (
    lockBoard ||
    card.classList.contains("flipped") ||
    card.classList.contains("matched")
) {
    return;
}

if (!gameStarted) {
    gameStarted = true;
    startTimer();
}
card.textContent = card.dataset.symbol;
card.classList.add("flipped");
flippedCards.push(card);
if (flippedCards.length === 2) {
    moves++;
    movesDisplay.textContent = moves;
    checkMatch();
}
}
function checkMatch() {
const [firstCard, secondCard] = flippedCards;
if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matches++;
    matchesDisplay.textContent = matches + "/8";
    flippedCards = [];
    if (matches === 8) {
        clearInterval(timerInterval);
        setTimeout(() => {
            alert("Congratulations! You won the game!");
        }, 500);
    }
} else {
    lockBoard = true;
    setTimeout(() => {
        firstCard.textContent = "❓";
        secondCard.textContent = "❓";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        flippedCards = [];
        lockBoard = false;
    }, 1000);
}
}
restartBtn.addEventListener("click", startGame);
startGame();