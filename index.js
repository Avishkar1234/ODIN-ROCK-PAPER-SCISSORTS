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
const choice = prompt("Please enter a choice between Rock ,Paper or Scissors: ");

// Write a function that will get either Rock, Paper or Scissors and returns the same.
function getHumanChoice() {
    if( choice == "Rock") {
        return "Rock";
    } else if(choice == "Paper") {
        return "Paper";
    } else if (choice == "Scissors") {
        return "Scissors";
    }
}

// Create a varible to keep track of players and computer score
let humanScorej= 0;
let computerScore = 0;

