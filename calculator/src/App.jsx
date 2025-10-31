import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    // Avoid duplicate operators
    if (/[\+\-\*\/]$/.test(input) && /[\+\-\*\/]/.test(value)) {
      return;
    }
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleBackspace = () => {
    setInput(input.slice(0, -1));
  };

  const handleCalculate = () => {
    try {
      // Safe evaluation
      // eslint-disable-next-line no-new-func
      const calcResult = Function(`"use strict"; return (${input})`)();
      if (isNaN(calcResult) || !isFinite(calcResult)) {
        setResult("Error");
      } else {
        setResult(calcResult.toString());
      }
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="app-container">
      <h1 className="heading">React Calculator App</h1>

      <div className="calculator">
        <div className="display">
          <div className="input">{input || "0"}</div>
          <div className="output">{result ? `= ${result}` : ""}</div>
        </div>

        <div className="buttons">
          <button className="clear" onClick={handleClear}>C</button>
          <button className="back" onClick={handleBackspace}>⌫</button>
          <button onClick={() => handleClick("/")}>÷</button>
          <button onClick={() => handleClick("*")}>×</button>

          {[7, 8, 9].map((num) => (
            <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
          ))}
          <button onClick={() => handleClick("-")}>−</button>

          {[4, 5, 6].map((num) => (
            <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
          ))}
          <button onClick={() => handleClick("+")}>+</button>

          {[1, 2, 3].map((num) => (
            <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
          ))}
          <button className="equal" onClick={handleCalculate}>=</button>

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
