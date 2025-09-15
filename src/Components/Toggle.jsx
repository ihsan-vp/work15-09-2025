import React, { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return { on: !state.on };
    default:
      return state;
  }
}

function ToggleReducer() {
  const [state, dispatch] = useReducer(reducer, { on: false });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>State: {state.on ? "ON" : "OFF"}</h2>

      <button
        onClick={() => dispatch({ type: "TOGGLE" })}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
          backgroundColor: state.on ? "green" : "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginTop: "10px",
        }}
      >
        Toggle
      </button>
    </div>
  );
}

export default ToggleReducer;
