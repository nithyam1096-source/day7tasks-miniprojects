import React, { useState } from "react";

function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={handleToggle}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && <p>This is a toggled paragraph!</p>}
    </div>
  );
}

export default ToggleVisibility;