let boxes= document.querySelectorAll(".box");
let resetBtn= document.getElementById("reset-btn");
let newBtn=document.getElementById("newGame-btn");
let winnerMessage= document.querySelector(".winner-message");
let msgContainer=document.querySelector(".message-container");
let main=document.querySelector(".main");
let previousGameBtn=document.querySelector('#previous-btn');



let turnO=true;

let winnerPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

let disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const showWinner=(winner)=>{
    winnerMessage.innerText=`Congratulations, winner is ${winner}`;
    msgContainer.classList.remove('hide');
    disableBoxes();
    main.classList.add('hide');
} 

const checkWinner=()=>{
for(let pattern of winnerPatterns){
    let position1= boxes[pattern[0]].innerText;
    let position2= boxes[pattern[1]].innerText;
    let position3= boxes[pattern[2]].innerText;
    if(position1!=''&&position2!=''&&position3!=''){
        if(position1===position2&&position2===position3){
            console.log(`winner is ${position1} `)
            showWinner(position1);
        }
    }
}
}

const resetGame=()=>{
    turnO=true;
    for(let box of boxes){
        box.innerText='';
        box.disabled=false;
    }
    msgContainer.classList.add('hide');
}

for(let box of boxes){
    box.addEventListener('click',()=>{
        if(turnO){
            box.innerText ='O';
            box.style.color='green';
            turnO=false;
        }else{
            box.innerText='X';
            box.style.color='red';
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    })
}


resetBtn.addEventListener('click',resetGame);
newBtn.addEventListener('click',()=>{
    main.classList.remove('hide');
    resetGame();
});

previousGameBtn.addEventListener('click',()=>{
    main.classList.remove('hide');
    msgContainer.classList.add('hide');
})
