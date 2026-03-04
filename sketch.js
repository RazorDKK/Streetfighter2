let SCREEN = 1;

let Screen1_Asia;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0, 0, 116);
}
function preload() {
  Screen1_Asia = createImg("IMG/Asia.png");
}

function draw() {
  if (SCREEN == 1) {
    screen_worldmap();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function screen_worldmap() {
  //background(0, 0, 0);
  background(10, 2, 113);
  Screen1_Asia.size(width / 2, height / 1.7);
  Screen1_Asia.position(width / 2 - Screen1_Asia.width / 2, 0);

  Screen1_Asia.show();

  characterSelect();
}

function characterSelect() {
  fill(0, 255, 0);
  rect(0, height - height / 1.8, width / 4, height / 1.8);
  rect((width / 4) * 3, height - height / 1.8, width / 4, height / 1.8);

  rect();
}
