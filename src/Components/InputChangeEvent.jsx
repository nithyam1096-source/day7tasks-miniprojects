import React, { useState } from "react";

function InlineChangeEvent() {
  const [value, setValue] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Current Value: {value}</p>
    </div>
  );
}

export default InlineChangeEvent;