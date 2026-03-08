import React from 'react'
import { useState } from "react";

const Ex14 = () => {
     const [expanded, setExpanded] = useState(false);

  const text =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero omnis soluta quasi amet totam unde dolores, illum sequi excepturi iste porro expedita voluptas qui tempora nemo possimus, officiis libero quia. Odit voluptas autem et error. Fugiat suscipit dolore facilis adipisci illum exercitationem quasi officia non!";

  return (
     <div>
      <p>
        {expanded ? text : text.substring(0, 80) + "..."}
        <button onClick={() => setExpanded(!expanded)}>
          {expanded ? "Less" : "More"}
        </button>
      </p>
    </div>
  )
}

export default Ex14