import { useState } from "react";
import "./App.css";

const snakes = {
  98: 78,
  95: 75,
  93: 68,
  87: 24,
  64: 60,
  54: 34,
  17: 7,
};

const ladders = {
  1: 38,
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  80: 100,
};

export default function App() {
  const [positions, setPositions] = useState({ P1: 0, P2: 0 });
  const [turn, setTurn] = useState("P1");
  const [winner, setWinner] = useState(null);
  const [dice, setDice] = useState(null);

  const rollDice = () => {
    if (winner) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    let currentPos = positions[turn];
    let nextPos = currentPos === 0 ? roll : currentPos + roll;
    if (nextPos > 100) return setTurn(turn === "P1" ? "P2" : "P1");

    if (snakes[nextPos]) nextPos = snakes[nextPos];
    if (ladders[nextPos]) nextPos = ladders[nextPos];

    const updated = { ...positions, [turn]: nextPos };
    setPositions(updated);

    if (nextPos === 100) {
      setWinner(turn);
    } else {
      setTurn(turn === "P1" ? "P2" : "P1");
    }
  };

  const resetGame = () => {
    setPositions({ P1: 0, P2: 0 });
    setTurn("P1");
    setWinner(null);
    setDice(null);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Snake & Ladders</h1>

        <div className="top">
          <span>Turn: <strong className={turn==="P1"?"p1":"p2"}>{turn}</strong></span>
          <span className="legend">
            <span className="p1">● P1</span>
            <span className="p2">● P2</span>
          </span>
        </div>

        {winner && (
          <div className="winner">
            🎉 {winner} wins! 🎉
          </div>
        )}
        
        <div className="board">
          {Array.from({ length: 10 }).map((_, rowIndex) => {
            const start = rowIndex * 10 + 1;
            let row = Array.from({ length: 10 }, (_, i) => start + i);
 
            if (rowIndex % 2 === 1) {
              row.reverse();
            }

            return row.map((num) => {
              const isSnake = snakes[num];
              const isLadder = ladders[num];

              return (
                <div
                  key={num}
                  className={`cell ${isSnake ? "snake" : ""} ${isLadder ? "ladder" : ""}`}
                >
                  <span className="num">{num}</span>
 
                  {isSnake && (
                    <span className="indicator snake-indicator" title="Snake">
                      🐍 ↓{num}→{snakes[num]}
                    </span>
                  )}

                  {isLadder && (
                    <span className="indicator ladder-indicator" title="Ladder">
                      🪜 ↑{num}→{ladders[num]}
                    </span>
                  )}

                  {positions.P1 === num && (
                    <span className="token bg-player-1">P1</span>
                  )}
                  {positions.P2 === num && (
                    <span className="token bg-player-2">P2</span>
                  )}
                </div>
              );
            });
          }).reverse()}
        </div>
        <div className="start-area">
          {positions.P1 === 0 && <span className="token bg-player-1">P1</span>}
          {positions.P2 === 0 && <span className="token bg-player-2">P2</span>}
        </div>
        <div className="controls">
          <button className="primary" onClick={rollDice}>
            Roll Dice {dice && `(${dice})`}
          </button>
          <button onClick={resetGame}>Reset</button>
        </div>

        <p className="desc">
          Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
        </p>
      </div>
    </div>
  );
}
