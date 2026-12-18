'use strict';

// Refactoring is to refactor the code basically removing repeated code with the help of same code blocks or the ones which are using again and again then we can create functions.
let secret = Math.trunc(Math.random() * 100) + 1;

// document.querySelector('.number').textContent = secret;

let score = 20;
const scores = [];

const displayMessage = function(message){
    document.querySelector('.message').textContent = message;
}


document.querySelector('.check').addEventListener('click', function () {
const guess = Number (document.querySelector('.guess').value);
// console.log(guess);
if(score >= 1){
if(!guess){
    displayMessage("Enter a Number...")
}
else if(secret === guess){
    displayMessage("Correct Number...");
    document.querySelector('body').style.backgroundColor ='#60b347';
    scores.push(score);
    document.querySelector('.number').textContent = secret;
}
else if(secret !== guess){
    displayMessage(secret > guess ? "Too Low...": "Too High...");
    score --;
    document.querySelector('.score').textContent = score;
}
else{
    displayMessage("Start Guessing...")
}
// else if (secret < guess){
// document.querySelector('.message').textContent = "Too High...";
// score--;
// document.querySelector('.score').textContent = score;
// }
// else if (secret > guess){
// document.querySelector('.message').textContent = "Too Low...";
// score --;
// document.querySelector('.score').textContent = score;
// }

}
else {
   displayMessage("Game Over..."); 

}
})

document.querySelector('.again').addEventListener('click', function(){
score = 20;
document.querySelector('.score').textContent = 20;
displayMessage("Start guessing...");
document.querySelector('.guess').value = "";
document.querySelector('body').style.backgroundColor ='#222';
document.querySelector('.number').textContent = '?'
secret = Math.trunc(Math.random() * 100) + 1

let highScore = 0;
for(let i=0; i<scores.length; i++){
    if(scores[i]> highScore){
        highScore = scores[i];
    }
}
document.querySelector('.highscore').textContent = highScore;
})

