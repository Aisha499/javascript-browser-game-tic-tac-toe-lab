/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

/*---------------------------- Variables (state) ----------------------------*/

let board;      
let turn;        
let winner;      
let tie;        

/*------------------------ Cached Element References ------------------------*/
const squares = document.querySelectorAll('.sqr');       
const messageEl = document.getElementById('message');   

let resetBtn = document.getElementById('reset');
if (!resetBtn) {
  resetBtn = document.createElement('button');
  resetBtn.id = 'reset';
  resetBtn.textContent = 'Reset Game';
  messageEl.insertAdjacentElement('afterend', resetBtn);
}

/*-------------------------------- Functions --------------------------------*/

function init() {
  board = Array(9).fill('');
  turn = 'X';
  winner = null;
  tie = false;

   squares.forEach(sq => {
    sq.textContent = '';
    sq.classList.remove('x', 'o', 'win');
  });

    render();
}

function render() {
  updateBoard();
  updateMessage();
}


function updateBoard() {
  squares.forEach(sq => {
    const idx = Number(sq.id);              
    sq.textContent = board[idx];           
     sq.classList.remove('x', 'o');
    if (board[idx] === 'X') sq.classList.add('x');
    if (board[idx] === 'O') sq.classList.add('o');
  });
}

function updateMessage() {
  if (winner) {
    messageEl.textContent = `${winner} wins! 🎉`;
  } else if (tie) {
    messageEl.textContent = `It's a tie!`;
  } else {
    messageEl.textContent = `Turn: ${turn}`;
  }
}

function handleClick(evt) {
  const idx = Number(evt.target.id);

if (board[idx] !== '' || winner || tie) return;
  placePiece(idx);
if (checkForWinner()) {
    render();
    return;
  }

 checkForTie();
  if (!winner && !tie) switchPlayerTurn();
 render();
}

function placePiece(index) {
  board[index] = turn;
 }

 function checkForWinner() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a]; // 'X' أو 'O'

       document.getElementById(String(a)).classList.add('win');
      document.getElementById(String(b)).classList.add('win');
      document.getElementById(String(c)).classList.add('win');
      return true;
    }

    }
  return false;
}

function checkForTie() {
  if (winner) return false;
  const noEmpty = board.every(cell => cell !== '');
  if (noEmpty) {
    tie = true;
    return true;
  }

   tie = false;
  return false;
}

function switchPlayerTurn() {
  turn = (turn === 'X') ? 'O' : 'X';
}

/*----------------------------- Event Listeners -----------------------------*/
squares.forEach(sq => sq.addEventListener('click', handleClick));

resetBtn.addEventListener('click', init);

init();



