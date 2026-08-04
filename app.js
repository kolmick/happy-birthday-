window.addEventListener("DOMContentLoaded", () => {

    const loader = $("#loader");

    if (loader) {

        setTimeout(() => {

            loader.style.animation = "loaderOut .8s forwards";

            setTimeout(() => {

                loader.remove();

            }, 800);

        }, 1200);

    }

    updateButtons();

    updateDots();

    createParticles();

    const start = $("#startButton");

    if (start) {

        start.addEventListener("click", () => {

            startMusic();

            nextPage();

        });

    }

    const restart = $("#restartButton");

    if (restart) {

        restart.addEventListener("click", () => {

            firstPage();

            resetGift();

            resetCake();

            resetGame();

        });

    }

});

function createParticles() {

    const canvas = $("#particles");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = innerWidth;

    canvas.height = innerHeight;

    const particles = [];

    for (let i = 0; i < 100; i++) {

        particles.push({

            x: random(0, canvas.width),

            y: random(0, canvas.height),

            r: random(.5, 2),

            s: random(.2, .8),

            a: random(.2, .9)

        });

    }

    function animate() {

        ctx.clearRect(

            0,

            0,

            canvas.width,

            canvas.height

        );

        particles.forEach(p => {

            p.y += p.s;

            if (p.y > canvas.height) {

                p.y = 0;

                p.x = random(0, canvas.width);

            }

            ctx.beginPath();

            ctx.arc(

                p.x,

                p.y,

                p.r,

                0,

                Math.PI * 2

            );

            ctx.fillStyle =

                `rgba(255,255,255,${p.a})`;

            ctx.fill();

        });

        requestAnimationFrame(animate);

    }

    animate();

    window.addEventListener("resize", () => {

        canvas.width = innerWidth;

        canvas.height = innerHeight;

    });

}
window.addEventListener("load", () => {

    showPage(0);

});

document.addEventListener("pageChanged", event => {

    switch (event.detail.page) {

        case 1:

            startMessages();

            break;

        case 2:

            if (!giftCompleted()) {

                resetGift();

            }

            break;

        case 3:

            resetCake();

            break;

        case 4:

            startFireworks();

            break;

        case 5:

            resetGame();

            break;

    }

});

window.addEventListener("keydown", event => {

    if (App.isAnimating) return;

    if (event.key === "ArrowLeft") {

        nextPage();

    }

    if (event.key === "ArrowRight") {

        previousPage();

    }

});

window.addEventListener("touchstart", event => {

    App.touchStartX = event.changedTouches[0].clientX;

}, { passive: true });

window.addEventListener("touchend", event => {

    App.touchEndX = event.changedTouches[0].clientX;

    const distance = App.touchEndX - App.touchStartX;

    if (Math.abs(distance) < 60) return;

    if (distance < 0) {

        nextPage();

    } else {

        previousPage();

    }

}, { passive: true });

window.addEventListener("beforeunload", () => {

    stopFireworks();

    resetGame();

    resetCake();

    resetGift();

});