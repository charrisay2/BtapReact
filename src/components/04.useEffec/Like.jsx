import { useState, useRef } from "react";

export default function Like() {
  const [like, setLike] = useState(false);
  const messageRef = useRef(null);

  return (
    <>
      <button
        onClick={() => setLike(prev => !prev)}
        style={{
          backgroundColor: like ? "#000" : "green",
          color: "#fff",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "all 1s ease",
        }}
      >
        👍 Like
      </button>

      {like && <p ref={messageRef}>Thanks for like!</p>}
    </>
  );
}