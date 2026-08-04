const prevButton=$("#prevPage");

const nextButton=$("#nextPage");

const startButton=$("#startButton");

const restartButton=$("#restartButton");

function bindNavigation(){

if(prevButton){

prevButton.addEventListener("click",()=>{

playClick();

previousPage();

});

}

if(nextButton){

nextButton.addEventListener("click",()=>{

playClick();

nextPage();

});

}

if(startButton){

startButton.addEventListener("click",()=>{

playClick();

nextPage();

});

}

document.addEventListener("keydown",event=>{

if(App.isAnimating)return;

switch(event.key){

case"ArrowLeft":

nextPage();

break;

case"ArrowRight":

previousPage();

break;

case"PageDown":

nextPage();

break;

case"PageUp":

previousPage();

break;

}

});

}

function goToPage(index){

showPage(index);

}

function firstPage(){

showPage(0);

}

function lastPage(){

showPage(App.totalPages-1);

}
function updateNavigation(){

const prev=$("#prevPage");

const next=$("#nextPage");

if(prev){

prev.style.visibility=

App.currentPage===0

?

"hidden"

:

"visible";

}

if(next){

next.textContent=

App.currentPage===App.totalPages-1

?

"إنهاء"

:

"التالي";

}

const dots=$$("#pageDots .dot");

dots.forEach((dot,index)=>{

dot.classList.toggle(

"active",

index===App.currentPage

);

});

}

window.addEventListener("DOMContentLoaded",()=>{

bindNavigation();

updateNavigation();

});

document.addEventListener("pageChanged",()=>{

updateNavigation();

});

function dispatchPageChanged(){

document.dispatchEvent(

new CustomEvent("pageChanged",{

detail:{

page:App.currentPage

}

})

);

}