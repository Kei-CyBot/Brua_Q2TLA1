let secretNumber = Math.floor(Math.random() * 100) + 1;
let maxAttempts = 5;

for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let guess = prompt(`Guess a number between 1 and 100. You have ${maxAttempts - attempt} tries left:`);

    if (guess === null || guess.trim() === "" || isNaN(guess)) {
        alert("Invalid input. Please enter a number.");
        attempt--; 
        continue;
    }

    guess = Number(guess);

    if (guess === secretNumber) {
        alert("Correct! You guessed the secret number!");
        break;
    } else if (guess < secretNumber) {
        alert("Too low. Try again!");
    } else {
        alert("Too high. Try again!");
    }

    if (attempt === maxAttempts - 1) {
        alert(`Out of tries! The secret number was ${secretNumber}.`);
    }
}
