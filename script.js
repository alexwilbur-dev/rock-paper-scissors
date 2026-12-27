
// Get the body element
const body = document.querySelector("body");

// Set the player's score
let playerScore = 0;
let playersScore = document.createElement("div");
playersScore.textContent = `Player: ${playerScore}`;

// Set the computer's score
let computerScore = 0;
let computersScore = document.createElement("div");
computersScore.textContent = `Computer: ${computerScore}`;

let message = document.createElement("p");

// create rock, paper, scissors buttons
const rock = document.createElement("button");
rock.textContent = "Rock";
const paper = document.createElement("button");
paper.textContent = "Paper";
const scissors = document.createElement("button");
scissors.textContent = "Scissors";

// Set a variable to record the player's choices
let playerChoice = ""
let playersChoice = document.createElement("div");
playersChoice.textContent = "Player's Choice:";

// Set a variable for the computer's choice
let computerChoice = ""
let computersChoice = document.createElement("div");
computersChoice.textContent = "Computer's Choice:";

// Append elements to the body
body.append(playersScore, computersScore, message, rock, paper, scissors, playersChoice, computersChoice);



// On click set the variable to the given choice
rock.addEventListener("click", () => {
    playerChoice = "Rock";
    playersChoice.textContent = `Player's Choice: ${playerChoice}`;

   function getComputerChoice () {
    
        const randomNumber = Math.floor(Math.random() * 3);

        if (randomNumber === 0) {
            computerChoice = "Rock";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else if (randomNumber === 1) {
            computerChoice = "Paper";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else {
            computerChoice = "Scissors";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        }

        if (playerChoice === computerChoice) {
            message.textContent = "It's a draw! Play again..."
        } else if (
            playerChoice === "Rock" && computerChoice === "Scissors" ||
            playerChoice === "Paper" && computerChoice === "Rock" ||
            playerChoice === "Scissors" && computerChoice === "Paper"
            
        ) {
            playerScore ++;
            playersScore.textContent = `Player: ${playerScore}`;
            message.textContent = "";
        } else {
            computerScore ++;
            computersScore.textContent = `Computer: ${computerScore}`;
            message.textContent = "";
        }
    }

    return getComputerChoice();

    
});

paper.addEventListener("click", () => {
    playerChoice = "Paper";
    playersChoice.textContent = `Player's Choice: ${playerChoice}`;

    function getComputerChoice () {
    
        const randomNumber = Math.floor(Math.random() * 3);

        if (randomNumber === 0) {
            computerChoice = "Rock";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else if (randomNumber === 1) {
            computerChoice = "Paper";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else {
            computerChoice = "Scissors";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        }
    }

    return getComputerChoice();
});

scissors.addEventListener("click", () => {
    playerChoice = "Scissors";
    playersChoice.textContent = `Player's Choice: ${playerChoice}`;

    function getComputerChoice () {
    
        const randomNumber = Math.floor(Math.random() * 3);

        if (randomNumber === 0) {
            computerChoice = "Rock";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else if (randomNumber === 1) {
            computerChoice = "Paper";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        } else {
            computerChoice = "Scissors";
            computersChoice.textContent = `Computer's Choice: ${computerChoice}`;
        }
    }

    return getComputerChoice();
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


// Set the players' scores

// let playerScore = 0;
// let computerScore = 0;

// Create a function that compares the two choices
// Define a parameter for the player's choice and computer's choice
// The player's choice needs to be case-sensitive
// i.e. "rock" "ROCK" "Rock" "RoCk" all valid
// Console.log a message for the outcome
// i.e. "Paper beats rock! You Win!"
// Increases the winner's score

// function playRound (playerChoice, computerChoice) {
    
//     console.log(playerChoice);
//     console.log(computerChoice);

//     if (playerChoice === computerChoice) {
//             return "It's a draw! Play again";
//     } else if (
//          playerChoice === "rock" && computerChoice === "scissors" || 
//          playerChoice === "paper" && computerChoice === "rock" ||
//          playerChoice === "scissors" && computerChoice === "paper"
//     ) {
//          playerScore ++;

//          return `${playerChoice} beats ${computerChoice}! Player's score is: ${playerScore}`;
//     } else {
//         computerScore ++;

//         return `${computerChoice} beats ${playerChoice}! Computer's score is: ${computerScore}`;
//     }
// }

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