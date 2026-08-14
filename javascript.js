let computerChoice = "Rock, Paper, Scissors"
computerChoice = computerChoice.split(",")


function getComputerChoice() {
    let randomChoice = computerChoice[Math.floor(Math.random() * computerChoice.length)];

    return randomChoice;
}
 console.log(getComputerChoice())



 