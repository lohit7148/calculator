import { useState } from "react";

function App() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (v) => {
    setExpr((p) => p + v);
  };

  const clearAll = () => {
    setExpr("");
    setResult("");
  };

  const evaluate = () => {
    if (expr.trim() === "") {
      setResult("Error");
      return;
    }

    try {
      const value = eval(expr);
      setResult(String(value));
    } catch {
      setResult("Error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>React Calculator</h1>

      <input
        type="text"
        value={expr}
        readOnly
        style={{ width: "280px", height: "30px", fontSize: "18px" }}
      />

      <div style={{ marginTop: "10px", minHeight: "24px" }}>
        {result}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 70px)",
          gap: "12px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("*")}>*</button>

        <button onClick={clearAll}>C</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={evaluate}>=</button>
        <button onClick={() => handleClick("/")}>/</button>
      </div>
    </div>
  );
}

export default App;
