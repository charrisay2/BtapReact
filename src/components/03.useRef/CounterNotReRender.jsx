import { useRef } from "react";

export default function CounterNotReRender() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current++;
    alert(`Bạn đã click ${countRef.current} lần!`);
  };

  return (
    <button onClick={handleClick}>
      Click me please! {countRef.current}
    </button>
  );
}