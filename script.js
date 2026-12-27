// create rock, paper, scissors buttons

const body = document.querySelector("body");

const rock = document.createElement("button");
rock.textContent = "Rock";
const paper = document.createElement("button");
paper.textContent = "Paper";
const scissors = document.createElement("button");
scissors.textContent = "Scissors";

body.append(rock, paper, scissors);

// Set a variable to record the choices

let choice = "";

// On click set the variable to the given choice

rock.addEventListener("click", () => {
    choice = "Rock";
    alert(choice);
});

paper.addEventListener("click", () => {
    choice = "Paper";
    alert(choice);
});

scissors.addEventListener("click", () => {
    choice = "Scissors";
    alert(choice);
});

// Write a function for the player to decide
// *Use the prompt method for the human to decide*

// function getPlayerChoice () {

    // while (true) {

        // if (playersChoice === null) {
            
        //     return null;
        // }

        // const choice = playersChoice.trim().toLowerCase();

        // if (
        //     choice === "rock" ||
        //     choice === "paper" ||
        //     choice === "scissors"
        // ) {
        //     return choice;
        // }

        // playersChoice = prompt("Invalid choice. Please type rock, paper, or scissors");
    // }

// }

// alert(getPlayerChoice);

// Create a function that shows the computer's choice
// Return "Rock" "Paper" or "Scissors" at random
// *Math.random returns a number >= 0 or < 1*

function getComputerChoice () {
    
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

// Set the players' scores

let playerScore = 0;
let computerScore = 0;

// Create a function that compares the two choices
// Define a parameter for the player's choice and computer's choice
// The player's choice needs to be case-sensitive
// i.e. "rock" "ROCK" "Rock" "RoCk" all valid
// Console.log a message for the outcome
// i.e. "Paper beats rock! You Win!"
// Increases the winner's score

function playRound (playerChoice, computerChoice) {
    
    console.log(playerChoice);
    console.log(computerChoice);

    if (playerChoice === computerChoice) {
            return "It's a draw! Play again";
    } else if (
         playerChoice === "rock" && computerChoice === "scissors" || 
         playerChoice === "paper" && computerChoice === "rock" ||
         playerChoice === "scissors" && computerChoice === "paper"
    ) {
         playerScore ++;

         return `${playerChoice} beats ${computerChoice}! Player's score is: ${playerScore}`;
    } else {
        computerScore ++;

        return `${computerChoice} beats ${playerChoice}! Computer's score is: ${computerScore}`;
    }
}

// Write a function that sets the game to 5 rounds
// Trigger playRound inside new function
// Track the score
// Call playRound 5 times
// *Functions with variable assign the value to the variable*
// *Recall the choice funtion to get a new value
// *Consider loops*

// function playGame () {

//     // If the number of rounds is less than 5 play the next round
//     for (let i = 0; i < 5; i++) {

//         const playerSelection = getPlayerChoice();
//         const computerSelection = getComputerChoice();

//         console.log(playRound(playerSelection, computerSelection));
//     }

//     // If the scores are tied after 5 rounds play until there's a winner
//     while (playerScore === computerScore) { 

//         console.log("Tie game! Sudden death...");

//         const playerSelection = getPlayerChoice();
//         const computerSelection = getComputerChoice();

//         console.log(playRound(playerSelection, computerSelection));
//     }
    
//     // Show the scores at the end
//     if (playerScore > computerScore) {
//         return `You: ${playerScore}, Computer: ${computerScore}. You win!`;
//     } else {
//         return `Computer: ${computerScore}, You: ${playerScore}. You lose!`;        
//     }
// }

// console.log(playGame());

// call playRound and set playerSelection to it's given button

// function buttonSelect () {

//     const playerSelection = getPlayerChoice();
//     const computerSelection = getComputerChoice();

//     if (rock.addEventListener("click")) {
//         // return playRound(pl);
//         return alert(playRound(playerSelection, computerSelection));
//     }
// }