class Controls {
  constructor(right, left, jump, duck, hit, kick, block) {
    this.right = right;
    this.left = left;
    this.jump = jump;
    this.duck = duck;
    this.hit = hit;
    this.kick = kick;
    this.block = block;
    this.jumpdelay = 1000;
    this.lastjumptime = Date.now();
    this.jumpstate = false;
    this.jumping = false;
    this.velx = 0;
    this.vely = 0;
  }

  move() {
    if (keyIsDown(this.right)) {
      this.velx = 1;
    } else if (keyIsDown(this.left)) {
      this.velx = -1;
    } else {
      this.velx = 0;
    }
    if (keyIsDown(this.jump) && !this.jumping) {
      this.jumping = true;
      this.lastjumptime = Date.now();
    }
    if (this.jumping) {
      if (Date.now() - this.lastjumptime < this.jumpdelay) {
        this.vely = 1;
      } else if (Date.now() - this.lastjumptime < this.jumpdelay * 2) {
        this.vely = -1;
      } else {
        this.vely = 0;
        this.jumping = false;
      }
    }
  }
}
