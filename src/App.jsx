
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const handleNumber = (number) => {
    if (newNumber) {
      setDisplay(number);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? "Error" : a / b;
      default:
        return b;
    }
  };

  const handleOperator = (op) => {
    if (operator && !newNumber) {
      const result = calculate(
        previous,
        Number(display),
        operator
      );

      if (result === "Error") {
        setDisplay("Error");
        setPrevious(null);
        setOperator(null);
        setNewNumber(true);
        return;
      }

      setDisplay(String(Number(result.toFixed(10))));
      setPrevious(result);
    } else {
      setPrevious(Number(display));
    }

    setOperator(op);
    setNewNumber(true);
  };

  const handleEqual = () => {
    if (operator === null || previous === null) return;

    const result = calculate(
      previous,
      Number(display),
      operator
    );

    setDisplay(
      result === "Error"
        ? "Error"
        : String(Number(result.toFixed(10)))
    );

    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  const handleDelete = () => {
    if (newNumber || display === "Error") {
      setDisplay("0");
      setNewNumber(false);
    } else {
      setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
    }
  };

  const buttons = [
    ["C", "DEL", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="]
  ];

  const handleClick = (value) => {
    if (value === "C") handleClear();
    else if (value === "DEL") handleDelete();
    else if (value === "=") handleEqual();
    else if (["+", "-", "*", "/"].includes(value)) {
      handleOperator(value);
    } else if (value === "%") {
      setDisplay(String(Number(display) / 100));
      setNewNumber(true);
    } else if (value === ".") {
      handleDecimal();
    } else {
      handleNumber(value);
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <h2>React Calculator</h2>

        <div className="display">
          {display}
        </div>

        <div className="buttons">
          {buttons.flat().map((value) => (
            <button
              key={value}
              onClick={() => handleClick(value)}
              className={
                value === "="
                  ? "equal"
                  : ["+", "-", "*", "/", "%"].includes(value)
                  ? "operator"
                  : ["C", "DEL"].includes(value)
                  ? "special"
                  : ""
              }
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
