import React, { useReducer } from "react";

interface State {
  text: string;
}

type Action = { type: "CHANGE_TEXT"; payload: string };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "CHANGE_TEXT":
      return { ...state, text: action.payload };
    default:
      return state;
  }
};

const InputText: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, { text: "" });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "CHANGE_TEXT", payload: event.target.value });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{state.text || "Input change"}</h2>
      <input
        type="text"
        value={state.text}
        onChange={handleChange}
        placeholder="Nhập nội dung..."
        style={{
          padding: "8px 12px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          width: "250px",
        }}
      />
    </div>
  );
};

export default InputText;
