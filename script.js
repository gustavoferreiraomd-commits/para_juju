const screens = document.querySelectorAll(".screen");
const music = document.getElementById("music");

let correctChest = Math.floor(Math.random() * 3);
let specialHeart = Math.floor(Math.random() * 15);

function changeScreen(id){
screens.forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function startGame(){
music.play();
generateChests();
changeScreen("chests");
}

function generateChests(){
const container = document.querySelector(".chest-container");
container.innerHTML="";
for(let i=0;i<3;i++){
let chest=document.createElement("div");
chest.innerHTML="🧰";
chest.classList.add("chest");
chest.onclick=()=>checkChest(i);
container.appendChild(chest);
}
}

function checkChest(index){
let msg=document.getElementById("chestMessage");
if(index===correctChest){
msg.innerText="Você encontrou o começo da nossa história 💖";
setTimeout(()=>changeScreen("memory"),1500);
}else{
msg.innerText="Hmm… não é esse 👀 tenta de novo!";
}
}

function checkMemory(){
let input=document.getElementById("memoryInput").value;
let msg=document.getElementById("memoryMessage");

// PERSONALIZE AQUI
if(input==="18/03/2024"){
msg.innerText="Desde esse dia eu sou mais feliz 💫";
setTimeout(()=>changeScreen("wordPuzzle"),1500);
}else{
msg.innerText="Quase... pensa no dia que mudou tudo 😉";
}
}

// Palavra embaralhada
let word="amor";
document.getElementById("scrambled").innerText=
word.split('').sort(()=>0.5-Math.random()).join('');

function checkWord(){
let input=document.getElementById("wordInput").value.toLowerCase();
let msg=document.getElementById("wordMessage");

if(input===word){
msg.innerText="Porque é isso que eu sinto por você ❤️";
setTimeout(()=>{
generateHearts();
changeScreen("heartGame");
},1500);
}else{
msg.innerText="Hmm... tenta de novo 💭";
}
}

function generateHearts(){
const container=document.getElementById("heartsContainer");
container.innerHTML="";
for(let i=0;i<15;i++){
let heart=document.createElement("div");
heart.innerHTML="❤️";
heart.classList.add("heart");
heart.onclick=()=>checkHeart(i);
container.appendChild(heart);
}
}

function checkHeart(index){
if(index===specialHeart){
launchConfetti();
changeScreen("final");
}else{
alert("Esse não é o especial 😅 tenta outro!");
}
}

// Confete simples
function launchConfetti(){
for(let i=0;i<50;i++){
let conf=document.createElement("div");
conf.innerHTML="💖";
conf.style.position="absolute";
conf.style.left=Math.random()*100+"%";
conf.style.top="-20px";
conf.style.fontSize="20px";
conf.style.animation="fall 3s linear forwards";
document.body.appendChild(conf);
}
}

const style=document.createElement('style');
style.innerHTML=`
@keyframes fall{
to{transform:translateY(110vh) rotate(720deg);opacity:0;}
}`;
document.head.appendChild(style);
