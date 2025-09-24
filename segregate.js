import React, { useState } from "react";

export default function Segregate() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    if (file) reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setPrediction(data.class);
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to get prediction. Check backend server.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Segregate Waste</h1>

      <input type="file" accept="image/*" onChange={handleFileChange} />
      {preview && (
        <div style={{ margin: "20px 0" }}>
          <img src={preview} alt="Preview" style={{ maxWidth: "300px" }} />
        </div>
      )}

      <button onClick={handleUpload}>Upload & Predict</button>

      {prediction && (
        <div style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold" }}>
          Predicted Class: {prediction}
        </div>
      )}
    </div>
  );
}