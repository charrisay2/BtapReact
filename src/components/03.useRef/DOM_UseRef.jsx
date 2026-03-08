import { useRef } from "react";

export default function DOM_UseRef() {
  const inputRef = useRef(null);

  return (
    <div>
      <h1>Form</h1>

      <input ref={inputRef} />

      <button onClick={() => inputRef.current.focus()}>
        Focus to your input element
      </button>
    </div>
  );
}