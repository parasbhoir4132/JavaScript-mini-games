let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

let showWinner=(userWin,userchoice,compChoice)=>{
    if(userWin){
      userScore++;
      userScorePara.innerText=userScore;
      msg.innerText=`You Win! Your ${userchoice} beats ${compChoice} `;
      msg.style.backgroundColor="green";
    }else{
    compScore++;
    compScorePara.innerText=compScore;
    msg.innerText=`You lost.${compChoice} beats your ${userchoice}`;
    msg.style.backgroundColor="red";

    }
}



const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}


const drawGame= () =>{
    msg.innerText="Game Was Draw.Play Again."
    msg.style.backgroundColor="#081b31";
}



const playGame=(userchoice)=>{ 
    const compChoice=genCompChoice();

    if(userchoice===compChoice){
      drawGame();
    }else{
        let userWin=true;
        if(userchoice==="rock"){
          userWin=  compChoice==="paper" ? false : true;
        }else if ( userchoice==="paper"){
            userWin=compChoice==="rock" ? false:true;
        }else{
            userWin=compChoice==="scissors"?false:true;
        }
        showWinner(userWin,userchoice,compChoice);
    }
   
}

choices.forEach((choice)=>{      
    choice.addEventListener("click",()=>{
         const UserChoice=choice.getAttribute("id");
            playGame(UserChoice);
    });
});