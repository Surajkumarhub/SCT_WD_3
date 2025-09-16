import React, { useState } from "react";
import "./TicTacToe.css";
import circle_icon from "../Assests/circle.png";
import cross_icon from "../Assests/cross.png";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill("")); // 9 empty boxes
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState(null);

  const toggle = (index) => {
    if (lock || board[index] !== "") return;

    const newBoard = [...board];
    newBoard[index] = count % 2 === 0 ? "x" : "o";

    setBoard(newBoard);
    setCount(count + 1);
    checkWin(newBoard);
  };

  const checkWin = (newBoard) => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[b] === newBoard[c]
      ) {
        setLock(true);
        setWinner(newBoard[a]);
        return;
      }
    }
  };

  const reset = () => {
    setBoard(Array(9).fill(""));
    setCount(0);
    setLock(false);
    setWinner(null);
  };

  return (
    <div className="container">
      <h1 className="title">
        {winner
          ? `Congratulations: ${winner === "x" ? "❌ Won The Game" : "⭕ Won The Game"}`
          :<>Tic Tac Toe In <span>React</span></>}
      </h1>

      <div className="board">
        {board.map((cell, index) => (
          <div key={index} className="boxes" onClick={() => toggle(index)}>
            {cell === "x" && <img src={cross_icon} alt="X" />}
            {cell === "o" && <img src={circle_icon} alt="O" />}
          </div>
        ))}
      </div>

      <button className="reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
