import React, { useState, useRef } from "react";
import { cleanObject } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const CleanObjectComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [outputObject, setOutputObject] = useState<object | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [nested, setNested] = useState<boolean>(false);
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
        if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage("An unknown error occurred.");
        }
      }
    }
  };

  const handleRun = () => {
    try {
      const obj = parseInput(inputText);

      const startTime = Date.now();
      const result = cleanObject(obj, nested);
      const cleanedObject = { ...result };
      const endTime = Date.now();

      setOutputObject(cleanedObject);
      setProcessingTime(endTime - startTime);
      setErrorMessage(null);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("An unknown error occurred.");
      }
      setOutputObject(null);
    }
  };

  const copyToClipboard = () => {
    if (outputObject) {
      const textToCopy = JSON.stringify(outputObject, null, 2);
      navigator.clipboard.writeText(textToCopy).then(
        () => alert("Copied to clipboard!"),
        (err) => console.error("Failed to copy: ", err)
      );
    }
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
          placeholder="Enter a JSON object"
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
              checked={nested}
              onChange={(e) => setNested(e.target.checked)}
            />
            Deep clean
          </label>
        </div>

        <button className="function-button" onClick={handleRun}>
          Clean Object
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

      {/* Input Object Section */}
      <div className="array-section original-array-section">
        <h3>Input Object</h3>
        <pre>{inputText}</pre>
      </div>

      {/* Output Object Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>

        <h3>Cleaned Object</h3>

        <pre>
          {outputObject
            ? JSON.stringify(outputObject, null, 2)
            : "No output generated"}
        </pre>
      </div>
    </div>
  );
};

export default CleanObjectComponent;
