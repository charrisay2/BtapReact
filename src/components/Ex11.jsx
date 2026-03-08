import { useState } from "react";
const Ex11 = () => {
    const [game, setGame] = useState({
    id: 1,
    player: {
      name: "Donald Trump",
    },
  });

  const handleClick = () => {
    setGame({
      ...game,
      player: {
        ...game.player,
        name: "Joe Biden",
      },
    });
  };
  return (
    <div>
      <h1>{game.player.name}</h1>
      <button onClick={handleClick}>Change Player</button>
    </div>
  )
}

export default Ex11