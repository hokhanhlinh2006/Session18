import React, { useState, useCallback } from "react";

const ColorPicker: React.FC = () => {
  const [color, setColor] = useState<string>("#000000"); 

  const handleChangeColor = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setColor(event.target.value);
    },
    []
  );

  return (
    <div style={{ padding: "20px" }}>
      <label>
        Màu người dùng chọn:{" "}
        <input
          type="color"
          value={color}
          onChange={handleChangeColor}
          style={{ marginLeft: "10px" }}
        />
      </label>
      <div style={{ marginTop: "20px" }}>
        <p>Màu hiển thị:</p>
        <div
          style={{
            width: "150px",
            height: "80px",
            border: "1px solid #ccc",
            backgroundColor: color,
          }}
        ></div>
      </div>
    </div>
  );
};

export default ColorPicker;
