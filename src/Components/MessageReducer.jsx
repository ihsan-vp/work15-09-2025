import React, { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "SET_MESSAGE":
      return { message: "Hello from Reducer!" };
    case "CLEAR_MESSAGE":
      return { message: "" };
    default:
      return state;
  }
}

function MessageReducer() {

  const [state, dispatch] = useReducer(reducer, { message: "" });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Message Setter</h2>
      <p style={{ fontSize: "20px", minHeight: "30px" }}>
        {state.message}
      </p>

      <button
        onClick={() => dispatch({ type: "SET_MESSAGE" })}
        style={{
          margin: "5px",
          padding: "10px 15px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Set Message
      </button>

      <button
        onClick={() => dispatch({ type: "CLEAR_MESSAGE" })}
        style={{
          margin: "5px",
          padding: "10px 15px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Clear Message
      </button>
    </div>
  );
}

export default MessageReducer;
