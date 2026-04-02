let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorepara = document.querySelector("#user-score");
const computerScorepara = document.querySelector ("#computer-score")

const genCompurterChoice = () => {
    const options = ["Rock","Paper","Scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};
const drawGame = () => {
    msg.innerText = " game was draw, play again";
    msg.style.backgroundColor = "rgba(4, 4, 94, 0.877";
};

const showWinner = (userWin, userChoice, computerChoice) => {
    if(userWin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `you win!" yours ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";

    } else {
        computerScore++;
        computerScorepara.innerText = computerScore;
        msg.innerText = `you lose. ${computerChoice} beats yours ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) => {
   console.log("user choice = ", userChoice);
//generate computer choice 
const computerChoice = genCompurterChoice();
console.log("computer choice = ", computerChoice);

if(userChoice === computerChoice) {
    //Draw game
    drawGame();
}else {
    let userWin = true;
    if(userChoice === "Rock"){
        //scissor ,paper
        userWin = computerChoice === "Paper" ? false : true;
    } else if( userChoice === "Paper"){
        //rock ,scissor
        userWin = computerChoice === "Scissor"? false: true;

    }else {
        computerChoice === "Rock" ? false : true;

    }
 showWinner(userWin, userChoice,computerChoice);

}

};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
    });
});