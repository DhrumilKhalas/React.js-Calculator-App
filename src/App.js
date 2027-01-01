import React, { useState } from "react";
import "./App.css";

const ops = ["/", "*", "+", "-", "."];
const operators = ["/", "*", "+", "-"];

// Safely evaluate an expression such as "12.5+3*4" without eval().
// Multiplication and division are applied before addition and subtraction.
// Returns null if the expression is incomplete or the result is not a finite number.
const evaluate = (expression) => {
  // A leading minus (from a negative result) is treated as 0 - x
  const expr = expression.startsWith("-") ? "0" + expression : expression;
  const tokens = expr.match(/\d+\.?\d*|\.\d+|[+\-*/]/g);
  if (!tokens || operators.includes(tokens[tokens.length - 1])) {
    return null;
  }

  // First pass: multiplication and division
  const stack = [parseFloat(tokens[0])];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const num = parseFloat(tokens[i + 1]);
    if (op === "*") {
      stack[stack.length - 1] *= num;
    } else if (op === "/") {
      stack[stack.length - 1] /= num;
    } else {
      stack.push(op, num);
    }
  }

  // Second pass: addition and subtraction, left to right
  let total = stack[0];
  for (let i = 1; i < stack.length; i += 2) {
    total = stack[i] === "+" ? total + stack[i + 1] : total - stack[i + 1];
  }

  if (!Number.isFinite(total)) {
    return null;
  }

  // Round away floating point noise (for example 0.1 + 0.2)
  return parseFloat(total.toFixed(10)).toString();
};

const App = () => {
  const [calc, setCalc] = useState("");
  const [result, setResult] = useState("");

  const updateCalc = (value) => {
    const lastChar = calc.slice(-1);

    // Block an operator at the start or right after another operator
    if ((ops.includes(value) && calc === "") || (ops.includes(value) && ops.includes(lastChar))) {
      return;
    }

    // Block a second decimal point in the same number
    if (value === ".") {
      const currentNumber = calc.split(/[+\-*/]/).pop();
      if (currentNumber.includes(".")) {
        return;
      }
    }

    const newCalc = calc + value;
    setCalc(newCalc);

    if (!ops.includes(value)) {
      const preview = evaluate(newCalc);
      setResult(preview === null ? "Error" : preview);
    }
  };

  const createDigits = () => {
    const digits = [];

    for (let i = 1; i < 10; i++) {
      digits.push(
        <button
          key={i}
          className="digitcolor"
          onClick={() => updateCalc(i.toString())}
        >
          {i}
        </button>
      );
    }
    return digits;
  };

  const calculate = () => {
    const value = evaluate(calc);

    // Ignore "=" when the expression is empty, incomplete or invalid (for example division by zero)
    if (value === null) {
      return;
    }

    setCalc(value);
    setResult("");
  };

  const deleteLast = () => {
    if (calc === "") {
      return;
    }
    const value = calc.slice(0, -1);
    setCalc(value);

    // Keep the preview in sync with the shortened expression
    const preview = evaluate(value);
    setResult(preview === null ? "" : preview);
  };

  return (
    <>
      <div className="App">
        <div className="calculator">
          <div className="display">
            {result ? <span className="calcspan1">({result})</span> : ""}
            <span className="calcspan2">{calc || "0"}</span>
          </div>

          <div className="operators">
            <button onClick={() => updateCalc("/")}>/</button>
            <button onClick={() => updateCalc("*")}>*</button>
            <button onClick={() => updateCalc("+")}>+</button>
            <button onClick={() => updateCalc("-")}>-</button>
            <button onClick={deleteLast}>DEL</button>
          </div>

          <div className="digits">
            {createDigits()}
            <button className="digitcolor" onClick={() => updateCalc("0")}>
              0
            </button>
            <button className="digitcolor" onClick={() => updateCalc(".")}>
              .
            </button>
            <button className="equalcolor" onClick={calculate}>=</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
