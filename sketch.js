function setup() {
  createCanvas(400, 400);
  player1controls = new Controls(68, 65, 87, 68, 70, 71, 72);
  player2controls = new Controls(
    RIGHT_ARROW,
    LEFT_ARROW,
    UP_ARROW,
    DOWN_ARROW,
    75,
    76,
    74,
  );
  player1 = new fakespiller();
  player2 = new fakespiller();
}

function draw() {
  background(220);
  player1controls.move();
  player2controls.move();
  player1.velx = player1controls.velx;
  player2.velx = player2controls.velx;
  player1.vely = player1controls.vely;
  player2.vely = player2controls.vely;
  console.log(player1.velx, player1.vely);
  console.log(player2.velx, player2.vely);
}

class fakespiller {
  constructor() {
    this.velx = 0;
    this.vely = 0;
  }
}
