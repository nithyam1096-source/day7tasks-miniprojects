import React, { useState } from "react";

function Show() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} Paragraph
      </button>

      {visible && <p>This is a simple paragraph to show and hide!</p>}
    </div>
  );
}

export default Show;