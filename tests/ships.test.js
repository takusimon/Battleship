import { experiments } from "webpack";
import { Ship } from "../src/js/ships.js";

describe("Test Ships functionality", () => {
  let carrierShip;

  beforeEach(() => {
    carrierShip = new Ship(5);
  });

  test("test hit()", () => {
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();

    expect(carrierShip.getHits()).toBe(3);
  });

  test("Stop registering hits past the ships length", () => {
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();

    expect(carrierShip.getHits()).toBe(5);
  });

  test("Sink ship when hits matches length",() => {
    carrierShip.hit();
    carrierShip.hit();
    expect(carrierShip.isSunk()).toBe(false);
    carrierShip.hit();
    carrierShip.hit();
    carrierShip.hit();

    expect(carrierShip.isSunk()).toBe(true);
  })
});
