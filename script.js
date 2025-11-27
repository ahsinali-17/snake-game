const board = document.querySelector(".board");
boardWidth = board.clientWidth;
boardHeight = board.clientHeight;

const blockSize = 50;
const rows = Math.floor(boardHeight / blockSize);
const cols = Math.floor(boardWidth / blockSize);
let score = document.getElementById("score").innerHTML=0;
let highscore = document.getElementById("high-score")
highscore.innerHTML = localStorage.getItem("highScore") || 0;
let interval = null;
let food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
let time = document.getElementById("time");
let startTime = new Date().getMinutes()*60 + new Date().getSeconds();

const blocks = [];
const snake = [
  { x: 1, y: 3 },
  { x: 1, y: 4 },
  { x: 1, y: 5 },
];
let direction = "down";

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${r}-${c}`] = block;
  }
}

const gameOver = (head) => {
     if (
    head.x < 0 ||
    head.x >= rows ||
    head.y < 0 ||
    head.y >= cols ||
    snake.some((segment) => segment.x === head.x && segment.y === head.y)
  ) {
    localStorage.setItem("highScore",score);
    clearInterval(interval);  
    alert("Game Over");
    location.reload();
  }
}

const updateScore = (head) =>{
 if(head.x === food.x && head.y === food.y){
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.push({x: snake[snake.length -1].x, y: snake[snake.length -1].y+1});
    document.getElementById("score").innerHTML=++score;
  }
}

const stopWatch = () => {
  let curtime = new Date().getMinutes()*60 + new Date().getSeconds();
  curtime = curtime - startTime;
  let minutes = Math.floor(curtime / 60);
  let seconds = curtime % 60;
  time.innerHTML = `${minutes!=0 ? minutes : "00"}:${seconds<10 ? `0${seconds}`:seconds}`
}

function render(){
  blocks[`${food.x}-${food.y}`].classList.add("food");

  let head = null;
  if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  }

   gameOver(head);

  updateScore(head)

  snake.forEach((block) => { 
    blocks[`${block["x"]}-${block["y"]}`].classList.remove("fill");
    blocks[`${block["x"]}-${block["y"]}`].classList.remove("head");
    
  });
  
  snake.unshift(head);
  snake.pop();  

  snake.forEach((block, idx) => {
    blocks[`${block["x"]}-${block["y"]}`].classList.add("fill");
    if (idx === 0) {
      blocks[`${block["x"]}-${block["y"]}`].classList.add("head");
    }
  });
};

interval = setInterval(() => {
  stopWatch()
  render();
}, 500);

addEventListener("keydown", (event) => {
  if(direction === "up" && event.key === "ArrowDown") return;
  if(direction === "down" && event.key === "ArrowUp") return;
  if(direction === "left" && event.key === "ArrowRight") return;
  if(direction === "right" && event.key === "ArrowLeft") return; 
  direction = event.key.split("Arrow")[1].toLowerCase();
});
