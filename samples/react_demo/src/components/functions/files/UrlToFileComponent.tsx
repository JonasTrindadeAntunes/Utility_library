import React, { useState } from "react";
import { urlToFile } from "@jonasantunes/utility_lib_miew";
import { mimeTypes } from "./mimeTypes";
import "../FunctionComponent.css";

const UrlToFileComponent: React.FC = () => {
  const [url, setUrl] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [mimeType, setMimeType] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleConvert = async () => {
    setOutput("");
    setDownloadUrl(null);
    try {
      if (!url.trim() || !fileName.trim()) {
        setOutput("Please provide both a URL and a file name.");
        return;
      }
      const startTime = Date.now();
      console.log("mmmmm=", mimeType);
      const file = await urlToFile(url, fileName, mimeType || undefined);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(
        `File created!\nName: ${file.name}\nType: ${file.type}\nSize: ${file.size} bytes\nLast Modified: ${new Date(
          file.lastModified
        ).toLocaleString()}`
      );

      const blobUrl = URL.createObjectURL(file);
      setDownloadUrl(blobUrl);
    } catch (error) {
      if (error instanceof Error) setOutput(`Error: ${error.message}`);
      else setOutput("Unknown error occurred.");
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
          style={{
            alignSelf: "flex-start",
            position: "static",
          }}
          onClick={() => (window.location.href = "/")}
        >
          Go Back
        </button>

        <div className="checkbox-container">
          <label>
            File URL:
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/file.txt"
            />
          </label>

          <label>
            File Name:
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="example"
            />
          </label>
        </div>

        <div className="checkbox-container">
          <label>
            MIME Type:
            <select
              value={mimeType}
              onChange={(e) => setMimeType(e.target.value)}
            >
              <option value="">-- Select mimetype --</option>
              {Object.entries(mimeTypes).map(([ext, type]) => (
                <option key={type} value={type}>
                  {type} ({ext})
                </option>
              ))}
              {mimeType && !Object.values(mimeTypes).includes(mimeType) && (
                <option value={mimeType}>{mimeType}</option>
              )}
            </select>
          </label>
        </div>

        <button className="function-button" onClick={handleConvert}>
          Download URL as File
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

export default UrlToFileComponent;
