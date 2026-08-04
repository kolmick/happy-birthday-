const $ = selector => document.querySelector(selector);

const $$ = selector => document.querySelectorAll(selector);

const App = {

currentPage:0,

totalPages:7,

isAnimating:false,

touchStartX:0,

touchEndX:0

};

function random(min,max){

return Math.random()*(max-min)+min;

}

function randomInt(min,max){

return Math.floor(random(min,max+1));

}

function clamp(value,min,max){

return Math.min(Math.max(value,min),max);

}

function sleep(ms){

return new Promise(resolve=>{

setTimeout(resolve,ms);

});

}

function create(tag,className=""){

const element=document.createElement(tag);

if(className){

element.className=className;

}

return element;

}

function playClick(){

if(navigator.vibrate){

navigator.vibrate(15);

}

}

function fadeIn(element){

if(!element)return;

element.style.opacity="0";

element.style.display="block";

requestAnimationFrame(()=>{

element.style.transition="opacity .45s";

element.style.opacity="1";

});

}

function fadeOut(element){

if(!element)return;

element.style.transition="opacity .45s";

element.style.opacity="0";

setTimeout(()=>{

element.style.display="none";

},450);

}

function updateDots(){

const dots=$$("#pageDots .dot");

dots.forEach((dot,index)=>{

dot.classList.toggle(

"active",

index===App.currentPage

);

});

}

function updateButtons(){

const prev=$("#prevPage");

const next=$("#nextPage");

if(prev){

prev.disabled=

App.currentPage===0;

}

if(next){

next.textContent=

App.currentPage===App.totalPages-1

?

"إنهاء"

:

"التالي";

}

}
function showPage(index){

if(App.isAnimating)return;

if(index<0)return;

if(index>=App.totalPages)return;

const pages=$$(".page");

const current=pages[App.currentPage];

const target=pages[index];

if(!current||!target)return;

App.isAnimating=true;

current.classList.remove("active");

if(index>App.currentPage){

current.classList.add("prev");

target.classList.remove("prev");

target.classList.remove("next");

}else{

current.classList.add("next");

target.classList.remove("prev");

target.classList.remove("next");

}

target.classList.add("active");

App.currentPage=index;

updateDots();

updateButtons();

setTimeout(()=>{

pages.forEach(page=>{

if(!page.classList.contains("active")){

page.classList.remove("prev");

page.classList.remove("next");

}

});

App.isAnimating=false;

},700);

}

function nextPage(){

if(App.currentPage<App.totalPages-1){

showPage(App.currentPage+1);

}else{

showPage(0);

}

}

function previousPage(){

if(App.currentPage>0){

showPage(App.currentPage-1);

}

}

window.addEventListener("resize",()=>{

const canvas=$("#particles");

if(canvas){

canvas.width=innerWidth;

canvas.height=innerHeight;

}

});
function initSwipe(){

    const app=$("#app");

    if(!app)return;

    app.addEventListener("touchstart",event=>{

        App.touchStartX=event.changedTouches[0].clientX;

    },{passive:true});

    app.addEventListener("touchend",event=>{

        App.touchEndX=event.changedTouches[0].clientX;

        const distance=

        App.touchEndX-App.touchStartX;

        if(Math.abs(distance)<60)return;

        if(distance<0){

            nextPage();

        }else{

            previousPage();

        }

    },{passive:true});

}

window.addEventListener("load",()=>{

    const loader=$("#loader");

    updateDots();

    updateButtons();

    initSwipe();

    if(loader){

        setTimeout(()=>{

            loader.style.animation=

            "loaderOut .8s forwards";

            setTimeout(()=>{

                loader.remove();

            },800);

        },1200);

    }

});