import React, { useState, useRef } from "react";
import { addQueryParam } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const AddQueryParamComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [paramKey, setParamKey] = useState<string>("");
  const [paramValue, setParamValue] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [output, setOutput] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileData, setFileData] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setFileData(text.trim());
    }
  };

  const processInput = (data: string): string[] => {
    return data
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  };

  const handleAddQueryParam = () => {
    const data = fileData || inputText;
    try {
      const urls = processInput(data);

      const startTime = Date.now();
      const results = urls.map((url) => {
        const result = addQueryParam(url, paramKey, paramValue);
        return `${result || "Invalid URL"}`;
      });
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(results.join("\n"));
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
        setOutput("Error processing input.");
      } else {
        console.error("An unknown error occurred.");
        setOutput("An unknown error occurred.");
      }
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
      <div className="input-section">
        <button
          className="go-back-button"
          onClick={() => (window.location.href = "/")}
        >
          Go Back
        </button>

        <textarea
          className="function-textarea"
          placeholder="Enter URLs (one per line, e.g., https://example.com?user=Jonas&age=30)"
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

        <div className="checkbox-container">
          <label>
            Query Param Key:
            <input
              type="text"
              value={paramKey}
              onChange={(e) => setParamKey(e.target.value)}
              placeholder="e.g., user"
            />
          </label>
        </div>

        <div className="checkbox-container">
          <label>
            Query Param Value:
            <input
              type="text"
              value={paramValue}
              onChange={(e) => setParamValue(e.target.value)}
              placeholder="e.g., Jonas"
            />
          </label>
        </div>

        <button className="function-button" onClick={handleAddQueryParam}>
          Add Query Param
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          {processingTime !== null && (
            <div>
              Processing Time:{" "}
              <span className="highlighted-value">{processingTime} ms</span>
            </div>
          )}

          <div className="line-count-box">
            Number of entries: {getLineCount()}
          </div>
        </div>
      </div>

      <div className="array-section original-array-section">
        <h3>Input</h3>
        <pre>{fileData || inputText}</pre>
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

export default AddQueryParamComponent;
