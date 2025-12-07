const scores =JSON.parse(localStorage.getItem('scores')) ||
{ Wins: 0,
    Losses: 0,
    Ties: 0
};

function resetScore() {
    scores.Wins = 0;
    scores.Losses= 0;
    scores.Ties=0;
    updateScore();
};
document.querySelector('.js_reset').addEventListener("click", () => {resetScore()});

let autoPlay;
let intervalId = false;
document.querySelector('.js_auto').addEventListener('click', () => { 
    if (!intervalId) {
       autoPlay = setInterval(() => {
        const moves = computerMoves();
        playerMoves(moves);
        document.querySelector('.js_auto').innerHTML = 'Stop Play'
         }, 2000);  
        intervalId = true;
    }else {
        clearInterval(autoPlay);
        intervalId = false;       
        document.querySelector('.js_auto').innerHTML = 'Auto Play'
        console.log('true')
    }
});

function playerMoves(moves) {
    const computerChoose = computerMoves();
    const results = document.querySelector('.result');

    if (moves === computerChoose) {
        results.innerHTML ='Tie.';
        if (scores.Ties >= 50) scores.Ties = 0;
            scores.Ties += 1;
    
    }else if ( 
        (moves === 'rock' && computerChoose === 'scissors' ) || (moves === 'scissors' && computerChoose === 'paper')  || (moves === 'paper' && computerChoose === 'rock')
    ) {
        results.innerHTML = 'You win.';
        if (scores.Wins >= 50) scores.Wins = 0;
        scores.Wins += 1;

    }else {
        results.innerHTML = 'You lose.';
        if (scores.Losses >= 50) scores.Losses = 0;
        scores.Losses += 1;
    };

    document.querySelector('.js_display').innerHTML = `You
    <img src="image/${moves}-emoji.png">
    <img src="image/${computerChoose}-emoji.png" >
    Computer`
    updateScore();
};

document.querySelector('.js_rock').addEventListener('click', () => {playerMoves('rock')});
document.querySelector('.js_rock').addEventListener('keydown', (Event) => {
    if (Event.key === 'r') {playerMoves('rock')}
});
document.querySelector('.js_paper').addEventListener('click', () => {playerMoves('paper')});
document.querySelector('.js_paper').addEventListener('keydown', (Event) => {
    if (Event.key === 'p') {playerMoves('paper')}
});
document.querySelector('.js_scissors').addEventListener('click', () => {playerMoves('scissors')});
document.querySelector('.js_scissors').addEventListener('keydown', (Event) => {
    if (Event.key === 's') {playerMoves('scissors')}
});


function updateScore(){
    document.querySelector('.js_scores').innerHTML = `Wins: ${scores.Wins}, Losses: ${scores.Losses}, Ties: ${scores.Ties}`
    localStorage.setItem('scores', JSON.stringify(scores));
}updateScore();

function computerMoves() {
    const randomMoves = Math.random();
    const divideByTwo = 1 / 3;
    const divideByThree = 2 / 3;
    
    let computerChoose ;

    if (randomMoves < divideByTwo) {
       computerChoose = 'paper'
       //console.log('paper');

    }else if (randomMoves < divideByThree) {
        computerChoose = 'rock';
        //console.log('scissor');

    }else if (randomMoves < 1) {
        computerChoose = 'scissors';
        //console.log('rock')
    }
    return computerChoose;
}
