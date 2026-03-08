import { useEffect, useState } from "react";

export default function FetchApi() {
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return (
    <div>
      <h1>FetchApi</h1>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
    </div>
  );
}