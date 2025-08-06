// Write a function that will allow the computer to make a choice between rock, paper or scissors.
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
