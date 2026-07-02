function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function determineRoundResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return { message: `It's a tie! Both chose ${playerChoice}.`, winner: 'tie' };
  }

  const playerWins =
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper');

  if (playerWins) {
    return { message: `You win! ${playerChoice} beats ${computerChoice}.`, winner: 'player' };
  }

  return { message: `You lose! ${computerChoice} beats ${playerChoice}.`, winner: 'computer' };
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  const WINNING_SCORE = 5;

  const scoreDiv = document.getElementById('score');
  const roundResultDiv = document.getElementById('round-result');
  const gameResultDiv = document.getElementById('game-result');
  const choiceButtons = document.querySelectorAll('.choice');

  function updateScoreDisplay() {
    scoreDiv.textContent = `You: ${humanScore} — Computer: ${computerScore}`;
  }

  function disableButtons() {
    choiceButtons.forEach(btn => (btn.disabled = true));
  }

  function checkForWinner() {
    if (humanScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
      const winner = humanScore === WINNING_SCORE ? 'You win the game! 🎉' : 'Computer wins the game! 💻';
      gameResultDiv.textContent = winner;
      disableButtons();
    }
  }

  function playRound(playerSelection) {
    const computerSelection = getComputerChoice();
    const result = determineRoundResult(playerSelection, computerSelection);

    if (result.winner === 'player') {
      humanScore += 1;
    } else if (result.winner === 'computer') {
      computerScore += 1;
    }

    roundResultDiv.textContent = result.message;
    updateScoreDisplay();
    checkForWinner();
  }

  choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
      const playerSelection = button.id;
      playRound(playerSelection);
    });
  });

  updateScoreDisplay();
}

playGame();
