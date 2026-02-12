let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0,
};

updateScoreElement();

document.querySelector('.js-rock-btn')
.addEventListener('click',() => {
    PlayGame('rock');
});

document.querySelector('.js-paper-btn')
.addEventListener('click',() => {
    PlayGame('paper');
});

document.querySelector('.js-scissors-btn')
.addEventListener('click',() => {
    PlayGame('scissors');
});

document.body.addEventListener('keydown',(event) => {
  if(event.key=== 'r') {
        PlayGame('rock');

  } else if (event.key === 'p'){
        PlayGame('paper');
  } else if (event.key === 's'){
        PlayGame('scissors');
  }
  
})


function PlayGame(playermove) {
    const ComputerMove = pickComputerMove();
    let result = '';

    if (playermove === 'scissors') {
        if (ComputerMove === 'rock') {
            result = 'You lose';
        } else if (ComputerMove === 'paper') {
            result = 'You win';
        } else if (ComputerMove === 'scissors') {
            result = 'Tie';
        }
    } else if (playermove === 'paper') {
        if (ComputerMove === 'rock') {
            result = 'You win';
        } else if (ComputerMove === 'paper') {
            result = 'Tie';
        } else if (ComputerMove === 'scissors') {
            result = 'You lose';
        }
    } else if (playermove === 'rock') {
        if (ComputerMove === 'rock') {
            result = 'Tie';
        } else if (ComputerMove === 'paper') {
            result = 'You lose';
        } else if (ComputerMove === 'scissors') {
            result = 'You win';

        }
    }

    if (result === 'You win') {
        score.wins += 1;
    } else if (result === 'You lose') {
        score.losses += 1;
    } else if (result === 'Tie') {
        score.ties += 1;
    }
    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement();


    document.querySelector('.js-result').innerHTML = result;


    document.querySelector('.js-move').innerHTML = `You
                 <img src="images/${playermove}-emoji.png" class="emoji">
                 <img src="images/${ComputerMove}-emoji.png" class="emoji">computer`;

}

function updateScoreElement() {
    document.querySelector('.js-score').innerHTML =
     `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}
function pickComputerMove() {
    const randomNumber = Math.random();
    let ComputerMove = '';
    if (randomNumber >= 0 && randomNumber < 1 / 3) {
        ComputerMove = 'rock';
    } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        ComputerMove = 'paper';
    } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
        ComputerMove = 'scissors';
    }
    return ComputerMove;
}

let isAutoplaying=false;
let intervalId;

function autoplay() {
    if (!isAutoplaying){
     intervalId=setInterval( () => {
        const playermove = pickComputerMove();
        PlayGame(playermove);
    }, 1000);
    isAutoplaying=true;
    }else{
        clearInterval(intervalId);
        isAutoplaying=false;
    }
}