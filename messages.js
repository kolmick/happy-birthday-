const typingBox = $("#typingBox");
console.log(typingBox);
const messages = [

"كل سنة وانتي طيبة يا مريم ❤️",

"يارب السنة دي تكون أحلى سنة في حياتك.",

"وتحققي كل أحلامك واحدة واحدة.",

"وتفضلي دايمًا مبتسمة وسعيدة.",

"النهارده معمول مخصوص علشانك.",

"استعدي للمفاجآت اللي جاية 🎉"

];

async function typeText(text){

    typing = true;

    typingBox.textContent = "";

    for(const letter of text){

        typingBox.textContent += letter;

        await sleep(8);

    }

    typing = false;

}

async function playMessages(){

if(!typingBox) return;

for(messageIndex = 0;

messageIndex < messages.length;

messageIndex++){

await typeText(messages[messageIndex]);

await sleep(300);

}

}
function resetMessages(){

messageIndex = 0;

typing = false;

if(typingBox){

typingBox.textContent = "";

}

}

function showMessage(index){

if(!typingBox) return;

if(index < 0) return;

if(index >= messages.length) return;

typeText(messages[index]);

}

function startMessages(){

resetMessages();

playMessages();

}

document.addEventListener("pageChanged",event=>{

const page = event.detail.page;

if(page === 1){

startMessages();

}

});

window.addEventListener("DOMContentLoaded",()=>{

if(typingBox){

typingBox.textContent = "";

}

});
function stopMessages(){

typing = false;

}

function nextMessage(){

if(messageIndex < messages.length - 1){

messageIndex++;

showMessage(messageIndex);

}

}

function previousMessage(){

if(messageIndex > 0){

messageIndex--;

showMessage(messageIndex);

}

}

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

stopMessages();

}else if(App.currentPage===1){

startMessages();

}

});

window.addEventListener("beforeunload",()=>{

stopMessages();

});