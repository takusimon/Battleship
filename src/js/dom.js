const gameButtons = (function gameButtons() {
  const buttonSection = document.createElement("section");

  const directionBtn = document.createElement("button");
  directionBtn.classList.add("game-btn");
  directionBtn.id = "direction";

  const randomizeBtn = document.createElement("button");
  randomizeBtn.classList.add("game-btn");
  randomizeBtn.id = "randomize";

  const startBtn = document.createElement("button");
  startBtn.classList.add("game-btn");
  startBtn.id = "start";

  buttonSection.append(directionBtn, randomizeBtn, startBtn);

  return { buttonSection, directionBtn, randomizeBtn, startBtn };
})();

const announcementBar = (function announcementBar() {
  const bar = document.createElement("div");
  bar.id = "announcement-bar";

  return { bar };
})();

function domGrid(grid, label) {
  const gridLabelContainer = document.createElement("div");
  gridLabelContainer.classList.add("grid-label-container");

  const gridLabel = document.createElement("p");
  gridLabel.classList.add("grid-label");
  gridLabel.textContent = `${label} Waters`;

  const gridContainer = document.createElement("div");
  gridContainer.classList.add("grid-container");
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length ; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.coordinate = `${i},${j}`;
      gridContainer.append(cell);
    }
  }

  gridLabelContainer.append(gridLabel,gridContainer)

  return gridLabelContainer;
}

export { gameButtons, announcementBar,domGrid };
