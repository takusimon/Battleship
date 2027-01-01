import {
  areCellsAvailable,
  getShipCoordinates,
  makeGrid,
  makeShips,
} from "./utilities.js";

class GameBoard {
  #grid = makeGrid();
  #unplacedShips = makeShips();
  #placedShips = [];
  #missedAttacks = new Set();

  placeShip(coordinates, arrangement, ship) {
    const shipCoordinates = getShipCoordinates(
      coordinates,
      arrangement,
      ship.getLength(),
    );

    if (
      shipCoordinates === false ||
      !areCellsAvailable(shipCoordinates, this.#grid)
    ) {
      throw new Error("Unavailable");
    }

    for (const [x, y] of shipCoordinates) {
      this.#grid[x][y].ship = ship;
    }
    const index = this.#unplacedShips.findIndex((s) => s === ship);

    this.#unplacedShips.splice(index, 1);
    this.#placedShips.push(ship);
  }

  receiveAttack([x, y]) {
    if (!(x >= 0 && x < 10) || !(y >= 0 && y < 10)) {
      throw new Error("Invalid Cooridinates");
    }

    const cell = this.#grid[x][y];

    if (cell.attacked) {
      return;
    }

    cell.attacked = true;

    if (cell.ship !== null) {
      cell.ship.hit();
    } else {
      this.#missedAttacks.add(`${x},${y}`);
    }
  }

  allShipsSunk(){
    for (const ship of this.#placedShips){
      if (ship.isSunk() === false){
        return false;
      }
    }
    return true;
  }
}

export {GameBoard};
