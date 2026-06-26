function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}
 function gethumanChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    let userChoice = prompt("Enter your choice (rock, paper, or scissors):").toLowerCase();
    while (!choices.includes(userChoice)) {
        userChoice = prompt("Invalid choice. Please enter rock, paper, or scissors:").toLowerCase();
    }
    return userChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound() {
    const computerChoice = getComputerChoice();
    const humanChoice = gethumanChoice();

    if (humanChoice === computerChoice) {
        alert(`It's a tie! Both chose ${humanChoice}.`);
    } else if ((humanChoice === 'rock' && computerChoice === 'scissors') ||
               (humanChoice === 'paper' && computerChoice === 'rock') ||
               (humanChoice === 'scissors' && computerChoice === 'paper')) {
        humanScore++;
        alert(`You win! ${humanChoice} beats ${computerChoice}.`);
    } else {
        computerScore++;
        alert(`You lose! ${computerChoice} beats ${humanChoice}.`);
    }
    alert(`Score: You - ${humanScore}, Computer - ${computerScore}`);
}
    playRound(humanScore, computerScore);

    const rounds = 5;
    for (let i = 0; i < rounds; i++) {
        playRound();
    }
}
playGame();
