import React, { useState } from "react";
import AddWidget from "./components/AddWidget";

function App() {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "CSPM Executive Dashboard",
      widgets: [
        { id: 1, name: "Widget 1", text: "Random text 1" },
        { id: 2, name: "Widget 2", text: "Random text 2" }
      ]
    },
    {
      id: 2,
      name: "Security Overview",
      widgets: [
        { id: 3, name: "Widget 3", text: "Random text 3" }
      ]
    }
  ]);

  const [search, setSearch] = useState("");

  const removeWidget = (categoryId, widgetId) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) }
        : cat
    ));
  };

  const addWidget = (categoryId, name, text) => {
    setCategories(categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, widgets: [...cat.widgets, { id: Date.now(), name, text }] }
        : cat
    ));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Dashboard</h1>

      <input
        type="text"
        placeholder="Search widgets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />

      {categories.map(category => (
        <div key={category.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h2>{category.name}</h2>

          {category.widgets
            .filter(w => w.name.toLowerCase().includes(search.toLowerCase()))
            .map(widget => (
              <div
                key={widget.id}
                style={{ border: "1px solid gray", margin: "5px", padding: "5px", position: "relative" }}
              >
                <span>{widget.name}: {widget.text}</span>
                <button
                  style={{ position: "absolute", right: "5px", top: "5px" }}
                  onClick={() => removeWidget(category.id, widget.id)}
                >
                  ❌
                </button>
              </div>
            ))}

          <AddWidget categoryId={category.id} addWidget={addWidget} />
        </div>
      ))}
    </div>
  );
}

export default App;
