import React, { useState } from "react";

function PreventDefaultEvent() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    setMessage("Form submission prevented!");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <button type="submit">Submit Form</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default PreventDefaultEvent;