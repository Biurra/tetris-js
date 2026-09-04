
// BOARD:
const board = Array.from(
    { length: 20 },
    () => Array(10).fill(0)
);

// TETROMINOS:
const tetromino_t = [
    [1,1,1],
    [0,1,0],
    [0,0,0]
];

const tetromino_o = [
    [1,1],
    [1,1]
];

const tetromino_i = [
    [0,0,0,0],
    [1,1,1,1],
    [0,0,0,0],
    [0,0,0,0]
];

const tetromino_s = [
    [0,1,1],
    [1,1,0],
    [0,0,0]
];

const tetromino_z = [
    [1,1,0],
    [0,1,1],
    [0,0,0]
];

const tetromino_j = [
    [0,1,0],
    [0,1,0],
    [1,1,0]
];

const tetromino_l = [
    [0,1,0],
    [0,1,0],
    [0,1,1]
];

const tetrominos = [tetromino_t, tetromino_o, tetromino_i, tetromino_s, tetromino_z, tetromino_j, tetromino_l];

let currentTetro;
let currentTetroX;
let currentTetroY;

// GAME LOGIC:

// FAKED UPDATE:

function update() {
    if (ableLowerTetro()) {
        lowerTetro();
    } else {
        landTetro();
        spawnTetro();
    }
    render();
};

function ableLowerTetro() {
    return !bottomColDetected();
}

function bottomColDetected() {};

function lowerTetro() {};

function landTetro() {};

function spawnTetro() {
    var choice = Math.floor(Math.random() * 7);
    currentTetro = tetrominos[choice];
    currentTetroX = 3;
    currentTetroY = 0;
};

function landTetro(tetro) {
    for (let y = 0; y < tetro.length; y++) {
        for (let x = 0; x < tetro.length; x++) {
            if (tetro[y][x] !== 0) {
                board[currentTetroY + y][currentTetroX + x] = tetro[y][x];
            }
        }
    }    
};

function render() {
    for (let y = 0; y < board.length; y++) {
        for (let x = 0; x < board.length; x++) {
            drawCell(x, y, board[y][x]);
        }
    }

    for (let y = 0; y < currentTetro.length; y++) {
        for (let x = 0; x < currentTetro.length; x++) {
            if (currentTetro[y][x] !== 0) {
                drawCell(currentTetroX + x, currentTetroY + y, currentTetro[y][x]);
            }
        }
    }
}
    
function rotate_clkWise(tetro) {
    currentTetro = reverse(transpose(tetro));
    return currentTetro
};

function rotate_aClkWise(tetro) {
    currentTetro = transpose(reverse(tetro));
    return currentTetro
};

const transpose = matrix => matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));

const reverse = matrix => matrix.map(row => row.reverse());

console.log(currentTetro);
console.log("Transpose:", transpose(tetromino_t));
console.log("Reverse:", reverse(tetromino_t));
console.log("Rotate right:", rotate_clkWise(tetromino_t));
console.log("Rotate left", rotate_aClkWise(tetromino_t));
console.log(currentTetro);

