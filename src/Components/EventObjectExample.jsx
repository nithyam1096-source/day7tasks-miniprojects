import React from "react";

function EventObjectExample() {
  const handleClick = (event) => {
    console.log("Event Object:", event);
  };

  return (
    <button onClick={handleClick}>
      Show Event Object
    </button>
  );
}

export default EventObjectExample;
