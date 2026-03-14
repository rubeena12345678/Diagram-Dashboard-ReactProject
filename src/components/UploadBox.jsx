import React from "react";

function UploadBox({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage({
        file: file,
        url: URL.createObjectURL(file)
      });
    }
  };

  return (
    <div>
      <h3>Upload Diagram</h3>
      <input type="file" accept="image/png,image/jpeg" onChange={handleUpload} />
    </div>
  );
}

export default UploadBox;