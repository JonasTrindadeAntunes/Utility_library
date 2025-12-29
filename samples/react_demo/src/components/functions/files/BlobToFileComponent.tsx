import React, { useState } from "react";
import { blobToFile } from "@jonasantunes/utility_lib_miew";
import { mimeTypes } from "./mimeTypes.ts";
import "../FunctionComponent.css";

const BlobToFileComponent: React.FC = () => {
  const [fileName, setFileName] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [blobContent, setBlobContent] = useState<string>("");
  const [blobType, setBlobType] = useState<string>("text/plain");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleBlobToFile = () => {
    try {
      const startTime = Date.now();
      const blob = new Blob([blobContent], { type: blobType });
      const file = blobToFile(blob, fileName);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(
        `File created!\nName: ${file.name}\nType: ${file.type}\nSize: ${file.size} bytes\nLast Modified: ${new Date(
          file.lastModified
        ).toLocaleString()}`
      );

      const url = URL.createObjectURL(file);
      setDownloadUrl(url);
    } catch (error) {
      if (error instanceof Error) setOutput(`Error: ${error.message}`);
      else setOutput("Unknown error occurred.");
      setDownloadUrl(null);
    }
  };

  const handleDownload = () => {
    if (downloadUrl) {
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output).then(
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

        <textarea
          className="function-textarea"
          value={blobContent}
          onChange={(e) => setBlobContent(e.target.value)}
          placeholder="Enter the content for your Blob"
        />

        <div className="checkbox-container">
          <label>
            File Name:
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="myfile"
            />
          </label>

          <label>
            MIME Type:
            <select
              value={blobType}
              onChange={(e) => setBlobType(e.target.value)}
            >
              {Object.entries(mimeTypes).map(([ext, type]) => (
                <option key={type} value={type}>
                  {type} ({ext})
                </option>
              ))}
              <option value={blobType}>{blobType}</option>
            </select>
          </label>
        </div>

        <button className="function-button" onClick={handleBlobToFile}>
          Convert Blob to File
        </button>
        {downloadUrl && (
          <button className="function-button" onClick={handleDownload}>
            Download File
          </button>
        )}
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
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default BlobToFileComponent;
