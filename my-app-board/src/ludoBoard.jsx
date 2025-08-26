import { useState } from "react";

export default function LudoBoard() {
  let [moves, setMoves] = useState({ blue: 0, red: 0, yellow: 0, green: 0 });
  let [arr, setArr] = useState(["no moves"]);

  let updateBlue = () => {
    console.log(`moves.blue = ${moves.blue}`);
    setMoves((prevMoves) => {
      return { ...prevMoves, blue: prevMoves.blue + 1 };
    });

//     setArr((prevArr) => {
//       return [...prevArr, "blue moves"];
//     });
};

  return (
    <div>
      <p>game begin!</p>
      <div className="board">
        <p>Blue Moves = {moves.blue}</p>
        <button onClick={updateBlue}>+1</button>

        <p>Red Moves = {moves.red}</p>
        <button
          onClick={() =>
            setMoves((prev) => ({ ...prev, red: prev.red + 1 }))
          }
        >
          +1
        </button>

        <p>Yellow Moves = {moves.yellow}</p>
        <button
          onClick={() =>
            setMoves((prev) => ({ ...prev, yellow: prev.yellow + 1 }))
          }
        >
          +1
        </button>

        <p>Green Moves = {moves.green}</p>
        <button
          onClick={() =>
            setMoves((prev) => ({ ...prev, green: prev.green + 1 }))
          }
        >
          +1
        </button>
      </div>

      <div>
        <h3>Moves History:</h3>
        <ul>
          {arr.map((move, index) => (
            <li key={index}>{move}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
