import { useState } from "react";

export default function Timer() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const [intervalId, setIntervalId] = useState(null);

  const handleStart = () => {
    const start = Date.now();
    setStartTime(start);
    setNow(start);

    const id = setInterval(() => setNow(Date.now()), 10);
    setIntervalId(id);
  };

  const handleStop = () => clearInterval(intervalId);

  const secondsPassed =
    startTime && now ? ((now - startTime) / 1000).toFixed(3) : 0;

  return (
    <div>
      <h1>Thời gian đã trôi qua: {secondsPassed}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}