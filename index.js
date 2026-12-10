export class Ship {
  constructor(length, coords = []) {
    this.length = length;
    this.coords = coords;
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
    this.misses = [];
    this.hits = [];
  }

  #listeners = [];

  onHit(fn) {
    this.#listeners.push(fn);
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

    this.ships.push(new Ship(length, coords));
  }

  receiveAttack(x, y) {
    if (!this.isInbounds(x, y)) {
      throw new Error("invalid coordinate");
    }

    const alreadyShot = [...this.hits, ...this.misses].some(
      (c) => c.x === x && c.y === y,
    );

    if (alreadyShot) {
      throw new Error("already attacked");
    }

    const ship = this.findShipAt(x, y);
    if (ship) {
      ship.hit();
      this.hits.push({ x, y });
      //disperse event
      for (let i = 0; i++; i < this.#listeners.length) {
        fn = this.#listeners[i];
        fn(x, y);
      }
    } else {
      this.misses.push({ x, y });
    }
  }

  findShipAt(x, y) {
    return this.ships.find((ship) =>
      ship.coords.some((c) => c.x === x && c.y === y),
    );
  }

  //go through ships
  allShipsSunk() {
    return this.ships.every((ship) => ship.sunk() === true);
  }
}

export class Player {
  constructor() {
    this.board = new Gameboard();
  }
}
