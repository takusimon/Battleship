import { Ship } from "./ship.js";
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
  #missedAttacks = [];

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
    const index = this.#unplacedShips.findIndex(s => s === ship);

    this.#unplacedShips.splice(index,1);
    this.#placedShips.push(ship);
  }
}
