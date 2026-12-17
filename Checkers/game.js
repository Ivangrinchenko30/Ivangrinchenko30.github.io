
let board = [];
let turn = "white";
let selected = null;

function setup() {
    for (let r = 0; r < 8; r++) {
        board[r] = [];

        for (let c = 0; c < 8; c++) {
            board[r][c] = null;

            if ((r + c) % 2 === 1) {
                if (r < 3) board[r][c] = "black";
                if (r > 4) board[r][c] = "white";
            }
        }
    }

    drawBoard();
}

function drawBoard() {
    let area = document.getElementById("board");
    area.innerHTML = "";

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            let square = document.createElement("button");

            square.className = "square " + ((r + c) % 2 ? "dark" : "light");

            if (board[r][c]) {
                let piece = document.createElement("div");
                piece.className = "piece " + board[r][c];
                square.appendChild(piece);
            }

            square.onclick = function() {
                move(r, c);
            };

            area.appendChild(square);
        }
    }
}

function move(r, c) {
    if (selected === null) {
        if (board[r][c] === turn) {
            selected = [r, c];
        }
    } else {
        let oldR = selected[0];
        let oldC = selected[1];
        let piece = board[oldR][oldC];
        let row = r - oldR;
        let col = c - oldC;

        if (board[r][c] === null && Math.abs(row) === Math.abs(col)) {
            if (Math.abs(row) === 1 || Math.abs(row) === 2) {
                if ((turn === "white" && row < 0) ||
                    (turn === "black" && row > 0)) {

                    if (Math.abs(row) === 1 ||
                        (board[oldR + row / 2][oldC + col / 2] &&
                        board[oldR + row / 2][oldC + col / 2] !== piece)) {

                        if (Math.abs(row) === 2) {
                            board[oldR + row / 2][oldC + col / 2] = null;
                        }

                        board[r][c] = piece;
                        board[oldR][oldC] = null;
                        turn = turn === "white" ? "black" : "white";
                    }
                }
            }
        }

        selected = null;
    }

    drawBoard();
}

document.getElementById("resetButton").onclick = function() {
    board = [];
    turn = "white";
    selected = null;
    setup();
};

setup();
