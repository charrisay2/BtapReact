import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increase1 = () => {
    setCount(count + 1);
  };

  const decrease1 = () => {
    setCount(count - 1);
  };

  const increase5 = () => {
    setCount(count + 5);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div >
      <h3>Counter</h3>

      <h1 style={{ color: count < 0 ? "red" : "black" }}>{count}</h1>

      {count > 10 && <p style={{ color: "red" }}>High value</p>}

      <button onClick={increase1}>Increase +1</button>
      <button onClick={decrease1}>Decrease -1</button>
      <button onClick={increase5}>Increase +5</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Counter;