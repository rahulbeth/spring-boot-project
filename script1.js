let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('.reset-btn');
let messageContainer = document.querySelector('.msg-container');
let message = document.querySelector('#msg');
let newGameBtn = document.querySelector('.new-btn');

let turnO = true;

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () =>{
    turnO = true;
    enableBoxes();
    messageContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if(turnO) {
            box.innerHTML = 'O';
            turnO = false;
        }else {
            box.innerHTML = 'X';
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    })
})

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    message.innerHTML = `Congratulations Player ${winner} Wins!`;
    messageContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = () => {
    for(let condition of winConditions) {
        let position1Val = boxes[condition[0]].innerText;
        let position2Val = boxes[condition[1]].innerText;
        let position3Val = boxes[condition[2]].innerText;

        if(position1Val != "" && position2Val != "" && position3Val != ""){
            if(position1Val === position2Val && position2Val === position3Val){
                showWinner(position1Val);
            }
        }
    }
}

newGameBtn.addEventListener("click" , resetGame);
resetBtn.addEventListener("click" , resetGame)

