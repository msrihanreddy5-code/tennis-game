// =====================================================
// TABLE TENNIS PRO — Difficulty + Arrows + Match=11
// =====================================================

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const restartBtn = document.getElementById("restartBtn");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let difficulty = "medium";

// LEFT BAT
let leftBat = {
    x: 40,
    y: canvas.height / 2 - 60,
    width: 15,
    height: 120,
    speed: 10
};

// RIGHT BAT
let rightBat = {
    x: canvas.width - 55,
    y: canvas.height / 2 - 60,
    width: 15,
    height: 120,
    speed: 10
};

// BALL
let ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 12,
    dx: 7,
    dy: 7
};

let keys = {};
let scoreL = 0;
let scoreR = 0;

// DIFFICULTY SETTINGS
const settings = {
    easy:   { ballSpeed: 5, aiSpeed: 4 },
    medium: { ballSpeed: 7, aiSpeed: 7 },
    hard:   { ballSpeed: 10, aiSpeed: 11 }
};

// START GAME WITH DIFFICULTY
function startGame(level) {
    difficulty = level;

    // Apply difficulty speeds
    ball.dx = settings[level].ballSpeed;
    ball.dy = settings[level].ballSpeed;
    rightBat.speed = settings[level].aiSpeed;

    document.getElementById("menu").style.display = "none";
    canvas.style.display = "block";
    restartBtn.style.display = "block";

    update();
}

// RESTART MATCH (NO PAGE RELOAD)
function restartGame() {
    scoreL = 0;
    scoreR = 0;
    leftBat.y = canvas.height / 2 - 60;
    rightBat.y = canvas.height / 2 - 60;
    resetBall();
}

// INPUT
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// DRAW TABLE, NET, BALL, PADDLES
function draw() {
    ctx.fillStyle = "#0b8f4b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // NET
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.setLineDash([]);

    // BATS
    ctx.fillStyle = "white";
    ctx.fillRect(leftBat.x, leftBat.y, leftBat.width, leftBat.height);
    ctx.fillRect(rightBat.x, rightBat.y, rightBat.width, rightBat.height);

    // BALL
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    // SCORE
    ctx.font = "50px Arial";
    ctx.fillText(scoreL, canvas.width / 2 - 100, 80);
    ctx.fillText(scoreR, canvas.width / 2 + 60, 80);
}

// BATS MOVEMENT (ARROW KEYS)
function moveBats() {
    // LEFT BAT: Arrow Up / Arrow Down
    if (keys["ArrowUp"]) leftBat.y -= leftBat.speed;
    if (keys["ArrowDown"]) leftBat.y += leftBat.speed;

    // RIGHT BAT: Arrow Right moves UP, Arrow Left moves DOWN
    if (keys["ArrowRight"]) rightBat.y -= rightBat.speed;
    if (keys["ArrowLeft"]) rightBat.y += rightBat.speed;

    // Boundaries
    leftBat.y = Math.max(0, Math.min(canvas.height - leftBat.height, leftBat.y));
    rightBat.y = Math.max(0, Math.min(canvas.height - rightBat.height, rightBat.y));
}

// COLLISION
function collide(bat) {
    return (
        ball.x - ball.radius < bat.x + bat.width &&
        ball.x + ball.radius > bat.x &&
        ball.y > bat.y &&
        ball.y < bat.y + bat.height
    );
}

// RESET BALL
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;

    ball.dx = settings[difficulty].ballSpeed * (Math.random() > 0.5 ? 1 : -1);
    ball.dy = settings[difficulty].ballSpeed * (Math.random() > 0.5 ? 1 : -1);
}

// MATCH POINT = 11
function checkWinner() {
    if (scoreL === 10 || scoreR === 10) {
        alert("🔥 MATCH POINT!");
    }

    if (scoreL >= 11) {
        alert("🏆 Left Player Wins!");
        restartGame();
    }

    if (scoreR >= 11) {
        alert("🏆 Right Player Wins!");
        restartGame();
    }
}

// MAIN UPDATE LOOP
function update() {
    moveBats();

    // Ball movement
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Wall bounce
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height)
        ball.dy *= -1;

    // Paddle collision
    if (collide(leftBat) || collide(rightBat)) {
        ball.dx *= -1.1;
        ball.dy *= 1.05;
    }

    // Score Right
    if (ball.x < 0) {
        scoreR++;
        checkWinner();
        resetBall();
    }

    // Score Left
    if (ball.x > canvas.width) {
        scoreL++;
        checkWinner();
        resetBall();
    }

    draw();
    requestAnimationFrame(update);
}
