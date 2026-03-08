import { useState, useEffect } from "react";

export default function Form() {
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("useEffect happened!");
  });

  return (
    <div>
      <h1>Form</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}