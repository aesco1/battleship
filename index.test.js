import { Gameboard, Ship } from "./index.js";

test("correctly returns sunk", () => {
  const ship = new Ship(3);
  ship.hit();
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});

test("gameboundary test horizontal", () => {
  const board = new Gameboard();
  expect(() => board.placeNewShip(3, 10, 0, true)).toThrow(
    "invalid coordinate",
  );
});

test("gameboundary test vertical", () => {
  const board = new Gameboard();
  expect(() => board.placeNewShip(3, 9, 0, false)).not.toThrow();
});

test("shipped placed and stored", () => {
  const board = new Gameboard();
  board.placeNewShip(3, 0, 0, true);
  expect(board.ships[0].coords[0]).toEqual({ x: 0, y: 0 });
  expect(board.ships[0].coords[2]).toEqual({ x: 2, y: 0 });
});
