const gameContainer = $("#gameContainer");

let gameStarted = false;

let score = 0;

let level = 1;

let timeLeft = 30;

let bestScore = Number(localStorage.getItem("maryamBest")) || 0;

let gameTimer = null;

let spawnTimer = null;

function createGame() {

    if (!gameContainer) return;

    gameContainer.innerHTML = `

    <div class="game-wrapper">

        <div class="game-header">

            <div class="game-card">

                <span>النقاط</span>

                <strong id="score">0</strong>

            </div>

            <div class="game-card">

                <span>المستوى</span>

                <strong id="level">1</strong>

            </div>

            <div class="game-card">

                <span>الوقت</span>

                <strong id="time">30</strong>

            </div>

            <div class="game-card">

                <span>أفضل نتيجة</span>

                <strong id="best">${bestScore}</strong>

            </div>

        </div>

        <div
        class="game-area"
        id="gameArea">

        </div>

        <button
        class="start-game"
        id="startGame">

        ابدأ اللعبة

        </button>

        <div
        class="game-message"
        id="gameMessage">

        </div>

    </div>

    `;

    $("#startGame").addEventListener(

        "click",

        startGame

    );

}
function startGame() {

    gameStarted = true;

    score = 0;

    level = 1;

    timeLeft = 30;

    updateGameUI();

    $("#gameMessage").textContent = "";

    $("#gameArea").innerHTML = "";

    clearInterval(gameTimer);

    clearInterval(spawnTimer);

    spawnHeart();

    spawnTimer = setInterval(() => {

        spawnHeart();

    }, 900);

    gameTimer = setInterval(() => {

        timeLeft--;

        if (timeLeft <= 0) {

            finishGame();

        }

        updateGameUI();

    }, 1000);

}

function spawnHeart() {

    const area = $("#gameArea");

    const heart = create("div","heart");

    heart.textContent = "❤️";

    heart.style.left = randomInt(5,85) + "%";

    heart.style.top = randomInt(5,80) + "%";

    heart.addEventListener("click", () => {

        playClick();

        score++;

        if (score % 10 === 0) {

            level++;

            clearInterval(spawnTimer);

            spawnTimer = setInterval(

                spawnHeart,

                Math.max(250,900-level*80)

            );

        }

        explosionEffect(heart);

        heart.remove();

        updateGameUI();

    });

    area.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },1800);

}

function explosionEffect(target) {

    const area = $("#gameArea");

    const dot = create("div","explosion");

    dot.style.left = target.offsetLeft + 22 + "px";

    dot.style.top = target.offsetTop + 22 + "px";

    area.appendChild(dot);

    setTimeout(() => {

        dot.remove();

    },600);

}
function updateGameUI() {

    $("#score").textContent = score;

    $("#level").textContent = level;

    $("#time").textContent = timeLeft;

    $("#best").textContent = bestScore;

}

function finishGame() {

    clearInterval(gameTimer);

    clearInterval(spawnTimer);

    gameStarted = false;

    if (score > bestScore) {

        bestScore = score;

        localStorage.setItem(

            "maryamBest",

            bestScore

        );

    }

    updateGameUI();

    $("#gameArea").innerHTML = "";

    $("#gameMessage").textContent =

        "خلص الوقت ❤️ نتيجتك " + score;

}

function resetGame() {

    clearInterval(gameTimer);

    clearInterval(spawnTimer);

    gameStarted = false;

    score = 0;

    level = 1;

    timeLeft = 30;

    const area = $("#gameArea");

    if (area) {

        area.innerHTML = "";

    }

    const message = $("#gameMessage");

    if (message) {

        message.textContent = "";

    }

    updateGameUI();

}
document.addEventListener("pageChanged", event => {

    if (event.detail.page === 5) {

        if (!gameContainer.innerHTML) {

            createGame();

        } else {

            resetGame();

        }

    } else if (gameStarted) {

        clearInterval(gameTimer);

        clearInterval(spawnTimer);

    }

});

window.addEventListener("DOMContentLoaded", () => {

    createGame();

    updateGameUI();

});

window.addEventListener("beforeunload", () => {

    clearInterval(gameTimer);

    clearInterval(spawnTimer);

});