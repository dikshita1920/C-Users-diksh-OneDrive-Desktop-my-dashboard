import React, { useState } from "react";

function AddWidget({ categoryId, addWidget }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!name || !text) return;
    addWidget(categoryId, name, text);
    setName("");
    setText("");
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <input
        type="text"
        placeholder="Widget Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "5px" }}
      />
      <input
        type="text"
        placeholder="Widget Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginRight: "5px" }}
      />
      <button onClick={handleAdd}>+ Add Widget</button>
    </div>
  );
}

export default AddWidget;
