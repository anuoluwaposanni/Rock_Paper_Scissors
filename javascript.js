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




// console.log(humanSelection)
// console.log(computerSelection)




function playRound(humanChoice, computerChoice) {

   if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You won!! Rock beats Scissors")
        return "human"

    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You won!! Paper beats Rock")
        return "human"
        
    } else if ( humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You won!! Scissors beats Paper")
        return "human"
        
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lost!! Rock beats Scissors")
        
       
    } else if (humanChoice === "rock" && computerChoice ==="paper") {
        console.log("You lost!! Paper beats Rock")
        return "computer"
        
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lost!! Scissors beats paper")
        return "computer"
        
    } else {
        return "It is a tie!!"
    }

};


// console.log(playRound(humanSelection, computerSelection))
// console.log(humanScore);
// console.log(computerScore)


function playGame(round) {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < round; i++) {
        let humanSelection = gethumanChoice();
        let computerSelection = getComputerChoice();    
  
       let result =  playRound(humanSelection, computerSelection);

       if (result === "human") {
        humanScore = humanScore + 1;
    } else if (result === "computer") {
        computerScore = computerScore + 1;
    } 
    }

    if (humanScore > computerScore) {
        return `You won!! and you scored: ${humanScore}`
    } else if (computerScore > humanScore) {
        return `Computer won!! and scored: ${computerScore}`
    } else {
        return "It is a tie!!"
    }
}

console.log(playGame(5));


