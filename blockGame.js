// Game Constants & Variables
let inputDir = { x: 0, y: 0 };
const foodSound = new Audio('music/food.mp3');
const gameOverSound = new Audio('music/gameover.mp3');
const moveSound = new Audio('music/move.mp3');
const musicSound = new Audio('music/music.mp3');
let speed = 19;
let score = 0;
let lastPaintTime = 0;
let blockArr = [
    { x: 13, y: 15 }
];

let food = { x: 6, y: 7 };

// Game Functions
function main(ctime) {
    window.requestAnimationFrame(main);
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(block) {
    // Collides with self
    for (let i = 1; i < blockArr.length; i++) {
        if (block[i].x === block[0].x && block[i].y === block[0].y) {
            return true;
        }
    }
    // Collides with wall
    if (block[0].x >= 18 || block[0].x <= 0 || block[0].y >= 18 || block[0].y <= 0) {
        return true;
    }
    return false;
}

function gameEngine() {
    // Part 1: Update block and food
    if (isCollide(blockArr)) {
        gameOverSound.play();
        musicSound.pause();
        inputDir = { x: 0, y: 0 };
        alert("Game Over. Press any key to play again!");
        blockArr = [{ x: 13, y: 15 }];
        musicSound.play();
        score = 0;
        scoreBox.innerHTML = "Score: " + score;
    }

    // Eating the food
    if (blockArr[0].y === food.y && blockArr[0].x === food.x) {
        foodSound.play();
        score += 1;
        if (score > hiscoreval) {
            hiscoreval = score;
            localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
            hiscoreBox.innerHTML = "High Score: " + hiscoreval;
        }
        scoreBox.innerHTML = "Score: " + score;
        blockArr.unshift({ x: blockArr[0].x + inputDir.x, y: blockArr[0].y + inputDir.y });
        let a = 2, b = 16;
        food = {
            x: Math.round(a + (b - a) * Math.random()),
            y: Math.round(a + (b - a) * Math.random())
        };
    }

    // Move the block
    for (let i = blockArr.length - 2; i >= 0; i--) {
        blockArr[i + 1] = { ...blockArr[i] };
    }

    blockArr[0].x += inputDir.x;
    blockArr[0].y += inputDir.y;

    // Part 2: Display block and food
    board.innerHTML = "";
    blockArr.forEach((e, index) => {
        let blockElement = document.createElement('div');
        blockElement.style.gridRowStart = e.y;
        blockElement.style.gridColumnStart = e.x;

        if (index === 0) {
            blockElement.classList.add('head');
        } else {
            blockElement.classList.add('block');
        }
        board.appendChild(blockElement);
    });

    // Draw the food
    let foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
}

// Main logic starts here
musicSound.play();
let hiscore = localStorage.getItem("hiscore");
let hiscoreval;

if (hiscore === null) {
    hiscoreval = 0;
    localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
} else {
    hiscoreval = JSON.parse(hiscore);
    hiscoreBox.innerHTML = "High Score: " + hiscoreval;
}

scoreBox.innerHTML = "Score: " + score;

window.requestAnimationFrame(main);

window.addEventListener('keydown', e => {
    inputDir = { x: 0, y: 1 }; // start movement
    moveSound.play();
    switch (e.key) {
        case "ArrowUp":
            inputDir.x = 0;
            inputDir.y = -1;
            break;
        case "ArrowDown":
            inputDir.x = 0;
            inputDir.y = 1;
            break;
        case "ArrowLeft":
            inputDir.x = -1;
            inputDir.y = 0;
            break;
        case "ArrowRight":
            inputDir.x = 1;
            inputDir.y = 0;
            break;
    }
});
