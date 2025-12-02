import React, { useState } from "react";

function ButtonClick() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>Button Click Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  );
}

export default ButtonClick;