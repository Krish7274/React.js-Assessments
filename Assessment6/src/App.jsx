import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const MAX = 10; // warning limit

  // Increase
  const increase = () => {
    setCount((prev) => prev + 1);
  };

  // Decrease
  const decrease = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  };

  // Reset
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="app">

      <div className="card">

        <h1>Counter App</h1>
        <p className="subtitle">Assessment 6 - ReactJS</p>

        {/* Counter Display */}
        <div className="counter">{count}</div>

        {/* Buttons */}
        <div className="buttons">

          <button
            className="btn decrease"
            onClick={decrease}
            disabled={count === 0}
          >
            −
          </button>

          <button
            className="btn reset"
            onClick={reset}
          >
            Reset
          </button>

          <button
            className="btn increase"
            onClick={increase}
          >
            +
          </button>

        </div>

        {/* Warning Message */}
        {count > MAX && (
          <p className="warning">
            ⚠️ Warning: Value exceeded {MAX}!
          </p>
        )}

      </div>

    </div>
  );
}