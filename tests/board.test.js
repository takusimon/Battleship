import { GameBoard } from "../src/js/board.js";

describe("Test GameBoard", () => {
  const board = new GameBoard();
  const ship = board.getUnplacedShips()[0];

  board.placeShip([0, 0], "horizontal", ship);

  test("places a ship horizontally", () => {
    for (let x = 0; x < ship.getLength(); x++) {
      expect(board.getShipAt([x, 0])).toBe(ship);
    }

    expect(board.getUnplacedShips()).not.toContain(ship);
  });

  test("attacking an occupied cell hits the ship", () => {
    const hitSpy = jest.spyOn(ship, "hit");

    board.receiveAttack([0, 0]);

    expect(hitSpy).toHaveBeenCalledTimes(1);
  });

  test("records a missed attack", () => {
    const board = new GameBoard();

    board.receiveAttack([0, 0]);

    expect(board.getMissedAttacks().has("0,0")).toBe(true);
  });
});
