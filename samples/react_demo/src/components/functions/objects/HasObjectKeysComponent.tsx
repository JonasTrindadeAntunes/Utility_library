import React, { useState, useRef } from "react";
import { hasObjectKeys } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const HasObjectKeysComponent = <
  T extends object,
  K extends keyof T,
>(): React.ReactElement => {
  const [inputText, setInputText] = useState<string>("");
  const [keysText, setKeysText] = useState<string>("");
  const [result, setResult] = useState<boolean | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [nested, setNested] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const parseInput = (input: string): T => {
    try {
      const parsedObject = JSON.parse(input);
      if (typeof parsedObject !== "object" || parsedObject === null) {
        throw new Error("Input is not a valid JSON object.");
      }
      return parsedObject as T;
    } catch {
      throw new Error("Failed to parse input as a JSON object.");
    }
  };

  const parseKeys = (input: string): K[] => {
    try {
      const parsedKeys = JSON.parse(input);
      if (!Array.isArray(parsedKeys)) {
        throw new Error("Keys input is not a valid JSON array.");
      }
      return parsedKeys as K[];
    } catch {
      throw new Error(
        "Failed to parse keys input as a JSON array. Ensure it is formatted like ['key1', 'key2']."
      );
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
      const keys = parseKeys(keysText);

      const startTime = Date.now();
      const output = hasObjectKeys<T, K>(obj, keys, nested);
      const endTime = Date.now();

      setResult(output);
      setProcessingTime(endTime - startTime);
      setErrorMessage(null);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("An unknown error occurred.");
      }
      setResult(null);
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
          placeholder="Enter a JSON object (e.g., { name: 'Jonas', age: 29 })"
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
        <textarea
          className="function-textarea"
          placeholder="Enter keys as an array (e.g., ['name', 'age'])"
          value={keysText}
          onChange={(e) => setKeysText(e.target.value)}
        />

        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={nested}
              onChange={(e) => setNested(e.target.checked)}
            />
            Consider nested Keys
          </label>
        </div>

        <button className="function-button" onClick={handleRun}>
          Run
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
          {result !== null && (
            <div>
              Keys Exist:{" "}
              <span className="highlighted-value">{result ? "Yes" : "No"}</span>
            </div>
          )}
        </div>
      </div>

      {/* Input Object Section */}
      <div className="array-section original-array-section">
        <h3>Input Object</h3>
        <pre>{inputText}</pre>
      </div>

      {/* Keys Section */}
      <div className="array-section keys-section">
        <h3>Keys</h3>
        <pre>{keysText}</pre>
      </div>
    </div>
  );
};

export default HasObjectKeysComponent;
