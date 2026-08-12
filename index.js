let score = JSON.parse(localStorage.getItem('Score')) || {
    wins:0,
    losses:0,
    ties:0,
};
updateScoreElement();

let isAutoPlay = false;
let intervalID;

function autoPlay(){
    if (!isAutoPlay){
        intervalID = setInterval(()=>{
        const playerMove = pickComputerMove();
        playGame(playerMove);
    },1000)
        isAutoPlay = true;
    } else{
        clearInterval(intervalID)
        isAutoPlay = false
    }

}

document.querySelector(".js-rock-button").addEventListener('click',()=>{
    playGame('Rock')
})

document.querySelector(".js-paper-button").addEventListener('click',()=>{
    playGame('Paper')
})

document.querySelector(".js-scissors-button").addEventListener('click',()=>{
    playGame('Scissors')
})

document.body.addEventListener('keydown',(event)=>{
    if (event.key === 'r') {
        playGame('Rock');
    } else if (event.key === 'p'){
        playGame('Paper');
    } else if (event.key === 's'){
        playGame('Scissors');
    }
});

function playGame(playerMove){
    const computerMove = pickComputerMove();

    let result = '';

    if (playerMove==="Rock"){
        if (computerMove==='Rock'){
            result = 'Tie!'
            }
        else if (computerMove==='Scissors'){
            result = 'You Win!'
            }
        else if(computerMove==='Paper'){
            result = 'You lose!'
            }
        }

    if (playerMove==="Paper"){
        if (computerMove==='Rock'){
            result = 'You win!'
            }
        else if (computerMove==='Scissors'){
            result = 'You lose!'
            }
        else if(computerMove==='Paper'){
            result = 'Tie!'
            }
        }

    if (playerMove==="Scissors"){
        if (computerMove==='Rock'){
            result = 'You lose!'
            }
        else if (computerMove==='Scissors'){
            result = 'Tie!'
            }
        else if(computerMove==='Paper'){
            result = 'You win!'
            }
        }

    if (result === 'You win!'){
        score.wins += 1;
        }
    else if (result === 'You lose!'){
        score.losses += 1;
        }
    else {
        score.ties += 1;
        }

    localStorage.setItem('Score',JSON.stringify(score));
    updateScoreElement();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-moves').innerHTML = `You
    <img src="images/${playerMove}-emoji.png" class="move-icon">
    <img src="images/${computerMove}-emoji.png" class="move-icon">
    Computer`
    }

function updateScoreElement() {
    document.querySelector('.js-score').innerHTML=`Wins : ${score.wins} , Losses : ${score.losses} , Ties : ${score.ties}`
    }

function pickComputerMove(){
    const randomNumber = Math.floor(Math.random()*3)

    let computerMove = '';

    if (randomNumber==0){
        computerMove='Rock'
        }
    else if (randomNumber==1){
        computerMove='Scissors'
        }
    else{
        computerMove='Paper'
        }
    return computerMove;
    }
