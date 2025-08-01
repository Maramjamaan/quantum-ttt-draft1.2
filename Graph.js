import { marker } from './marker';

class Graph {
  #V;
  #disabled;
  #adjL;

  constructor() {}

  init() {
    this.#V = 9;
    this.#disabled = new Array(this.#V).fill(false);
    this.#adjL = Array.from({ length: this.#V }, () => []);
  }

  addEdge(v1, v2, m, r) {
    this.#adjL[v1].push(marker(m, r, v2));
    this.#adjL[v2].push(marker(m, r, v1));
  }

  getADJ(v) {
    return [...this.#adjL[v]];
  }

  removeVertex(mark) {
    let idx = mark.id;
    let childID;

    for (let j = 0; j < this.#adjL[idx].length; j++) {
      if (
        this.#adjL[idx][j].sign === mark.sign &&
        this.#adjL[idx][j].round === mark.round
      ) {
        childID = this.#adjL[idx][j].id;
        this.#adjL[idx].splice(j, 1);
        break;
      }
    }

    for (let j = 0; j < this.#adjL[childID].length; j++) {
      if (
        this.#adjL[childID][j].sign === mark.sign &&
        this.#adjL[childID][j].round === mark.round
      ) {
        this.#adjL[childID].splice(j, 1);
        break;
      }
    }

    this.#disabled[idx] = true;
    return childID;
  }

  isEdge(v1, v2) {
    return false; // not used in original code logic
  }

  isLegal(v) {
    return !this.#disabled[v];
  }

  #isCyclicUtil(v, visited, parent) {
    visited[v] = true;
    for (let c of this.#adjL[v]) {
      let i = c.id;
      if (!visited[i]) {
        if (this.#isCyclicUtil(i, visited, v)) return true;
      } else if (i !== parent) {
        return true;
      }
    }
    return false;
  }

  isCyclic() {
    let visited = new Array(9).fill(false);
    for (let i = 0; i < 9; i++) {
      if (this.#disabled[i]) visited[i] = true;
    }
    for (let i = 0; i < 9; i++) {
      if (!visited[i]) {
        if (this.#isCyclicUtil(i, visited, -1)) return true;
      }
    }
    return false;
  }

  #DFSUtil(v, visited) {
    visited[v] = true;
    for (let c of this.#adjL[v]) {
      if (!visited[c.id]) {
        this.#DFSUtil(c.id, visited);
      }
    }
  }

  DFS(v) {
    let visited = new Array(9).fill(false);
    for (let i = 0; i < 9; i++) {
      if (this.#disabled[i]) visited[i] = true;
    }
    this.#DFSUtil(v, visited);
    for (let i = 0; i < 9; i++) {
      if (this.#disabled[i]) visited[i] = false;
    }
    return visited;
  }
}

export default Graph;
