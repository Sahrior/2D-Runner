score = 0;
cross = true;
document.onkeydown = function(e){

    console.log("Key code is : ", e.keyCode);

    if(e.keyCode == 38){

        dino = document.querySelector('.dino');
        dino.classList.add('animatedino');

        setTimeout( ()=> {
            dino.classList.remove('animatedino')
        },700 );

    }


    if(e.keyCode == 39){

        dino = document.querySelector('.dino');
        dinox = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left')) 
        dino.style.left = dinox + 112 + "px";

    }


    if(e.keyCode == 37){

        dino = document.querySelector('.dino');
        dinox = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left')) 
        dino.style.left = (dinox - 112) + "px";

    }



}        

restartBtn = document.getElementById("restartBtn");

flag = 0;

setInterval(() => {

    dino = document.querySelector('.dino');
    gameover = document.querySelector('.gameover')
    obstacle = document.querySelector('.obstacle');

    dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left')) 
    dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'))

    ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'))
    oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'))


    offsetx = Math.abs(dx-ox);
    offsety = Math.abs(dy-oy);

    if(offsetx<93 && offsety<52){
        gameover.style.visibility = 'visible';
        flag = 1;
        obstacle.classList.remove('obstacleani')
        restartBtn.style.visibility = "visible";
    }else if(  offsetx<145 && cross){
        score = score  + 1;
        updatescore(score);
        cross = false; 

        setTimeout(()=>{
            cross = true;
        },1000)

        setTimeout(() => {
            
        anidur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'))
        newdur = anidur - 0.1;
        obstacle.style.animationDuration = newdur + 's';

        }, 500);
    }
    

}, 10);


restartBtn.addEventListener("click", () => {
    location.reload();
});


function updatescore(score){
    scorecount.innerHTML = "Your score: " + score
}