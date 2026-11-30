function createPlayer(name, marker) {
    return {name, marker, score: 0};
};

function createGameBoard() {
    let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
    
    function resetBoard() {
        board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
    };
    return {board, resetBoard};
};

function createGameLogic(board) {
    return {
        checkGame() {
            if (board.board[0] === board.board[1] && board.board[0] === board.board[2]) {
                return true;
            } else if (board.board[3] === board.board[4] && board.board[3] === board.board[5]) {
                return true;
            } else if (board.board[6] === board.board[7] && board.board[6] === board.board[8]) {
                return true;
            } else if (board.board[0] === board.board[3] && board.board[0] === board.board[6]) {
                return true;
            } else if (board.board[1] === board.board[4] && board.board[1] === board.board[7]) {
                return true;
            } else if (board.board[2] === board.board[5] && board.board[2] === board.board[8]) {
                return true;
            } else if (board.board[0] === board.board[4] && board.board[0] === board.board[8]) {
                return true;
            } else if (board.board[2] === board.board[4] && board.board[2] === board.board[6]) {
                return true;
            }
        }
    }
};


function playGame(player1, player2, logic, board) {
    while (true) {
        let choicePlayerOne = prompt(`${player1.name}` + "'s turn");
        let playerOneIndex = board.board.indexOf(choicePlayerOne);
        board.board[playerOneIndex] = player1.marker;
        if (logic.checkGame() === true) {
            console.log(`${player1.name}` + " wins!");
            player1.score++;
            break;
        };
        
        let choicePlayerTwo = prompt(`${player2.name}` + "'s turn");
        let playerTwoIndex = board.board.indexOf(choicePlayerTwo);
        board.board[playerTwoIndex] = player2.marker;
        if (logic.checkGame() === true) {
            console.log(`${player2.name}` + " wins!");
            player2.score++;
            break;
        };
    };
    board.resetBoard();
};

const board = createGameBoard();
const logic = createGameLogic(board);
const defaultOne = createPlayer("Player 1", "X");
const defaultTwo = createPlayer("Player 2", "O");
playGame(defaultOne, defaultTwo, logic, board);
