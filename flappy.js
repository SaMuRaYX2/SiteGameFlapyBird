// //Зображення пташки
// let bird = new Image();
// bird.src = "img/bird.png";
// //Звук польту
// let audio_fly = new Audio();
// audio_fly.src = "audio/fly.mp3";
// //Звук монеток
// let audio_score = new Audio();
// audio_score.src = "audio/score.mp3";
// //Зображення заднього фону
// let back = new Image();
// back.src = "img/back.png";
// //Зображення труби знизу
// let pipeBottom = new Image();
// pipeBottom.src = "img/pipeBottom.png";
// //Зображення труби зверху
// let pipeUp = new Image();
// pipeUp.src = "img/pipeUp.png";
// //Зображення дороги
// let road = new Image();
// road.src = "img/road.png";
// //CANVAS
// let canvas = document.getElementById("canvas");
// let context = canvas.getContext("2d");
// canvas.width = 256;
// canvas.height = 512;


// let velY = 0;
// let gravity = 0.2;
// let PosX = 10;
// let PosY = 150;

// function draw(){
//     context.drawImage(back, 0, 0);
//     context.drawImage(bird, PosX, PosY);
   
//     if (PosY >= canvas.height){
//         location.reload();
//     }
//     velY += gravity;
//     PosY += velY;
// }

// canvas.addEventListener("mousedown", moveUp);

// function moveUp(){
//     velY = -4;
//     audio_fly.play();

// }


// setInterval(draw, 20);






'use strict'

let canvas = document.getElementById("canvas");
let context = canvas.getContext("2d");

canvas.width = 256;
canvas.height = 512;

let bird = new Image();
bird.src = "img/bird.png";
let back = new Image();
back.src = "img/back.png";
let pipeBottom = new Image();
pipeBottom.src = "img/pipeBottom.png";
let pipeUp = new Image();
pipeUp.src = "img/pipeUp.png";
let road = new Image();
road.src = "img/road.png";

let audio_fly = new Audio();
audio_fly.src = "audio/fly.mp3";
let audio_score  = new Audio();
audio_score.src = "audio/score.mp3";

let velY = 0;
let gravity = 0.2;
let PosX = 10;
let PosY = 150;

let pipe = [];
let gap = 110;
pipe[0] = {
    x : canvas.width,
    y : 0
}

let pause = false;

let score_text = document.getElementById("score");
let best_score_text = document.getElementById("best_score");

let score = 0;
let best_score = 0;
function draw(){
    if (!pause){
        context.drawImage(back,0,0);
        drawTriangle(70, 280);
        drawTriangle(70, 320);
        drawTriangle(70, 360);
        drawStem(110, 360);
        context.drawImage(bird,PosX, PosY);
        
        if (PosY + bird.height >= canvas.height - road.height){
            reload();
        }

        velY += gravity;
        PosY += velY;
        for (let i = 0; i < pipe.length; i++){
            if (pipe[i].x < -pipeUp.width){
                pipe.shift();
            }
            else {
                context.drawImage(pipeUp,pipe[i].x, pipe[i].y);
                context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap);
                pipe[i].x -= 2;
                if (pipe[i].x == 80){
                    pipe.push({
                        x : canvas.width,
                        y : Math.floor(Math.random() * pipeUp.height) - pipeUp.height
                    });
                }
            }
            
            
            if (PosX + bird.width >= pipe[i].x &&
                PosX <= pipe[i].x + pipeUp.width && 
                (PosY < pipe[i].y + pipeUp.height || PosY + bird.height >= pipe[i].y + pipeUp.height + gap)){
                reload();
            }

            if (pipe[i].x == 0){
                score++;
                audio_score.play();
            }
        }
        context.drawImage(road, 0,  canvas.height - road.height);
        score_text.innerHTML = "SCORE : " + score;
        best_score_text.innerHTML = "BEST SCORE : " + best_score;
    }
    else{
        context.drawImage(back,0,0);
        drawTriangle(70, 280);
        drawTriangle(70, 320);
        drawTriangle(70, 360);
        drawStem(110, 360);
        context.drawImage(bird,PosX, PosY);
        for (let i = 0; i < pipe.length; i++){
            context.drawImage(pipeUp,pipe[i].x, pipe[i].y);
            context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap);
        }
        context.drawImage(road, 0,  canvas.height - road.height);
        context.fillStyle = 'rgba(0,0,0,0.3)';
        context.fillRect(0,0,canvas.width, canvas.height);
    }
}
function game_pause(){
    pause = !pause;
}

function reload(){
    if (score > best_score){
        best_score = score;
    }
    PosX = 10;
    PosY = 150;
    velY = 0;
    pipe = [];
    score = 0;
    pipe[0] = {
        x : canvas.width,
        y : 0
    }
}

function drawStem(x, y){
    context.beginPath();
    context.fillStyle = 'brown';
    context.fillRect(x, y, 20, 50);
    context.closePath();
}

function drawTriangle(x, y){
    context.fillStyle = 'green';
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x += 50, y -= 50);
    context.lineTo(x += 50, y += 50);
    context.fill();
    context.closePath();

}

function moveUp(){
    if (PosY <= 0){
        velY = 4;
    }
    else{
        velY = -4;
    }
    audio_fly.play();
    
}

canvas.addEventListener("mousedown", moveUp);

setInterval(draw, 20);

document.addEventListener("keydown", function(event){
    if (event.code == "ArrowUp"){
        moveUp();
    }
});

function game_pause(){
    pause = !pause;
}
