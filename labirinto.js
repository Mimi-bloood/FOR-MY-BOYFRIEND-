const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const movesText =
document.getElementById("moves");

let moves = 0;

const tile = 40;

const maze = [

[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,2,1],
[1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,0,1,1],
[1,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1],
[1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1],
[1,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
[1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1],
[1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1],
[1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,0,1,0,1],
[1,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]

];

let player = {

x:1,
y:9

};

function drawWall(x,y){

ctx.fillStyle="#3b3b3b";

ctx.fillRect(
x*tile,
y*tile,
tile,
tile
);

ctx.strokeStyle="#555";

ctx.strokeRect(
x*tile,
y*tile,
tile,
tile
);

}

function drawDoor(x,y){

ctx.fillStyle="#ff8fe5";

ctx.fillRect(
x*tile,
y*tile,
tile,
tile
);

ctx.font="28px Arial";

ctx.fillText(
"🚪",
x*tile+5,
y*tile+30
);

}

function drawPlayer(){

ctx.font="30px Arial";

ctx.fillText(
"🦇",
player.x*tile+4,
player.y*tile+30
);

}

function draw(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

for(let y=0;y<maze.length;y++){

for(let x=0;x<maze[y].length;x++){

if(maze[y][x]===1){

drawWall(x,y);

}

if(maze[y][x]===2){

drawDoor(x,y);

}

}

}

drawPlayer();

}

function move(dx,dy){

let nx = player.x + dx;
let ny = player.y + dy;

if(maze[ny][nx] !== 1){

player.x = nx;
player.y = ny;

moves++;

movesText.textContent = moves;

}

if(maze[ny][nx] === 2){

setTimeout(()=>{

window.location.href="amor.html";

},600);

}

draw();

}

document.addEventListener("keydown",(e)=>{

switch(e.key){

case "ArrowUp":
move(0,-1);
break;

case "ArrowDown":
move(0,1);
break;

case "ArrowLeft":
move(-1,0);
break;

case "ArrowRight":
move(1,0);
break;

}

});

draw();