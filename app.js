let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const useWin = document.querySelector("#user-win");
const compWin = document.querySelector("#comp-win");

const draw = (userChoice) => {
    // console.log("It's a draw!");
    msg.innerText = `It's a draw ! You both chose ${userChoice}`;
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        useWin.innerText = userScore;
        // console.log("you win");
        msg.innerText = `You win ! ${userChoice} beats ${compChoice}`;
        msg.style.background = "rgba(46, 204, 113, 0.2)";
        msg.style.border = "2px solid rgba(46, 204, 113, 0.4)";
        msg.style.boxShadow = "0 8px 32px rgba(46, 204, 113, 0.25)";
        msg.style.color = "#d4ffd9";
    } else {
        compScore++;
        compWin.innerText = compScore;
        // console.log("you lose");
        msg.innerText = `You lose ! ${compChoice} beats ${userChoice}`;
        msg.style.background = "rgba(231, 76, 60, 0.2)";
        msg.style.border = "2px solid rgba(231, 76, 60, 0.4)";
        msg.style.boxShadow = "0 8px 32px rgba(231, 76, 60, 0.25)";
        msg.style.color = "#ffd6d1";
    }
}

const genCompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);

    return options[randomIdx];
}
const playGame = (userChoice) => {
    //   console.log("user choice: ",userChoice);
    //generate computer choice
    const compChoice = genCompchoice();
    // console.log("computer choice : ",compChoice);

    if (userChoice === compChoice) {
        draw(userChoice);
    } else {
        let userWin = true;
        if (userChoice === "rock") {

            userWin = compChoice === "scissors" ? true : false;
        } else if (userChoice === "paper") {
            userWin = compChoice === "rock" ? true : false;
        } else {
            userWin = compChoice === "paper" ? true : false;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log(userChoice);
        playGame(userChoice);
    })
})