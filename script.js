let numberToGuess = Math.round(Math.random() * 100);
let tries = 0;

function guessTheNumber() {
    tries = tries + 1;
    displayTries.innerHTML = 'Versuche: ' + tries;
    
    if(numberToGuess == myNumber.value) {
        tipp.innerHTML = 'Du hast gewonnen 🥳🎉';
        refreshButton.hidden = false;
    }

    if(numberToGuess > myNumber.value) {
        tipp.innerHTML = 'Die gesuchte Zahl ist größer.';
    }

    if(numberToGuess < myNumber.value) {
        tipp.innerHTML = 'Die gesuchte Zahl ist kleiner.';
    }
    myNumber.value = '';
}
