import React, { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setComponents(getComponents());
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h2>Diagram Dashboard</h2>

      <UploadBox setImage={setImage} />

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

        <div style={{ flex: 2 }}>
          <DiagramViewer image={image} />
        </div>

        <div style={{ flex: 1 }}>
          <ComponentList
            components={components}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;