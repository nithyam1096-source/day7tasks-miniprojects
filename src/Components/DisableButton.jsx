import { useState } from "react";

function DisableButton() {
  const [disabled, setDisabled] = useState(false);

  return (
    <button onClick={() => setDisabled(true)} disabled={disabled}>
      Click to Disable
    </button>
  );
}
export default DisableButton;