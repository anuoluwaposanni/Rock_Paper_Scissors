let computerChoice = "rock, paper, scissors"
computerChoice = computerChoice.split(",")


function getComputerChoice() {
    let randomChoice = computerChoice[Math.floor(Math.random() * computerChoice.length)];

    return randomChoice.toLowerCase().trim();
};


function gethumanChoice() {
    let humanChoice = prompt("Choose Rock, Paper, or Scissors");

    return humanChoice.toLowerCase().trim();
}


let humanSelection = gethumanChoice();
let computerSelection = getComputerChoice();

console.log(humanSelection)
console.log(computerSelection)


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

   if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You won!! Rock beats Scissors")
        humanScore++
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You won!! Paper beats Rock")
        humanScore++
    } else if ( humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You won!! Scissors beats Paper")
        humanScore++
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lost!! Rock beats Scissors")
        computerScore++
    } else if (humanChoice === "rock" && computerChoice ==="paper") {
        console.log("You lost!! Paper beats Rock")
        computerScore++
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lost!! Scissors beats paper")
        computerScore++
    } else {
        console.log("It is a tie!!")
    }

};


console.log(playRound(humanSelection, computerSelection))
console.log(humanScore);
console.log(computerScore)


