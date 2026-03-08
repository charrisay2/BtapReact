import { useEffect, useState } from "react";

export default function Quote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://api.whatdoestrumpthink.com/api/v1/quotes/")
      .then(res => res.json())
      .then(data => {
        const list = data.messages.personalized;
        const randomIndex = Math.floor(Math.random() * list.length);
        setQuote(list[randomIndex]);
      });
  }, []);

  return (
    <div>
      <h2>Random Quote</h2>
      <p>{quote}</p>
    </div>
  );
}