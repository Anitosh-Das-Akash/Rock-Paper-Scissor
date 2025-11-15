let userScore=0;
let comScore=0;

let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
let usermark=document.querySelector("#user-score");
let commark=document.querySelector("#computer-score");



const drawgame=()=>{
    console.log("It was a draw");
    msg.innerText="Draw!play again.";
    msg.style.backgroundColor=" rgb(11, 11, 32)";
    
    //document.getElementById("msg").innerHTML="It was a draw";
};

const showwinner=(userwin)=>{

    if (userwin===true) {

        userScore++;
        usermark.innerText=userScore;
        console.log("you win");
        msg.innerText="You Win";
        msg.style.backgroundColor="green";
        
    
        //document.getElementById("msg").innerHTML="You win";
        
    } else {
        comScore++;
        commark.innerText=comScore;
        console.log("you loose");
        msg.innerText="You Loose";
         msg.style.backgroundColor="red";
       
        

        //msg.innerText("You loose!")
       // document.getElementById("msg").innerHTML="you lost";

        
    }

};



choices.forEach((choice)=>{

    
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);

    });
});

const playGame=(userchoice)=>{
    console.log("User Choice=",userchoice);
    const comchoice=genComChoice();
    console.log("computer Choice=",comchoice);

    if(userchoice===comchoice){
        //draw
        drawgame();

    }
    else{
        let userwin= true;
        if(userchoice==="rock")
        {
            if (comchoice==="paper") {

                userwin=false;
                
            } else {

                userwin=true;
                
            }
            //userwin=comchoice==="paper"?false:true;
        }
        else if (userchoice==="paper") 
            
        {
            if (comchoice==="scissor") {

                userwin=false;
                
            } else {

                userwin=true;
                
            }
            
            //userwin= comchoice === "scissor" ? false:true;
        }
        else if  (userchoice==="scissor")
        {

            if (comchoice==="rock") {

                userwin=false;
                
            } else {

                userwin=true;
                
            }
        

            //userwin=comchoice==="rock"?false:true;
        }

           
    
        
        showwinner(userwin);
            
        }
        


    };
    
    



const genComChoice=()=>{
    const option=["rock","paper","scissor"];
    const ranindx=Math.floor(Math.random()*3);
    return option[ranindx];




};

