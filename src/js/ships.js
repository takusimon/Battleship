class Ship {
  #length;
  constructor(length) {
    this.#length = length;
  }
  #hits = 0;
  #sunk = false;

  hit() {
    if (this.#hits < this.#length) {
      this.#hits += 1;
    }
    if (this.#hits === this.#length){
      this.#sunk = true;
    }
  }

  getHits() {
    return this.#hits;
  }

  isSunk() {
    return this.#sunk;
  }
}


export { Ship };
