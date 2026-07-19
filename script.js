let board =document.querySelector(".board")
let FoodX;
let FoodY;

let SnakeX=3;
let SnakeY=5;
let snakeBody=[]
let velocityX=0
let velocityY=0
let gameOver=false;
let setIntervalID
let gameOverSound=new Audio("C:\Users\ACER\Downloads\negative-101682.mp3")
let turnSound=new Audio("C:\Users\ACER\Downloads\negative-101682.mp3")
let eatSound=new Audio("C:\Users\ACER\Downloads\negative-101682.mp3")

function randomFoodPosition() {
    FoodX=Math.floor(Math.random()*14)+1
    FoodY=Math.floor(Math.random()*14)+1
}
function moveSnake(e){
    if(e.key==="ArrowUp" && velocityY!=1){
        velocityX=0
        velocityY=-1
    }
    else if(e.key==="ArrowDown" && velocityY!=-1){
        velocityX=0
        velocityY=1
    }
     else if(e.key==="ArrowLeft" && velocityY!=1){
        velocityX=-1
        velocityY=0
    }
     else if(e.key==="ArrowRight" && velocityY!=-1){
        velocityX=1
        velocityY=0
    }
    main()
}
function showGameOver(){
  clearInterval(setIntervalID)
  document.removeEventListener("keydown",moveSnake)
}
function main(){
     if(gameOver){
        return showGameOver()
    }

   if(SnakeX===FoodX && SnakeY===FoodY){
    randomFoodPosition()
    snakeBody.push([FoodX,FoodY])
    
   }
   for (let i = snakeBody.length-1; i > 0; i--) {
    snakeBody[i]=snakeBody[i-1]
   }
let setHtml = `<div class="food" style="grid-area:${FoodY} /${FoodX};"></div>`
snakeBody[0]=[SnakeX,SnakeY]
    SnakeX+=velocityX;
    SnakeY+=velocityY;
    snakeBody[0]=[SnakeX,SnakeY]
    for (let i = 0; i < snakeBody.length; i++) {

       setHtml+= `<div class="snake-head"id="div${i}" style="grid-area: ${snakeBody[i][1]} /${snakeBody[i][0]};"></div>`
       if(i!=0 && snakeBody[0][1]===snakeBody[i][1] && snakeBody[0][0]===snakeBody[i][0]){
        gameOver=true
       }
    }
if (SnakeX<=0 || SnakeX>14 || SnakeY<=0 || SnakeY>14){
    gameOver=true
}

board.innerHTML=setHtml  
        
}


  randomFoodPosition()
main()
setIntervalID=setInterval(main,150)
document.addEventListener("keydown",moveSnake)