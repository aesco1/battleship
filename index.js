export class Ship {
  constructor(length) {
    this.length = length;
    this.hitCount = 0;
    this.sunk = false;
  }

  hit() {
    this.hitCount++;
  }

  isSunk() {
    if (this.hitCount === this.length) {
      this.sunk = true;
      return true;
    }
    return false;
  }
}

export class Gameboard {
  constructor() {
    this.BOARDSIZE = 10;
    this.ships = [];
  }

  isInbounds(x, y) {
    return x >= 0 && x < this.BOARDSIZE && y >= 0 && y < this.BOARDSIZE;
  }

  placeNewShip(length, x, y, horizontal) {
    const endX = horizontal ? x + length - 1 : x;
    const endY = horizontal ? y : y + length - 1;

    if (!this.isInbounds(x, y) || !this.isInbounds(endX, endY)) {
      throw new Error("invalid coordinate");
    }
    const coords = [];
    for (let i = 0; i < length; i++) {
      coords.push({
        x: horizontal ? x + i : x,
        y: horizontal ? y : y + i,
      });
    }

    this.ships.push({ coords });
  }
}
