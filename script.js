const playerchoicedisplay = document.getElementById("playerchoice-display");
const computerdisplay = document.getElementById("computerchoice-display");
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const resultDisplay = document.getElementById("result");

let playerScore = 0;
let computerScore = 0;
let round = 1;
const maxRounds = 5;

function gameOn(playerChoice) {
    if (round > maxRounds) {
        return;
    }

    const choice = ['rock', 'paper', 'scissors'];
    const computerChoice = choice[Math.floor(Math.random() * choice.length)];

    let result = '';

    if (playerChoice === computerChoice) {
        result = "It's a tie! Both chose " + playerChoice;
    }
    else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win! " + playerChoice + " beats " + computerChoice;
        playerScore++;
    } else {
        result = "You lose! " + computerChoice + " beats " + playerChoice;
        computerScore++;
    }

    document.getElementById("result").textContent = result;

    playerchoicedisplay.textContent = "You chose: " + playerChoice;
    computerdisplay.textContent = "Computer chose: " + computerChoice;

    playerScoreDisplay.textContent = "Player Score: " + playerScore;
    computerScoreDisplay.textContent = "Computer Score: " + computerScore;
    if (round === maxRounds) {

        let finalResult = "";

        if (playerScore > computerScore) {
            finalResult = "You won";
        } else if (computerScore > playerScore) {
            finalResult = "Computer won";
        } else {
            finalResult = "Game tie!";
        }

        setTimeout(() => {
            alert(
                `Game Over!\n\nPlayer: ${playerScore}\nComputer: ${computerScore}\n\n${finalResult}`
            );
            playerScore = 0;
            computerScore = 0;
            round = 1;

            playerScoreDisplay.textContent = "Player Score: 0";
            computerScoreDisplay.textContent = "Computer Score: 0";
            resultDisplay.textContent = "New Game Started!";
        }, 200);
    }

    round++;
}