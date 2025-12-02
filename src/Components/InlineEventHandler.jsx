import React from "react";

function InlineEventHandler() {
  return (
    <button onClick={() => console.log("Button Clicked from Inline Handler!")}>
      Inline Event Handler
    </button>
  );
}

export default InlineEventHandler;