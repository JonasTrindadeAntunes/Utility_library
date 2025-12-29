import React, { useState, useRef } from "react";
import { nestedKeys } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const NestedKeysComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const parseInput = (input: string): object => {
    try {
      const parsedObject = JSON.parse(input);
      if (typeof parsedObject !== "object" || parsedObject === null) {
        throw new Error("Input is not a valid JSON object.");
      }
      return parsedObject;
    } catch {
      throw new Error("Failed to parse input as a JSON object.");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedObject = parseInput(text);
        setInputText(JSON.stringify(parsedObject, null, 2));
        setErrorMessage(null);
      } catch (error) {
        if (error instanceof Error) setErrorMessage(error.message);
        else setErrorMessage("An unknown error occurred.");
      }
    }
  };

  const handleRun = () => {
    try {
      const obj = parseInput(inputText);

      const startTime = Date.now();
      const result = nestedKeys(obj);
      const endTime = Date.now();

      setOutput(JSON.stringify(result, null, 2));
      setProcessingTime(endTime - startTime);
      setErrorMessage(null);
    } catch (error) {
      if (error instanceof Error) setErrorMessage(error.message);
      else setErrorMessage("An unknown error occurred.");
      setOutput("");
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
          placeholder="Enter a JSON object "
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
          All Keys
        </button>

        {errorMessage && (
          <div className="error-message">
            <strong>Error:</strong> {errorMessage}
          </div>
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

      <div className="array-section original-array-section">
        <h3>Input Object</h3>
        <pre>{inputText}</pre>
      </div>

      <div className="array-section result-section">
        <div className="result-header">
          <h3>All Keys</h3>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </div>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default NestedKeysComponent;
