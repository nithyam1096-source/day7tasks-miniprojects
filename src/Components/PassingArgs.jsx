import React from "react";

function PassingArguments() {
  const greetUser = (name) => {
    console.log(`Hello, ${name}`);
  };

  return (
    <button onClick={() => greetUser("John")}>
      Greet User
    </button>
  );
}

export default PassingArguments;