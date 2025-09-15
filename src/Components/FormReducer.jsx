import React, { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    case "RESET":
      return { name: "", email: "" };
    default:
      return state;
  }
}

function FormReducer() {
  const [state, dispatch] = useReducer(reducer, { name: "", email: "" });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Form Handler</h2>

      <div style={{ margin: "10px" }}>
        <input
          type="text"
          placeholder="Enter name"
          value={state.name}
          onChange={(e) =>
            dispatch({ type: "SET_NAME", payload: e.target.value })
          }
          style={{ padding: "8px", width: "250px" }}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <input
          type="email"
          placeholder="Enter email"
          value={state.email}
          onChange={(e) =>
            dispatch({ type: "SET_EMAIL", payload: e.target.value })
          }
          style={{ padding: "8px", width: "250px" }}
        />
      </div>

      <div style={{ margin: "10px" }}>
        <button
          onClick={() => dispatch({ type: "RESET" })}
          style={{
            padding: "10px 15px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <p>
          <strong>Name:</strong> {state.name}
        </p>
        <p>
          <strong>Email:</strong> {state.email}
        </p>
      </div>
    </div>
  );
}

export default FormReducer;
