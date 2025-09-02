document.addEventListener('DOMContentLoaded', () => {
    // Get all the necessary elements from the HTML
    const playerCar = document.getElementById('player-car');
    const opponentCar = document.getElementById('opponent-car');
    const finishLine = document.getElementById('finish-line');
    const message = document.getElementById('message');
    const resetButton = document.getElementById('reset-button');

    let playerPosition = 10;
    let opponentPosition = 10;
    let gameInProgress = false;
    let opponentInterval;

    // Listen for key presses on the whole document
    document.addEventListener('keydown', startGame);

    function startGame(e) {
        // Start the game only if the spacebar is pressed and the game isn't already running
        if (e.code === 'Space' && !gameInProgress) {
            gameInProgress = true;
            message.textContent = 'Go!';
            
            // Start the opponent's movement
            opponentInterval = setInterval(moveOpponent, 200);

            // Change the event listener to handle player movement during the race
            document.removeEventListener('keydown', startGame);
            document.addEventListener('keydown', movePlayer);
        }
    }

    function movePlayer(e) {
        if (e.code === 'Space' && gameInProgress) {
            // Move the player's car by a random amount
            playerPosition += Math.random() * 15 + 5;
            playerCar.style.left = playerPosition + 'px';
            checkWinner();
        }
    }

    function moveOpponent() {
        if (gameInProgress) {
            // Move the opponent's car by a random amount
            opponentPosition += Math.random() * 15 + 5;
            opponentCar.style.left = opponentPosition + 'px';
            checkWinner();
        }
    }

    function checkWinner() {
        const finishPosition = finishLine.offsetLeft;

        if (playerPosition >= finishPosition) {
            endGame('You Win! 🎉');
        } else if (opponentPosition >= finishPosition) {
            endGame('You Lose! 🤖');
        }
    }

    function endGame(result) {
        gameInProgress = false;
        clearInterval(opponentInterval); // Stop the opponent's car
        message.textContent = result;
        resetButton.style.display = 'block'; // Show the "Play Again" button
        document.removeEventListener('keydown', movePlayer); // Stop listening for player moves
    }

    resetButton.addEventListener('click', () => {
        // Reset all variables and car positions
        playerPosition = 10;
        opponentPosition = 10;
        playerCar.style.left = playerPosition + 'px';
        opponentCar.style.left = opponentPosition + 'px';
        
        message.textContent = 'Press SPACE to Race!';
        resetButton.style.display = 'none';
        
        // Set the game back up to listen for the starting key press
        document.addEventListener('keydown', startGame);
    });
});