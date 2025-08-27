const gridSize = 10;
const game = document.getElementById("game");
const tiles = [];
let playerPos = { x: 4, y: 4 };

// Create grid
for (let y = 0; y < gridSize; y++) {
  const row = [];
  for (let x = 0; x < gridSize; x++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    game.appendChild(tile);
    row.push(tile);
  }
  tiles.push(row);
}

function render() {
  tiles.forEach(row => row.forEach(tile => tile.className = "tile"));
  tiles[playerPos.y][playerPos.x].classList.add("player");
}

function freezeRandomTile() {
  const x = Math.floor(Math.random() * gridSize);
  const y = Math.floor(Math.random() * gridSize);
  const tile = tiles[y][x];
  if (!tile.classList.contains("player") && !tile.classList.contains("broken")) {
    if (tile.classList.contains("frozen")) {
      tile.classList.remove("frozen");
      tile.classList.add("broken");
    } else {
      tile.classList.add("frozen");
    }
  }
}

function movePlayer(dx, dy) {
  const newX = playerPos.x + dx;
  const newY = playerPos.y + dy;
  if (newX < 0 || newX >= gridSize || newY < 0 || newY >= gridSize) return;
  const nextTile = tiles[newY][newX];
  if (nextTile.classList.contains("broken")) return alert("Game Over!");
  playerPos = { x: newX, y: newY };
  render();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "w") movePlayer(0, -1);
  if (e.key === "ArrowDown" || e.key === "s") movePlayer(0, 1);
  if (e.key === "ArrowLeft" || e.key === "a") movePlayer(-1, 0);
  if (e.key === "ArrowRight" || e.key === "d") movePlayer(1, 0);
});

// Start game
render();
setInterval(freezeRandomTile, 1500);