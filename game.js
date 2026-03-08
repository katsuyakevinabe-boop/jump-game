
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let width, height;

function resize(){
width = canvas.clientWidth;
height = canvas.clientHeight;
canvas.width = width;
canvas.height = height;
}
window.addEventListener("resize", resize);
resize();

let player = {x:80,y:0,w:40,h:40,vy:0,jump:false};
let gravity = 0.7;
let ground;
let obstacles=[];
let score=0;
let gameOver=false;

function reset(){
ground = height-50;
player.y = ground-player.h;
player.vy=0;
obstacles=[];
score=0;
gameOver=false;
document.getElementById("restart").style.display="none";
}

reset();

function spawnObstacle(){
obstacles.push({
x:width,
y:ground-30,
w:30,
h:30
});
}

setInterval(()=>{
if(!gameOver) spawnObstacle();
},1500);

function jump(){
if(!player.jump){
player.vy=-14;
player.jump=true;
}
}

document.addEventListener("click",jump);
document.addEventListener("touchstart",jump);

document.getElementById("restart").onclick=()=>{
reset();
};

function update(){

if(gameOver) return;

player.vy+=gravity;
player.y+=player.vy;

if(player.y>=ground-player.h){
player.y=ground-player.h;
player.vy=0;
player.jump=false;
}

obstacles.forEach(o=>{
o.x-=6;
});

obstacles = obstacles.filter(o=>o.x>-50);

obstacles.forEach(o=>{
if(player.x < o.x+o.w &&
player.x+player.w > o.x &&
player.y < o.y+o.h &&
player.y+player.h > o.y){
endGame();
}
});

score++;
document.getElementById("score").innerText="Score: "+score;
}

function draw(){

ctx.clearRect(0,0,width,height);

ctx.fillStyle="#654321";
ctx.fillRect(0,ground,width,50);

ctx.fillStyle="red";
ctx.fillRect(player.x,player.y,player.w,player.h);

ctx.fillStyle="green";
obstacles.forEach(o=>{
ctx.fillRect(o.x,o.y,o.w,o.h);
});
}

function loop(){
update();
draw();
requestAnimationFrame(loop);
}

loop();

function endGame(){
gameOver=true;
saveScore(score);
document.getElementById("restart").style.display="inline-block";
}

function saveScore(s){
let list = JSON.parse(localStorage.getItem("jump_rank")||"[]");
list.push(s);
list.sort((a,b)=>b-a);
list=list.slice(0,10);
localStorage.setItem("jump_rank",JSON.stringify(list));
renderRanking();
}

function renderRanking(){
let list = JSON.parse(localStorage.getItem("jump_rank")||"[]");
let el = document.getElementById("rankList");
el.innerHTML="";
list.forEach(s=>{
let li=document.createElement("li");
li.innerText=s;
el.appendChild(li);
});
}

renderRanking();
