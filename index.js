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

            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"
        } else if(humanChoice == "Paper" && computerChoice == "Scissors") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Lose! Scissors beat Paper")
            computerScore += 1;
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line";            
        } else if( humanChoice == "Scissors" && computerChoice == "Rock"){
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Lose! Rock beats Scissors")
            computerScore += 1;
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"            
        } else if( humanChoice == "Rock" && computerChoice == "Scissors"){
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Rock beats Scissors")
            computerScore += 1;
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"            
        } else if(humanChoice == "Paper" && computerChoice == "Rock") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Paper beats Rock")
            humanScore += 1;
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            Your score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"            
        } else if(humanChoice == "Scissors" && computerChoice == "Paper") {
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("You Won! Scissors beat Paper")
            humanScore += 1;
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"            
        }else{
            console.log(`You choose: ${humanChoice} \nComputer choose: ${computerChoice}`)
            console.log("It's a tie!")
            div.textContent = `You choose: ${humanChoice} \nComputer choose: ${computerChoice}
            \nYour score: ${humanScore} \nComputer score: ${computerScore}`
            div.style.whiteSpace = "pre-line"            
        }


    }
    
    const computerSelection = getComputerChoice();
    
    playRound(choice, computerSelection);

    playCounter++
    
    
    if (playCounter >= 5) {
        if( humanScore > computerScore) {
            div.textContent = `You Won! \nYour Score: ${humanScore} Computer Score: ${computerScore}`
        } else if ( computerScore > humanScore) {
            div.textContent = `You Loose! \nYour Score: ${humanScore} Computer Score: ${computerScore}`
        }
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;  
    }
}

console.log(`You're score: ${humanScore} \nComputers score: ${computerScore}`)

if (humanScore > computerScore) {
    console.log("You Won the game")
    div.textContent = `You Won the game! \nYou're score: ${humanScore} \nComputers score: ${computerScore}`
}else if( computerScore > humanScore) {
    console.log("You lost and computer won the game")
    div.textContent = `You lost and computer won the game \nYou're score: ${humanScore} \nComputers score: ${computerScore}`
} else{
    div.textContent = `It's a tie! \nYou're score: ${humanScore} \nComputers score: ${computerScore}`
}

const div = document.createElement("div");
const rockButton = document.createElement("button")
const paperButton = document.createElement("button")
const scissorsButton = document.createElement("button")

rockButton.textContent = "Rock";
paperButton.textContent = "Paper";
scissorsButton.textContent = "Scissors";

document.body.appendChild(rockButton);
document.body.appendChild(paperButton);
document.body.appendChild(scissorsButton);

document.body.appendChild(div)

let playCounter = 0;
rockButton.addEventListener('click',() => playGame("Rock"));
paperButton.addEventListener('click',() => playGame("Paper"));
scissorsButton.addEventListener('click',() => playGame("Scissors"));

if( humanScore >)

