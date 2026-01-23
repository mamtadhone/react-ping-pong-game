import react, { useState, useEffect } from "react";
import "./gameboard.css";

const boardHeight = 400;
const paddleHeight = 80;

const Gameboard = () => {
  const [leftPaddle, setLeftPaddle] = useState(160);
  const [rightPaddle, setRightPaddle] = useState(160);

  const handleKeyDown = (event) => {
    event.preventDefault();
    // console.log(leftPaddle);

    if (leftPaddle > 0 && (event.key === "w" || event.key === "W")) {
      setLeftPaddle((prev) => prev - 20);
    }

    if (
      leftPaddle < boardHeight - paddleHeight &&
      (event.key === "s" || event.key === "S")
    ) {
      setLeftPaddle((prev) => prev + 20);
    }

    if (rightPaddle > 0 && event.key === "ArrowUp") {
      setRightPaddle((prev) => prev - 20);
    }
    if (rightPaddle < boardHeight - paddleHeight && event.key === "ArrowDown") {
      setRightPaddle((prev) => prev + 20);
    }
    console.log("User pressed: ", event.key);
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [leftPaddle, rightPaddle]);

  return (
    <div className="board">
      <div className="paddle left" style={{ top: leftPaddle }}></div>
      <div className="ball"></div>
      <div className="paddle right" style={{ top: rightPaddle }}></div>
    </div>
  );
};

export default Gameboard;
