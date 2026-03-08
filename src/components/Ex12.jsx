import React from 'react'
import { useState } from "react";

const Ex12 = () => {
     const [pizza, setPizza] = useState({
    name: "Spicy Pepperoni",
    toppings: ["Mushroom"],
  });

  const handleClick = () => {
    setPizza({
      ...pizza,
      toppings: [...pizza.toppings, "Cheese"],
    });
  };
  return (
     <div>
      <h1>{pizza.name}</h1>
      <p>{pizza.toppings.join(", ")}</p>
      <button onClick={handleClick}>Add Topping</button>
    </div>
  )
}

export default Ex12