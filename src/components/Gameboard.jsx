import react, { useState, useEffect } from "react";
import "./gameboard.css";

const Gameboard = () => {
  const [leftPaddle, setLeftPaddle] = useState(150);
  const [rightPaddle, setRightPaddle] = useState(150);

  useEffect(() => {
    const handleKeyDown = (event) => {
      event.preventDefault();
      if (event.key === "w" || event.key === "W") {
        setLeftPaddle((prev) => prev - 20);
      }
      if (event.key === "s" || event.key === "S") {
        setLeftPaddle((prev) => prev + 20);
      }
      if (event.key === "ArrowUp") {
        setRightPaddle((prev) => prev - 20);
      }
      if (event.key === "ArrowDown") {
        setRightPaddle((prev) => prev + 20);
      }
      console.log("User pressed: ", event.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="board">
      <div className="paddle left" style={{ top: leftPaddle }}></div>
      <div className="ball"></div>
      <div className="paddle right" style={{ top: rightPaddle }}></div>
    </div>
  );
};

export default Gameboard;
