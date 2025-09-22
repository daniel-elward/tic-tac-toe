const gameboard = {

    grid: [null, null, null, null, null, null, null, null, null],
};

function createPlayer(playerName, symbol){

    return {
        
        name: playerName,
        symbol: symbol,
        score: 0,
    };
}; 

(function gameFlow() {

    let rounWon = false;
    let winner = null;
    let playerSelection = null;

    //create players
    let playerOne = createPlayer('Dan', 'X');
    let playerTwo = createPlayer('Nad', 'O');

    let currentPlayer = playerOne;

    function getPlayerSelection() {

        playerSelection = prompt(`${currentPlayer.name} its your turn.`)

        if (playerSelection < 1 || playerSelection > 9) {

            alert('ERROR, invalid selection.')
            getPlayerSelection();
        };

        if (isNaN(playerSelection)) {
            
            alert('ERROR, please enter a number.')
            getPlayerSelection();
        };

        //account for array indexing
        playerSelection = playerSelection - 1;

        //check if grid position is taken
        if (gameboard.grid[playerSelection] != null) {

            alert('ERROR, that position has already been taken')
            getPlayerSelection();
        };

        return playerSelection;
    };

    function checkWin() {

        const wincombos = [
            [0,1,2],
            [3,4,5],
            [6,7,8],

            [0,3,6],
            [1,4,7],
            [3,4,5],

            [0,4,8],
            [2,4,6],
        ];

        //not my own code
        //taken from google searches and modified to work here.
        for (let i = 0; i < wincombos.length; i++) {

            const win = wincombos[i];

            //stores each position into a, b & c so they can be compared.
            let a = gameboard.grid[win[0]];
            let b = gameboard.grid[win[1]];
            let c = gameboard.grid[win[2]];

            if (a === null || b === null || c === null) {continue};

            if (a === b && b === c) { rounWon = true;};

            //check who won
            if (a === playerOne.symbol && b === playerOne.symbol && c === playerOne.symbol) {

                winner = playerOne.name;
                playerOne.score ++

                //logs
                console.log(`round won = ${rounWon}`);
                console.log(`winning player = ${winner}`);      
                console.log(`${playerOne.name} wins!!`)
            } else if (a === playerTwo.symbol && b === playerTwo.symbol && c === playerTwo.symbol) {

                console.log(`${playerTwo.name} wins!!`)
                winner = playerTwo.name;
                playerTwo.score ++

            };
        };

        return rounWon, winner;

    };

    function switchPlayer() {

        currentPlayer === playerOne ? currentPlayer = playerTwo : currentPlayer = playerOne;
    };
    

    //loop that runs the game
    for (let i = 0; i < 9; i++) {

        getPlayerSelection();

        //update and con log array with player selection
        gameboard.grid[playerSelection] = currentPlayer.symbol;
        console.log(gameboard.grid);

        switchPlayer();

        checkWin();
        console.log(rounWon)

        if (rounWon === true) {break};
    };

    return currentPlayer;
})();