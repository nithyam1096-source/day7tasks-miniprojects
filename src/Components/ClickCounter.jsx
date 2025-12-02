import React, { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Click Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
}

export default ClickCounter;