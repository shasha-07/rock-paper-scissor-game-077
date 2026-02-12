const choices=["rock", "paper","scissors"];
const playerDisplay=document.getElementById("playerDisplay");
const computerDisplay=document.getElementById("computerDisplay");
const resultDisplay=document.getElementById("resultDisplay");
const playerScore=document.getElementById("playerScore");
const computerScore=document.getElementById("computerScore");
let pScore=0;
let cScore=0;

function playGame(playerChoice){

   const computerChoice=choices[Math.floor(Math.random()*3)];
   console.log(computerChoice);
   let result=""

   if(computerChoice === playerChoice){
      result="ITS A TIE"
   }
   else{
      switch(playerChoice){
         case "rock":
            result=(computerChoice === "Scissors")? "YOU WON" : "YOU LOSE"
            break;
          case "paper":
            result=(computerChoice === "rock")? "YOU WON" : "YOU LOSE"
            break;
          case "scissors":
            result=(computerChoice === "paper")? "YOU WON" : "YOU LOSE"
            break;

      }
   }
   playerDisplay.textContent=`PLAYER: ${playerChoice}`;
   computerDisplay.textContent=`COMPUTER: ${computerChoice}`;
   resultDisplay.textContent=result;

   resultDisplay.classList.remove("greenText", "redText", "pinkText")
   switch(result){
      case "YOU WON":
         resultDisplay.classList.add("greenText");
         pScore++;
         playerScore.textContent=`PLAYER SCORE ::${pScore}`;
         break;
      case "YOU LOSE":
         resultDisplay.classList.add("redText")
         cScore++;
         computerScore.textContent=`COMPUTER SCORE :: ${cScore}`;
         break;
      case "ITS A TIE":
         resultDisplay.classList.add("pinkText")
         break;
   }
   
  

}

