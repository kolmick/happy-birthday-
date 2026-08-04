const fireworksCanvas = $("#fireworks");

const fireworksCtx = fireworksCanvas.getContext("2d");

let particles = [];

let animationId = null;

function resizeFireworks() {

    fireworksCanvas.width = innerWidth;

    fireworksCanvas.height = innerHeight;

}

window.addEventListener("resize", resizeFireworks);

resizeFireworks();

class Particle {

    constructor(x, y, angle, speed, color) {

        this.x = x;

        this.y = y;

        this.vx = Math.cos(angle) * speed;

        this.vy = Math.sin(angle) * speed;

        this.life = 100;

        this.size = random(2, 5);

        this.color = color;

    }

    update() {

        this.x += this.vx;

        this.y += this.vy;

        this.vy += 0.05;

        this.life--;

    }

    draw() {

        fireworksCtx.globalAlpha = this.life / 100;

        fireworksCtx.beginPath();

        fireworksCtx.arc(

            this.x,

            this.y,

            this.size,

            0,

            Math.PI * 2

        );

        fireworksCtx.fillStyle = this.color;

        fireworksCtx.fill();

    }

}

function explosion(x, y) {

    const colors = [

        "#4d8dff",

        "#7b61ff",

        "#ff5ad9",

        "#ffd54a",

        "#ffffff"

    ];

    const color = colors[randomInt(0, colors.length - 1)];

    for (let i = 0; i < 120; i++) {

        particles.push(

            new Particle(

                x,

                y,

                random(0, Math.PI * 2),

                random(2, 8),

                color

            )

        );

    }

}
function animateFireworks() {

    fireworksCtx.clearRect(

        0,

        0,

        fireworksCanvas.width,

        fireworksCanvas.height

    );

    particles.forEach((particle, index) => {

        particle.update();

        particle.draw();

        if (particle.life <= 0) {

            particles.splice(index, 1);

        }

    });

    animationId = requestAnimationFrame(

        animateFireworks

    );

}

function launchFireworks(count = 10) {

    let fired = 0;

    const timer = setInterval(() => {

        explosion(

            random(

                fireworksCanvas.width * .2,

                fireworksCanvas.width * .8

            ),

            random(

                fireworksCanvas.height * .15,

                fireworksCanvas.height * .55

            )

        );

        fired++;

        if (fired >= count) {

            clearInterval(timer);

        }

    }, 450);

}

function startFireworks() {

    if (!animationId) {

        animateFireworks();

    }

    launchFireworks(12);

}

function stopFireworks() {

    if (animationId) {

        cancelAnimationFrame(animationId);

        animationId = null;

    }

    particles.length = 0;

    fireworksCtx.clearRect(

        0,

        0,

        fireworksCanvas.width,

        fireworksCanvas.height

    );

}
document.addEventListener("pageChanged", event => {

    const page = event.detail.page;

    if (page === 4) {

        startFireworks();

    } else {

        stopFireworks();

    }

});

window.addEventListener("DOMContentLoaded", () => {

    resizeFireworks();

});

window.addEventListener("beforeunload", () => {

    stopFireworks();

});

window.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        stopFireworks();

    } else if (App.currentPage === 4) {

        startFireworks();

    }

});