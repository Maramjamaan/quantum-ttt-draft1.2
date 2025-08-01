import React, { useEffect, useState } from "react";
import Graph from "./Graph";
import { marker, Marker2Html, Html2Marker } from "./marker";
import useGameLog from "./useGameLog";

const GameBoard = () => {
  const [graph, setGraph] = useState(new Graph());
  const [turn, setTurn] = useState("");
  const [round, setRound] = useState(0);
  const [choice, setChoice] = useState([]);
  const [ticTacToe, setTicTacToe] = useState(Array(9).fill({ sign: "", round: 0 }));
  const [notCollapsed, setNotCollapsed] = useState(Array(9).fill(true));
  const [correlated, setCorrelated] = useState(Array(9).fill(false));
  const [cells, setCells] = useState(Array(9).fill([]));

  const log = useGameLog();

  useEffect(() => {
    const g = new Graph();
    g.init();
    setGraph(g);
    log.clear();
    log.add("Select player...");
  }, []);

  const handleStart = (player) => {
    setTurn(player);
    setRound(1);
    log.clear();
    log.add(`Game starts with ${player}`);
  };

  const handleCellClick = (blockIdx, cellIdx) => {
    // this is where quantum logic from game.js should go
    log.add(`Clicked block ${blockIdx + 1}, cell ${cellIdx + 1}`);
  };

  const renderBlock = (blockIdx) => {
    return (
      <div key={blockIdx} className="block">
        <table>
          <tbody>
            {[0, 1, 2].map((row) => (
              <tr key={row}>
                {[0, 1, 2].map((col) => {
                  const cellId = row * 3 + col;
                  return (
                    <td key={cellId}>
                      <button
                        className="cell"
                        onClick={() => handleCellClick(blockIdx, cellId)}
                      >
                        {/* Display logic will go here */}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="game-board-container">
      <h1>Quantum Tic Tac Toe</h1>
      <div className="controls">
        <button onClick={() => handleStart("O")}>O Go First</button>
        <button onClick={() => handleStart("X")}>X Go First</button>
        <p>Round: {round}</p>
      </div>

      <div className="grid-container">
        {[...Array(9)].map((_, idx) => renderBlock(idx))}
      </div>

      <div className="log-area">{log.render()}</div>
    </div>
  );
};

export default GameBoard;
