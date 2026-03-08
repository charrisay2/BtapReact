import { useState, useEffect } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("UseEffect chạy sau khi mount và mỗi lần re-render");
  });

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(c => c + 1)}>Increase</button>
    </div>
  );
}