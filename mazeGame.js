// Select important elements
const player = document.getElementById("player");
const goal = document.getElementById("goal");
const walls = document.querySelectorAll(".wall");
const board = document.getElementById("maze-board");

// Player's starting position
let position = { top: 20, left: 20 };

// Amount the player moves each time (in pixels)
const step = 20;

// Function to move the player
function movePlayer(dx, dy) {
  const newTop = position.top + dy;
  const newLeft = position.left + dx;

  // Create a temporary box to check for collision at new position
  const tempBox = document.createElement("div");
  tempBox.style.position = "absolute";
  tempBox.style.top = `${newTop}px`;
  tempBox.style.left = `${newLeft}px`;
  tempBox.style.width = "20px";
  tempBox.style.height = "20px";

  board.appendChild(tempBox);
  const tempRect = tempBox.getBoundingClientRect();

  let collision = false;

  // Check collision against every wall
  walls.forEach(wall => {
    const wallRect = wall.getBoundingClientRect();
    if (
      tempRect.left < wallRect.right &&
      tempRect.right > wallRect.left &&
      tempRect.top < wallRect.bottom &&
      tempRect.bottom > wallRect.top
    ) {
      collision = true;
    }
  });

  board.removeChild(tempBox); // Remove temporary box after checking

  // If no collision, move player
  if (!collision) {
    position.top = newTop;
    position.left = newLeft;
    player.style.top = `${position.top}px`;
    player.style.left = `${position.left}px`;
  }

  // Check if player reached the goal
  const playerRect = player.getBoundingClientRect();
  const goalRect = goal.getBoundingClientRect();
  if (
    playerRect.left < goalRect.right &&
    playerRect.right > goalRect.left &&
    playerRect.top < goalRect.bottom &&
    playerRect.bottom > goalRect.top
  ) {
    setTimeout(() => {
      alert("🎉 You reached the goal!");
      // Reset player position after win
      position = { top: 20, left: 20 };
      player.style.top = `${position.top}px`;
      player.style.left = `${position.left}px`;
    }, 100);
  }
}

// Listen for arrow key presses to move the player
window.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowUp":
      movePlayer(0, -step);
      break;
    case "ArrowDown":
      movePlayer(0, step);
      break;
    case "ArrowLeft":
      movePlayer(-step, 0);
      break;
    case "ArrowRight":
      movePlayer(step, 0);
      break;
  }
});

