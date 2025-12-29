import React, { useState } from "react";
import { fileToBlob } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const FileToBlobComponent: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [blobInfo, setBlobInfo] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setBlobInfo("");
    }
  };

  const handleConvert = async () => {
    if (!selectedFile) {
      setBlobInfo("Please select a file first.");
      return;
    }
    try {
      const startTime = Date.now();
      const blob = fileToBlob(selectedFile);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);

      let content = "";
      try {
        content = await blob.text();
      } catch {
        content = "[Binary data]";
      }

      setBlobInfo(
        `Blob created!\nType: ${blob.type}\nSize: ${blob.size} bytes\nContent preview:\n${content.slice(
          0,
          200
        )}${content.length > 200 ? "..." : ""}`
      );
    } catch (error) {
      if (error instanceof Error) setBlobInfo(`Error: ${error.message}`);
      else setBlobInfo("Unknown error occurred.");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(blobInfo).then(
      () => alert("Copied to clipboard!"),
      (err) => console.error("Failed to copy: ", err)
    );
  };

  return (
    <div className="function-container">
      <div className="input-section">
        <button
          className="go-back-button"
          onClick={() => (window.location.href = "/")}
        >
          Go Back
        </button>

        <div className="checkbox-container">
          <input
            type="file"
            className="function-file-input"
            onChange={handleFileChange}
          />
        </div>
        <button className="function-button" onClick={handleConvert}>
          Convert File to Blob
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          {processingTime !== null && (
            <div>
              Processing Time:{" "}
              <span className="highlighted-value">{processingTime} ms</span>
            </div>
          )}
        </div>
      </div>

      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Output</h3>
        <pre>{blobInfo}</pre>
      </div>
    </div>
  );
};

export default FileToBlobComponent;
