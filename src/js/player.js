import { GameBoard } from "./board.js";

class Player{
  constructor(name){
    this.name = name;
    this.Board = new GameBoard();
  }
}

export {Player};