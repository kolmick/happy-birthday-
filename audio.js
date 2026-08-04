const music = $("#music");

let musicStarted = false;

function startMusic() {

    if (!music) return;

    if (musicStarted) return;

    music.volume = 0;

    music.play().then(() => {

        musicStarted = true;

        fadeInMusic();

    }).catch(() => {});

}

function fadeInMusic() {

    if (!music) return;

    let volume = 0;

    const timer = setInterval(() => {

        volume += 0.05;

        if (volume >= 1) {

            volume = 1;

            clearInterval(timer);

        }

        music.volume = volume;

    }, 120);

}

function fadeOutMusic(callback) {

    if (!music) return;

    let volume = music.volume;

    const timer = setInterval(() => {

        volume -= 0.05;

        if (volume <= 0) {

            volume = 0;

            clearInterval(timer);

            music.pause();

            if (callback) {

                callback();

            }

        }

        music.volume = volume;

    }, 100);

}

function toggleMusic() {

    if (!musicStarted) {

        startMusic();

        return;

    }

    if (music.paused) {

        music.play();

        fadeInMusic();

    } else {

        fadeOutMusic();

    }

}
function bindMusicEvents() {

    const unlock = () => {

        startMusic();

        document.removeEventListener("touchstart", unlock);
        document.removeEventListener("click", unlock);
        document.removeEventListener("keydown", unlock);

    };

    document.addEventListener("touchstart", unlock, { once: true });

    document.addEventListener("click", unlock, { once: true });

    document.addEventListener("keydown", unlock, { once: true });

}

window.addEventListener("DOMContentLoaded", () => {

    bindMusicEvents();

    const start = $("#startButton");

    const restart = $("#restartButton");

    if (start) {

        start.addEventListener("click", startMusic);

    }

    if (restart) {

        restart.addEventListener("click", () => {

            if (music) {

                music.currentTime = 0;

            }

            startMusic();

        });

    }

});