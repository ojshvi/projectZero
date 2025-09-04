let userscore = 0;
let computerscore = 0;
const choice = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
 const userscorepara =document.querySelector("#user-score")
 const computerscorepara =document.querySelector("#computer-score")


const genComputerChoice = () => {
        const options = ["rock","paper","scissor"];
        const randIdx =Math.floor(Math.random() * 3 );
        return options[randIdx];

};
    const drawGame =() =>{
        console.log("game was draw");
        msg.innerText ="game was draw. play again";
        msg.style.backgroundColor="yellow";
    }
        const showWinner = (userWin) => {
            if(userWin){
                userscore++;
                userscorepara.innerText=userscore;
                console.log("you win");
                msg.innerText ="you win the game. nice play!! 🎉🎉🎉";
                msg.style.backgroundColor="green";
    }else{      
                computerscore++;
                computerscorepara.innerText=computerscore;
                console.log("you lose");
                msg.innerText ="you lose the game.😞😞😞";
                msg.style.backgroundColor="red";
            }
        }

const playGame = (userchoiceId) => {
    console.log("user choice =", userchoiceId);
    const computerChoice = genComputerChoice();
    console.log("computer choice = " ,computerChoice);
    if(  userchoiceId===computerChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userchoiceId==="rock"){
            userWin = computerChoice==="paper" ? false : true ;
        }
            else if(userchoiceId==="paper"){ 
           userWin= computerChoice=== "scissor" ? false : true ;
            } else {
               userWin = computerChoice==="rock" ? false :true ;

            }
            showWinner(userWin);
    }
};


console.log(choice)
choice.forEach ((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
       const userchoiceId = choice.getAttribute("id");

        console.log("choice was clicked",userchoiceId);
        playGame(userchoiceId)
    }) ;
} );