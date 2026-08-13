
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
    [1,0,0,0],
    [1,0,0,0],
    [1,0,0,0],
    [1,0,0,0]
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

const tetromino_table = {t: 0, o: 1, i: 2, s: 3, z: 4, j: 5, l: 6};
const tetrominos = [tetromino_t, tetromino_o, tetromino_i, tetromino_s, tetromino_z, tetromino_j, tetromino_l];

// GAME LOGIC:

// FAKED UPDATE:

function update() {
    if (ableLowerPiece()) {
        lowerPiece();
    } else {
        landPiece();
        spawnPiece();
    }
    render();
};

function ableLowerPiece() {
    return !bottomCollisionDetected();
}

function bottomCollisionDetected() {};

function lowerPiece() {};

function landPiece() {};

function spawnPiece() {
    var choice = Math.floor(Math.random() * 7);
    drop(tetrominos[choice]);
};

function drop(piece) {}