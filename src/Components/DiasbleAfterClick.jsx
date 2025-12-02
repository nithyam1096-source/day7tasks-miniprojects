import React, { useState } from "react";

function DisableAfterClick() {
  const [disabled, setDisabled] = useState(false);
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setMessage("Button Clicked");
    setDisabled(true);
  };

  return (
    <div>
      <button onClick={handleClick} disabled={disabled}>
        Click Me Once
      </button>
      <p>{message}</p>
    </div>
  );
}

export default DisableAfterClick;