import "../css/style.css";

import { gameButtons,announcementBar,domGrid } from "./dom.js";
import { Player } from "./player.js";

const player1 = new Player();
const computer = new Player();

const docBody = document.querySelector('body');
const gridSection = document.createElement('section');
gridSection.id = 'grid-section';

gridSection.append(domGrid(player1.board.getGrid(),'Your'),domGrid(computer.board.getGrid(),'Enemy'));

docBody.append(gridSection);


