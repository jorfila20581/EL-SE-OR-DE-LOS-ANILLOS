let canvas;
let ctx;
let FPS = 50;
let sauron;
let estado = 0;
let ampleC = 50;
let altC = 50;

let escenari = [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,4,4,4,4,4,4,4,4,4,4,1,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1],
[1,4,1,1,1,1,1,1,1,1,4,1,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,4,1],
[1,4,1,4,4,4,4,4,4,1,4,1,4,1,4,4,4,4,4,4,1,4,4,4,4,4,4,4,4,1,4,1],
[1,4,1,4,1,1,1,1,4,1,4,1,4,1,4,1,1,1,1,4,1,4,1,4,1,1,1,1,4,1,4,1],
[1,4,1,4,4,4,4,1,4,1,4,1,4,1,4,1,2,1,1,4,1,4,1,4,4,4,4,1,4,1,4,1],
[1,4,1,1,1,1,4,1,4,1,4,4,4,1,4,1,1,1,1,4,1,4,1,1,1,1,4,1,4,1,4,1],
[1,4,4,4,4,1,4,1,4,1,4,1,4,1,4,4,4,4,1,4,1,4,4,4,4,1,4,1,3,1,6,1],
[1,1,1,1,4,1,4,1,4,1,4,1,4,1,1,1,1,1,1,4,1,4,1,1,4,1,4,1,1,1,1,1],
[1,4,4,1,4,1,4,1,4,1,4,1,4,4,4,4,4,4,4,4,1,4,1,4,4,1,4,4,4,4,4,1],
[1,4,1,1,4,1,4,1,4,1,4,1,1,1,1,4,1,1,1,1,1,4,1,4,1,1,1,1,1,1,4,1],
[1,4,4,4,4,1,4,1,4,1,4,4,4,4,4,4,4,4,4,4,4,4,1,4,4,4,4,4,4,1,4,1],
[1,4,1,4,1,1,4,1,4,1,4,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,4,1,4,1],
[1,4,1,4,1,4,4,1,4,4,4,1,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1],
[1,4,1,4,4,4,4,4,4,4,1,1,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

let escenariOriginal = [];
for (let y = 0; y < escenari.length; y++) {
    escenariOriginal[y] = [];
    for (let x = 0; x < escenari[y].length; x++) {
        escenariOriginal[y][x] = escenari[y][x];
    }
}

let LLAVE = 3;
let PUERTA = 2;

let tilemap;
let sprites;

let foca;
let enemigo1;
let enemigo2;
let enemigo3;


function inicializar() {
    canvas = document.getElementById("pantalla");
    ctx = canvas.getContext("2d");

    tilemap = new Image();
    tilemap.src = "./img/pixlart.png";
    sauron = new Image();
    sauron.src = "./img/sauron.png";
    sprites = new Image();
    sprites.src = "./img/pixlart.png";

    foca = new Prota(50, 50);
    enemigo1 = new Enemigo(900, 200, 1);
    enemigo2 = new Enemigo(1000, 400, 2);
    enemigo3 = new Enemigo(900, 600, 3);
    setInterval(principal, 1000 / FPS);
}

function reiniciarJuego() {
    for (let y = 0; y < escenari.length; y++) {
        for (let x = 0; x < escenari[y].length; x++) {
            escenari[y][x] = escenariOriginal[y][x];
        }
    }

    foca.x = 50;
    foca.y = 50;
    foca.llave = false;

    enemigo1.x = 1400;
    enemigo1.y = 200;

    enemigo2.x = 1400;
    enemigo2.y = 400;

    enemigo3.x = 1400;
    enemigo3.y = 600;
}

function dibuixaEscenari() {
    let tilesPerFila = 4;

    for (let y = 0; y < escenari.length; y++) {
        for (let x = 0; x < escenari[y].length; x++) {

            let tile = escenari[y][x];

            let columna = (tile - 1) % tilesPerFila;
            let fila = Math.floor((tile - 1) / tilesPerFila);

            ctx.drawImage(
                tilemap,
                columna * 32,
                fila * 32,
                32,
                32,
                x * ampleC,
                y * altC,
                ampleC,
                altC
            );

            if (tile == 6) {
                ctx.drawImage(
                    sauron,
                    x * ampleC,
                    y * altC,
                    ampleC,
                    altC
                );
            }
        }
    }
}

let Prota = function (x, y) {
    this.x = x;
    this.y = y;
    this.llave = false;
    this.poderMuros = false;

    this.dibuixa = function () {
        ctx.drawImage(sprites, 3 * 32, 1 * 32, 32, 32, this.x, this.y, 50, 50);
    }

    this.margenes = function (x, y) {

        let casilla = escenari[y / 50][x / 50];

        if (this.poderMuros) {
            return false;
        }

        return casilla == 1;
    }

    this.logica = function () {

        if (escenari[this.y / 50][this.x / 50] == LLAVE) {
            this.llave = true;
            alert("Has recuperado el anillo de poder perdido!");
            escenari[this.y / 50][this.x / 50] = 4;
        }

        if (escenari[this.y / 50][this.x / 50] == 6) {
            this.poderMuros = true;
            alert("¡Ahora tienes el ojo de Sauron, puedes atravesar los muros!");
            escenari[this.y / 50][this.x / 50] = 4;
        }

        if (escenari[this.y / 50][this.x / 50] == PUERTA) {
            if (this.llave) {
                alert("Has logrado escapar de Sauron y sus súbditos");
                reiniciarJuego();
            } else {
                alert("Debes recuperar el anillo para volver a la comarca");
            }
        }
    }

    this.mov = function (dx, dy) {
        if (!this.margenes(this.x + dx, this.y + dy)) {
            this.x += dx;
            this.y += dy;
            this.logica();
        }
    }

    this.adalt = function () {
        this.mov(0, -50);
    }

    this.baix = function () {
        this.mov(0, 50);
    }

    this.esquerra = function () {
        this.mov(-50, 0);
    }

    this.dreta = function () {
        this.mov(50, 0);
    }
}

let Enemigo = function (x, y, sprite) {
    this.x = x;
    this.y = y;
    this.sprite = sprite;
    this.retras = 0;

    this.margenes = function (x, y) {

    let casilla = escenari[y / 50][x / 50];

    if (this.poderMuros) {
        return false;
    }

    return casilla == 1;
}

    this.dibuixa = function () {
        ctx.drawImage(
            sprites,
            (this.sprite - 1) * 32,
            1 * 32,
            32,
            32,
            this.x,
            this.y,
            50,
            50
        );
    }

    this.moviment = function () {

    if (foca.x == this.x && foca.y == this.y) {
        alert("El anillo ha regresado a manos de Sauron...");
        reiniciarJuego();
    }

    this.retras++;

    if (this.retras >= 40) {
        this.retras = 0;

        let dx = foca.x - this.x;
        let dy = foca.y - this.y;

        let nx = this.x;
        let ny = this.y;

        let aleatorio = Math.floor(Math.random() * 3); // 0,1,2


        if (aleatorio !== 0) {

            if (Math.abs(dx) > Math.abs(dy)) {
                nx += dx > 0 ? 50 : -50;
            } else {
                ny += dy > 0 ? 50 : -50;
            }

        } else {

            let movs = [
                [50, 0],
                [-50, 0],
                [0, 50],
                [0, -50]
            ];

            let m = movs[Math.floor(Math.random() * movs.length)];
            nx += m[0];
            ny += m[1];
        }

        if (!this.margenes(nx, ny)) {
            this.x = nx;
            this.y = ny;
        }
    }
}

    this.retras++;

    if (this.retras >= 30) {
        this.retras = 0;

        let movimientos = [];

        let dx = foca.x - this.x;
        let dy = foca.y - this.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 0) movimientos.push([50, 0]);
            else movimientos.push([-50, 0]);

            if (dy > 0) movimientos.push([0, 50]);
            else movimientos.push([0, -50]);
        } else {
            if (dy > 0) movimientos.push([0, 50]);
            else movimientos.push([0, -50]);

            if (dx > 0) movimientos.push([50, 0]);
            else movimientos.push([-50, 0]);
        }

        movimientos.push([50,0],[-50,0],[0,50],[0,-50]);

        for (let i = 0; i < movimientos.length; i++) {

            let nx = this.x + movimientos[i][0];
            let ny = this.y + movimientos[i][1];

            if (!this.margenes(nx, ny)) {
                this.x = nx;
                this.y = ny;
                break;
            }
        }
    }
}



function principal() {

    ctx.clearRect(0, 0, 1600, 800);

    if (estado == 0) {
        dibujaMenu();
        return;
    }

    dibuixaEscenari();

    foca.dibuixa();

    enemigo1.moviment();
    enemigo1.dibuixa();

    enemigo2.moviment();
    enemigo2.dibuixa();

    enemigo3.moviment();
    enemigo3.dibuixa();
}

document.addEventListener("keydown", function (tecla) {

    if (estado == 0 && tecla.key == "Enter") {
        estado = 1;
        document.getElementById("menu").style.display = "none";
    }

    if (estado == 1) {
        if (tecla.key == "ArrowUp") foca.adalt();
        if (tecla.key == "ArrowDown") foca.baix();
        if (tecla.key == "ArrowRight") foca.dreta();
        if (tecla.key == "ArrowLeft") foca.esquerra();
    }

});