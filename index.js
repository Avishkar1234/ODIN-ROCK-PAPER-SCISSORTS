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

// Write a function that will get either Rock, Paper or Scissors and returns the same.
// function getHumanChoice() {
//     if(choice == "ROCK") {
//         return "Rock";
//     } else if(choice == "PAPER") {
//         return "Paper";
//     } else if (choice == "SCISSORS") {
//         return "Scissors";
//     }
// }

// Create a varible to keep track of players and computer score
let humanScore = 0;
let computerScore = 0;


// Write a function that will the user to play the game for five rounds and increments the score based on who wins the game.
function playGame(choice) { 
   
    // Write a function that takes players and computers choice as arguments and plays a round and announces the winner
    function playRound(humanChoice, computerChoice){

        if (humanChoice == "Rock" && computerChoice == "Paper") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Loose! Paper beats Rock")
            humanScore += 1;
        } else if(humanChoice == "Paper" && computerChoice == "Scissors") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Lose! Scissors beat Paper")
            computerScore += 1;
        } else if( humanChoice == "Scissors" && computerChoice == "Rock"){
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Lose! Rock beats Scissors")
            computerScore += 1;
        } else if( humanChoice == "Rock" && computerChoice == "Scissors"){
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Rock beats Scissors")
            computerScore += 1;
        } else if(humanChoice == "Paper" && computerChoice == "Rock") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Paper beats Rock")
            humanScore += 1;
        } else if(humanChoice == "Scissors" && computerChoice == "Paper") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Scissors beat Paper")
            humanScore += 1;
        }else{
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("It's a tie!")
        }

    }
    
    const computerSelection = getComputerChoice();
    
    playRound(choice, computerSelection);


}

console.log(`You're score: ${humanScore} \nComputers score: ${computerScore}`)

if (humanScore > computerScore) {
    console.log("You Won the game")
}else if( computerScore > humanScore) {
    console.log("You lost and computer won the game")
}

const rockButton = document.createElement("button")
const paperButton = document.createElement("button")
const scissorsButton = document.createElement("button")

rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorsButton.textContent = "Scissors"

document.body.appendChild(rockButton);
document.body.appendChild(paperButton);
document.body.appendChild(scissorsButton);

rockButton.addEventListener('click',() => playGame("Rock"));
paperButton.addEventListener('click',() => playGame("Paper"));
scissorsButton.addEventListener('click',() => playGame("Scissors"));
