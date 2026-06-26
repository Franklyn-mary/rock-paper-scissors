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
console.log(gethumanChoice());
console.log(getComputerChoice());
