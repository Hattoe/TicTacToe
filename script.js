const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const restartButton = document.getElementById("restart");

let squares = Array(9).fill(null);
let currentPlayer = "X";
let winner = null;

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function startGame(){
  squares = Array(9).fill(null);
  currentPlayer = "X";
  winner = null;
  drawBoard();
  updateStatus();
}

function drawBoard(){
  boardElement.innerHTML = "";

  squares.forEach((mark, index) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    if (mark) cell.classList.add(mark.toLowerCase());
    cell.textContent = mark || "";
    cell.disabled = Boolean(mark) || gameIsOver();
    cell.addEventListener("click", () => handleClick(index));
    boardElement.appendChild(cell);
  });
}

function handleClick(index){
  if(squares[index] || gameIsOver()) return;

  squares[index] = currentPlayer;
  winner = findWinner();

  if(!gameIsOver()){
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }

  drawBoard();
  updateStatus();
  if(winner)highlightWin(winner.line);
}

function findWinner(){
  for(const line of WINNING_LINES){
    const [a, b, c] = line;
    const mark = squares[a];
    if(mark && mark === squares[b] && mark === squares[c]){
      return { player: mark, line };
    }
  }
  return null;
}

function isDraw(){
  return squares.every((square) => square !== null);
}

function gameIsOver(){
  return Boolean(winner) || isDraw();
}

function updateStatus(){
  if(winner){
    statusElement.textContent = winner.player + " wins";
  }else if(isDraw()){
    statusElement.textContent = "Draw";
  }else{
    statusElement.textContent = currentPlayer + "'s turn";
  }
}

function highlightWin(line){
  const cells = boardElement.querySelectorAll(".cell");
  line.forEach((index) => {
    cells[index].classList.add("win");
  });
}

restartButton.addEventListener("click", startGame);
startGame();
