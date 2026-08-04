const cakeContainer = $("#cakeContainer");

let candlesOff = 0;

let cakeFinished = false;

function createCake() {

    if (!cakeContainer) return;

    cakeContainer.innerHTML = `
        <div class="cake-title">
            عيد ميلاد سعيد 🎂
        </div>

        <div class="cake-text">
            اطفي الشمع كله علشان الاحتفال يبدأ.
        </div>

        <div class="cake">

            <div class="layer one"></div>

            <div class="layer two"></div>

            <div class="layer three"></div>

            <div class="cream"></div>

            <div class="candles">

                <div class="candle">
                    <div class="flame"></div>
                </div>

                <div class="candle">
                    <div class="flame"></div>
                </div>

                <div class="candle">
                    <div class="flame"></div>
                </div>

            </div>

            <div class="plate"></div>

        </div>
    `;

    bindCandles();

}

function bindCandles() {

    const candles = $$(".candle");

    candles.forEach(candle => {

        candle.addEventListener(

            "click",

            () => {

                blowCandle(candle);

            }

        );

    });

}
function blowCandle(candle) {

    const flame = candle.querySelector(".flame");

    if (!flame) return;

    if (flame.classList.contains("off")) return;

    flame.classList.add("off");

    playClick();

    candlesOff++;

    if (candlesOff >= 3 && !cakeFinished) {

        cakeFinished = true;

        setTimeout(() => {

            startFireworks();

            nextPage();

        }, 1200);

    }

}

function resetCake() {

    candlesOff = 0;

    cakeFinished = false;

    const flames = $$(".flame");

    flames.forEach(flame => {

        flame.classList.remove("off");

    });

}

function blowAllCandles() {

    const candles = $$(".candle");

    candles.forEach(candle => {

        blowCandle(candle);

    });

}
function cakeCompleted() {

    return cakeFinished;

}

document.addEventListener("pageChanged", event => {

    if (event.detail.page === 3) {

        if (!cakeContainer.innerHTML) {

            createCake();

        } else {

            resetCake();

        }

    }

});

window.addEventListener("DOMContentLoaded", () => {

    createCake();

});

window.addEventListener("beforeunload", () => {

    resetCake();

});