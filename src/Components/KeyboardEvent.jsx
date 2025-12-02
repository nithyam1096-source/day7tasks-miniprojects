import React from "react";

function KeyboardEventExample() {
  const handleKeyPress = () => {
    console.log("Key Pressed");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Press any key"
        onKeyPress={handleKeyPress}
      />
    </div>
  );
}

export default KeyboardEventExample;