import { useEffect, useRef, useState } from "react";

export default function ClearEffect() {
  const [seconds, setSeconds] = useState(0);
  const intervalCount = useRef(0);

  useEffect(() => {
    intervalCount.current++;

    const id = setInterval(() => {
      setSeconds(s => s + 1);
      console.log(`Total interval count: ${intervalCount.current}`);
    }, 2000);

    return () => {
      clearInterval(id);
      console.log("Interval Id has been cleared.");
    };
  }, []);

  return <h2>{seconds}</h2>;
}