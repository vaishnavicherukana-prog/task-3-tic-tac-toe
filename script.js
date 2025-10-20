let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;
let mode = 'human';

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}

function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  statusElement.textContent = '';
  renderBoard();
}

function renderBoard() {
  boardElement.innerHTML = '';
  board.forEach((cell, index) => {
    const cellElement = document.createElement('div');
    cellElement.className = 'cell';
    cellElement.textContent = cell;
    cellElement.addEventListener('click', () => handleClick(index));
    boardElement.appendChild(cellElement);
  });
}

function handleClick(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWin(currentPlayer)) {
    statusElement.textContent = `${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (board.every(cell => cell)) {
    statusElement.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

  if (mode === 'computer' && currentPlayer === 'O') {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  const emptyIndices = board.map((cell, i) => cell ? null : i).filter(i => i !== null);
  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  handleClick(randomIndex);
}

function checkWin(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === player)
  );
}

renderBoard();
let scoreX = 0, scoreO = 0, scoreDraw = 0;

function updateScore(winner) {
  if (winner === 'X') scoreX++;
  else if (winner === 'O') scoreO++;
  else scoreDraw++;

  document.getElementById('scoreX').textContent = scoreX;
  document.getElementById('scoreO').textContent = scoreO;
  document.getElementById('scoreDraw').textContent = scoreDraw;
}

function handleClick(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWin(currentPlayer)) {
    statusElement.textContent = `${currentPlayer} wins!`;
    updateScore(currentPlayer);
    gameActive = false;
    return;
  }

  if (board.every(cell => cell)) {
    statusElement.textContent = "It's a draw!";
    updateScore('draw');
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

  if (mode === 'computer' && currentPlayer === 'O') {
    setTimeout(smartComputerMove, 500);
  }
}

function smartComputerMove() {
  // Try to win or block
  const winOrBlock = findBestMove('O') || findBestMove('X');
  const move = winOrBlock !== null ? winOrBlock : board.findIndex(cell => cell === null);
  handleClick(move);
}

function findBestMove(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;
    const values = [board[a], board[b], board[c]];
    const countPlayer = values.filter(v => v === player).length;
    const countEmpty = values.filter(v => v === null).length;
    if (countPlayer === 2 && countEmpty === 1) {
      const emptyIndex = pattern.find(i => board[i] === null);
      return emptyIndex;
    }
  }
  return null;
}