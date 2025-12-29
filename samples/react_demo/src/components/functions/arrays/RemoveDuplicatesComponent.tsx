import React, { useState, useRef } from "react";
import { removeDuplicates } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const RemoveDuplicatesComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [originalArray, setOriginalArray] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [outputCount, setOutputCount] = useState<number | null>(null);
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setOriginalArray(text);
    }
  };

  const handleRun = () => {
    try {
      const array = JSON.parse(originalArray || inputText);
      if (!Array.isArray(array))
        throw new Error("Input must be a valid JSON array.");

      const startTime = Date.now();
      const result = removeDuplicates(array, caseSensitive);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(JSON.stringify(result, null, 2));
      setOutputCount(result.length);
    } catch {
      setOutput("❌ Error: Invalid input. Please provide a valid JSON array.");
    }
  };

  const getLineCount = () => {
    try {
      const array = JSON.parse(originalArray || inputText);
      if (!Array.isArray(array)) return 0;
      return array.length;
    } catch {
      return 0;
    }
  };

  const copyToClipboard = () => {
    const textToCopy = JSON.stringify(output, null, 2);
    navigator.clipboard.writeText(textToCopy).then(
      () => {
        alert("Copied to clipboard!");
      },
      (err) => {
        console.error("Failed to copy: ", err);
      }
    );
  };

  return (
    <div className="function-container">
      {/* Input Section */}
      <div className="input-section">
        <button
          className="go-back-button"
          onClick={() => (window.location.href = "/")}
        >
          Go Back
        </button>
        <textarea
          className="function-textarea"
          placeholder="Enter a JSON array (e.g., [1, 2, 2, 3])"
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
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
          </label>
          <div className="case-sensitive-status">
            Case Sensitive: {caseSensitive ? "True" : "False"}
          </div>
        </div>
        <button className="function-button" onClick={handleRun}>
          Run
        </button>
        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>Number of entries in original array: {getLineCount()}</div>
          <div>Number of entries in final array: {outputCount}</div>
          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Original Array Section */}
      <div className="array-section original-array-section">
        <h3>Original Array</h3>
        <pre>
          {originalArray
            ? JSON.stringify(JSON.parse(originalArray), null, 2)
            : inputText
              ? JSON.stringify(JSON.parse(inputText), null, 2)
              : ""}
        </pre>
      </div>

      {/* Result Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Removed Duplicates</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default RemoveDuplicatesComponent;
