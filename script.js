// game control code
const gameboard = (() => {

    const grid = ['', '', '', '', '', '', '', '', ''];

    const updateGame = (playerSelection, symbol) => {

        grid[playerSelection] = symbol;
    };

    return {updateGame, grid};
})();

//player code
const player = (() => {

    const activePlayer = null;

    function createPlayer(name, symbol) {

        return {
            name: name,
            symbol: symbol
        };
    };

    //player objects
    const one = createPlayer('Dan', 'X');
    const two = createPlayer('Nad', 'O');

    //get players move
    function selection(){

        move = prompt('what is your move');
        move = move - 1; //to account for array indexing

        if (move < 0 || move > 8) {

            alert('select a number between 1 and 9');
            selection();
        };

        if (gameboard.grid[move] != '') {

            alert('select a position that is not taken');
            selection();
        };

        return move;
    };
    
    return {one, two, selection, activePlayer};
})();

//game flow code
const game = (() => {

    let playerOne = player.one;
    let playerTwo = player.two;
    let activePlayer = playerOne;
    
    //player switching
    function switchPlayer() {

        activePlayer === playerOne ? activePlayer = playerTwo : activePlayer = playerOne;
    };   

    const checkWin = () => {

        let roundEnd = false;
        let draw = false;
        let winner = null;

        const winningCombos = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            
            [0,3,6],
            [1,4,7],
            [3,4,5],

            [0,4,8],
            [2,4,6],
        ];

        //code src, 'bro code' on youtube.
        for (let i = 0; i < winningCombos.length; i++) {

            let a = gameboard.grid[winningCombos[i][0]];
            let b = gameboard.grid[winningCombos[i][1]];
            let c = gameboard.grid[winningCombos[i][2]];

            // **** SEE BELOW I dont know why this works but it does. with these if's my diaganol wins trigger ;/
            if (a === '' || b === '' || c === '') {continue};
            
            if (a === b && b === c) { rounWon = true;};

            //check who won
            if (a === playerOne.symbol && b === playerOne.symbol && c === playerOne.symbol) {

                winner = playerOne.name;
                roundEnd = true;

                //logs
                console.log(`round won = ${roundEnd}`);
                console.log(`winning player = ${winner}`);    

            } else if (a === playerTwo.symbol && b === playerTwo.symbol && c === playerTwo.symbol) {

                winner = playerTwo.name;
                roundEnd = true;

                //logs
                console.log(`round won = ${roundEnd}`);
                console.log(`winning player = ${winner}`);     

            } else if (!gameboard.grid.includes('') && winner === null) {

                draw = true;
                break;
            };

            // **** SEE ABOVE I dont know why this works but it does. with these if's my diaganol wins trigger ;/
            if (a != '' || b != '' || c != '') {continue}; 

            return {roundEnd, draw, winner};
        };

        return {roundEnd, draw, winner};
    };

    //loop that runs the game
    function playGame() {

        for (let i = 0; i < gameboard.grid.length; i++) {

            if (checkWin().roundEnd === true) {

                break;
                
            } else if (checkWin().roundEnd === false){

                let playerSelection = player.selection();
                
                //update game grid
                gameboard.updateGame(playerSelection, activePlayer.symbol);

                switchPlayer(activePlayer, playerOne, playerTwo);

                console.log(gameboard.grid);

                checkWin(); 

                console.log(`draw state = ${checkWin().draw}`)
            };
        
        }; 
    };

    //starts game
    //playGame();

})();