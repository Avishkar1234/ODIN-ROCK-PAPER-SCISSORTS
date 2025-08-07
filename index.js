// Write a function that will allow the computer to make a choice between Rock, Paper or Scissors.
function getComputerChoice (){
    let randomThirdNumber = Math.floor(Math.random() * 9) + 1;
        if (randomThirdNumber >= 1 && randomThirdNumber <= 3) {
            return "Rock";
        }else if (randomThirdNumber >= 4 && randomThirdNumber <= 6) {
            return "Paper";
        }else if (randomThirdNumber >= 7 && randomThirdNumber <= 9) {
            return "Scissors";   
        }
    }
// Prompt the user to enter either Rock, Paper or Scissors
let choice = prompt("Please enter a choice between Rock ,Paper or Scissors: ");
choice = choice.toUpperCase();

// Write a function that will get either Rock, Paper or Scissors and returns the same.
function getHumanChoice() {
    if( choice == "ROCK") {
        return "Rock";
    } else if(choice == "PAPER") {
        return "Paper";
    } else if (choice == "SCISSORS") {
        return "Scissors";
    }
}

// Create a varible to keep track of players and computer score
let humanScore = 0;
let computerScore = 0;

// Write a function that takes players and computers choice as arguments and plays a round and announces the winner
function playRound(humanChoice, computerChoice){
    if ( humanChoice == "Rock" && computerChoice == "Paper") {
        console.log("You Won! Rock beats Paper")
        humanScore += 1;
    } else if(humanChoice == "Paper" && computerChoice == "Scissors") {
        console.log("You Lose! Scissors beat Paper")
        computerScore += 1;
    } else if( humanChoice == "Scissors" && computerChoice == "Rock"){
        console.log("You Lose! Rock beats Scissors")
        computerScore += 1;
    } else if( humanChoice == "Rock" && computerChoice == "Scissors"){
        console.log("You Lose! Rock beats Scissors")
        computerScore += 1;
    } else if(humanChoice == "Paper" && computerChoice == "Rock") {
        console.log("You Won! Paper beats Rock")
        humanScore += 1;
    } else if(humanChoice == "Scissors" && computerChoice == "Paper") {
        console.log("You Won! Scissors beat Paper")
        humanScore += 1;
    }else{
        console.log("It's a tie!")
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

