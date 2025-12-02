import React from "react";

function FunctionBinding() {
  const showMessage = () => {
    console.log("Function called!");
  };

  return (
    <button onClick={showMessage}>Call Function</button>
  );
}

export default FunctionBinding;