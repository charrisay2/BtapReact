import { useState } from "react";

const Ex13 = () => {
     const [cart, setCart] = useState({
    discount: 0.1,
    items: [
      { id: 1, title: "T-Shirt", quantity: 1 },
      { id: 2, title: "Jeans", quantity: 1 },
    ],
  });

  const handleClick = () => {
    setCart({
      ...cart,
      items: cart.items.map((item) =>
        item.id === 1
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    });
  };

  return (
     <div>
      {cart.items.map((item) => (
        <p key={item.id}>
          {item.title} - {item.quantity}
        </p>
      ))}
      <button onClick={handleClick}>Increase Quantity</button>
    </div>
  )
}

export default Ex13