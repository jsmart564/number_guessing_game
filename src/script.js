let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {

    const input = document.getElementById("guessInput");
    const guess = Number(input.value);

    const message = document.getElementById("message");

    if (!guess) {
        message.textContent = "Enter a valid number!";
        return;
    }

    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (guess < secretNumber) {
        message.textContent = "📉 Too Low!";
    }
    else if (guess > secretNumber) {
        message.textContent = "📈 Too High!";
    }
    else {
        message.textContent =
            `🎉 Correct! You guessed it in ${attempts} attempts!`;
    }

    input.value = "";
}

function newGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("attempts").textContent = 0;
    document.getElementById("message").textContent =
        "New Game Started!";
}