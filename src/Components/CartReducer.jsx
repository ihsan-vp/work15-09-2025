import React, { useReducer, useState } from "react";


function reducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT": {

      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {

        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
 
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "REMOVE_PRODUCT":
      return state.filter((item) => item.id !== action.payload);

    case "UPDATE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

    case "RESET":
      return [];

    default:
      return state;
  }
}

function CartReducer() {
  const [cart, dispatch] = useReducer(reducer, []);
  const [productName, setProductName] = useState("");

  const handleAdd = () => {
    if (productName.trim() === "") return;
    dispatch({
      type: "ADD_PRODUCT",
      payload: { id: Date.now(), name: productName },
    });
    setProductName("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Shopping Cart</h2>

 
      <input
        type="text"
        placeholder="Enter product name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={handleAdd}
        style={{
          marginLeft: "10px",
          padding: "8px 15px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add Product
      </button>

      {cart.length > 0 && (
        <button
          onClick={() => dispatch({ type: "RESET" })}
          style={{
            marginLeft: "10px",
            padding: "8px 15px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Clear Cart
        </button>
      )}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {cart.map((item) => (
          <li
            key={item.id}
            style={{
              margin: "10px 0",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span style={{ flex: 1, textAlign: "left", maxWidth: "200px" }}>
              {item.name}
            </span>

      
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: { id: item.id, quantity: Number(e.target.value) },
                })
              }
              style={{ width: "60px", padding: "5px" }}
            />


            <button
              onClick={() => dispatch({ type: "REMOVE_PRODUCT", payload: item.id })}
              style={{
                padding: "5px 10px",
                backgroundColor: "darkred",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

   
      {cart.length > 0 && (
        <h3>
          Total Items:{" "}
          {cart.reduce((total, item) => total + item.quantity, 0)}
        </h3>
      )}
    </div>
  );
}

export default CartReducer;
