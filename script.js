let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('.reset-btn');
let currentPlayer = 'X';
let gameActive = true;
function checkWin() {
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
    for (let condition of winConditions) {
        const [a, b, c] = condition;
        if (boxes[a].textContent && boxes[a].textContent === boxes[b].textContent && boxes[a].textContent === boxes[c].textContent) {
            gameActive = false;
            alert(`Player ${currentPlayer} wins!`);
            return;
        }
    }
}
function checkDraw() {
    if ([...boxes].every(box => box.textContent)) {
        gameActive = false;
        alert("It's a draw!");
    }
}
boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (gameActive && !box.textContent) {
            box.textContent = currentPlayer;
            checkWin();
            checkDraw();
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }
    });
});
resetBtn.addEventListener('click', () => {
    boxes.forEach(box => {
        box.textContent = '';
    });
    gameActive = true;
    currentPlayer = 'X';
});


