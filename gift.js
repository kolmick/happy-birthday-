const giftContainer = $("#giftContainer");

let giftOpened = false;

function createGift() {

    if (!giftContainer) return;

    giftContainer.innerHTML = `
        <div class="gift-title">
            افتحي الهدية 🎁
        </div>

        <div class="gift-subtitle">
            دوسي على الهدية علشان تشوفي المفاجأة.
        </div>

        <div class="gift-box" id="giftBox">

            <div class="gift-lid">
                <div class="bow"></div>
            </div>

            <div class="gift-body">

                <div class="ribbon-v"></div>

                <div class="ribbon-h"></div>

                <div class="gift-light"></div>

                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>
                <span class="spark"></span>

            </div>

        </div>

        <div
            class="gift-message"
            id="giftMessage">

            كل سنة وانتي طيبة يا مريم ❤️<br><br>

            يا رب حياتك كلها تبقى مليانة
            فرحة ونجاح وضحكة حلوة.

        </div>
    `;

    $("#giftBox").addEventListener(

        "click",

        openGift

    );

}
function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    const box = $("#giftBox");

    const message = $("#giftMessage");

    playClick();

    if (box) {

        box.classList.add("open");

    }

    setTimeout(() => {

        if (message) {

            message.classList.add("show");

        }

    }, 900);

}

function resetGift() {

    giftOpened = false;

    const box = $("#giftBox");

    const message = $("#giftMessage");

    if (box) {

        box.classList.remove("open");

    }

    if (message) {

        message.classList.remove("show");

    }

}

document.addEventListener("pageChanged", event => {

    if (event.detail.page === 2 && !giftContainer.innerHTML) {

        createGift();

    }

});

window.addEventListener("DOMContentLoaded", () => {

    createGift();

});
function giftCompleted() {

    return giftOpened;

}

function closeGift() {

    const box = $("#giftBox");

    const message = $("#giftMessage");

    if (box) {

        box.classList.remove("open");

    }

    if (message) {

        message.classList.remove("show");

    }

    giftOpened = false;

}

document.addEventListener("pageChanged", event => {

    if (event.detail.page !== 2) {

        closeGift();

    }

});

window.addEventListener("beforeunload", () => {

    closeGift();

});