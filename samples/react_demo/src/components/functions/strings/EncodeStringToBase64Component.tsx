import React, { useState, useRef } from "react";
import { encodeStringToBase64 } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const EncodeStringToBase64Component: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [fileData, setFileData] = useState<string | null>(null);
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setFileData(text.trim());
    }
  };

  const handleRun = () => {
    const dataToConvert = fileData || inputText;
    try {
      const startTime = Date.now();
      const result = encodeStringToBase64(dataToConvert);

      const endTime = Date.now();
      const timeTaken = endTime - startTime;
      setProcessingTime(timeTaken);

      // Break the encoded string into smaller chunks (e.g., 76 characters per line)
      const formattedResult = result.match(/.{1,76}/g)?.join("\n") || result;

      setOutput(formattedResult);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      setOutput(
        "❌ Error: " +
          (error instanceof Error ? error.message : "An unknown error occurred")
      );
    }
  };

  const getLineCount = () => {
    const data = fileData || inputText;
    return data
      ? data.split("\n").filter((line) => line.trim().length > 0).length
      : 0;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output).then(
      () => alert("Copied to clipboard!"),
      (err) => console.error("Failed to copy: ", err)
    );
  };

  return (
    <div className="function-container">
      {/* Input Section */}
      <div className="input-section">
        <button
          className="go-back-button"
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Go Back
        </button>
        <textarea
          className="function-textarea"
          placeholder="Enter strings to encode (one per line)"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef}
          onChange={handleFileUpload}
        />

        <button className="function-button" onClick={handleRun}>
          Encode
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>Number of entries: {getLineCount()}</div>

          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Original Section */}
      <div className="array-section original-array-section">
        <h3>Original Text</h3>
        <pre>{fileData || inputText}</pre>
      </div>

      {/* OutPut Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Encoded Text</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default EncodeStringToBase64Component;
