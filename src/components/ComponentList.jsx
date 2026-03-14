import React from "react";

function ComponentList({ components, selected, setSelected }) {

  return (
    <div>
      <h3>Components</h3>

      {components.map((item) => (
        <div
          key={item.id}
          onClick={() => setSelected(item.id)}
          style={{
            padding: "8px",
            margin: "5px 0",
            cursor: "pointer",
            background: selected === item.id ? "#ddd" : "#f5f5f5"
          }}
        >
          {item.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;