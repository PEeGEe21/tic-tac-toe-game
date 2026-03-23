import { useState } from "react";
import Board from "./components/Board";

export default function Game() {
  const [playHistory, setPlayHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const isNext = currentMove % 2 === 0;
  const currentSquares = playHistory[currentMove];

  // reset game
  function resetGame() {
    setPlayHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }


  function handlePlay(nextSquares) {
    const nextHistory = [...playHistory.slice(0, currentMove + 1), nextSquares];
    setPlayHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  // go to move
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = playHistory.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board isNext={isNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info-box">
        <div className="game-info">
          <ol>{moves}</ol>
        </div>

        <button className="reset-button" onClick={resetGame} type="button">
          Reset game
        </button>
      </div>
    </div>
  );
}
