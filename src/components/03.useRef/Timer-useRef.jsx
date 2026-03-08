import { useRef, useState } from "react";

export default function TimerUseRef() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const intervalRef = useRef(null);

  const handleStart = () => {
    const start = Date.now();
    setStartTime(start);
    setNow(start);

    intervalRef.current = setInterval(() => {
      setNow(Date.now());
    }, 10);
  };

  const handleStop = () => clearInterval(intervalRef.current);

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