import { cell, getShipCoordinates, areCellsAvailable, makeGrid,makeShips } from "../src/js/utilities.js";

describe("test cell", () => {
  const testCell = cell();
  test("Return an object", () => {
    expect(typeof testCell).toBe("object");
  });

  test("Ensure correct keys", () => {
    expect(Object.keys(testCell)).toEqual(
      expect.arrayContaining(["ship", "attacked"]),
    );
  });
});

describe("test grid", () => {
  describe("Grid happy path", () => {
    const grid = makeGrid();

    test("Grid has the right amount of rows", () => {
      expect(grid.length).toBe(10);
    });
    test("Rows have the right amount of columns", () => {
      expect(grid[0].length).toBe(10);
    });
    test("Ensure each row item is a cell", () => {
      expect(typeof grid[0][0]).toBe("object");
    });
  });

});

describe('Test ships',()=>{
  const ships = makeShips();

  test('First ship must be of length 5',()=>{
    expect(ships[0].getLength()).toBe(5);
  })

  test('Fleet should consist of 15 ships',()=>{
    expect(ships.length).toBe(15);
  })
  test('Last Ship must be of length 2',()=>{
    expect(ships.at(-1).getLength()).toBe(2);
  })
})

describe("Test Get Coordinates",()=>{
  test('Happy Path',()=>{
    const coordinates = getShipCoordinates([2,3],"horizontal",3);

    expect(coordinates).toEqual(expect.arrayContaining([[2, 3], [3, 3], [4, 3]]));
  });
  test('Throw error with invalid coordinates',()=>{
    expect(() => getShipCoordinates([-2,-3],"horizontal",3)).toThrow(/Invalid Input/);
  })
  test('Throw error with invalid arrangement',()=>{
    expect(() => getShipCoordinates([2,3],"up",3)).toThrow(/Invalid Input/);
  })
  test('Throw error with invalid length',()=>{
    expect(() => getShipCoordinates([2,3],"horizontal",10)).toThrow(/Invalid Input/);
  })
  test('Throw error if all input invalid',()=>{
    expect(() => getShipCoordinates([-2,-3],"down",200)).toThrow(/Invalid Input/);
  })
})

describe('Test isShipAvailable',()=>{
  const grid = makeGrid();
  const ships = makeShips();
  const shipCoordinates = getShipCoordinates([2,3],"horizontal",ships[0].getLength());
  test('Grid Unocuppied',()=> {
    expect(areCellsAvailable(shipCoordinates,grid)).toBe(true);
  })
  
})