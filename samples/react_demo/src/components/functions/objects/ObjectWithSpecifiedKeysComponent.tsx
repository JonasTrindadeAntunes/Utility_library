import React, { useState, useRef } from "react";
import { objectWithSpecifiedKeys } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const ObjectWithSpecifiedKeysComponent = <
  T extends object,
  K extends keyof T,
>(): React.ReactElement => {
  const [inputText, setInputText] = useState<string>("");
  const [originalObject, setOriginalObject] = useState<T | null>(null);
  const [outputObject, setOutputObject] = useState<T | null>(null);
  const [keys, setKeys] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedObject = parseInput(text);
        setOriginalObject(parsedObject);
        setInputText(JSON.stringify(parsedObject, null, 2));
        setKeys(Object.keys(parsedObject));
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
      const obj = inputText ? parseInput(inputText) : originalObject;
      if (!obj) {
        throw new Error("No valid input object provided.");
      }

      const startTime = Date.now();
      const result = objectWithSpecifiedKeys<T, K>(
        obj,
        Array.from(selectedKeys) as K[]
      );
      const endTime = Date.now();

      setOutputObject(result);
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

  const toggleKeySelection = (key: string) => {
    setSelectedKeys((prevSelectedKeys) => {
      const newSelectedKeys = new Set(prevSelectedKeys);
      if (newSelectedKeys.has(key)) {
        newSelectedKeys.delete(key);
      } else {
        newSelectedKeys.add(key);
      }
      return newSelectedKeys;
    });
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
          placeholder="Enter a JSON object (e.g., { name: 'Jonas', age: 29 })"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            try {
              const parsedObject = parseInput(e.target.value);
              setKeys(Object.keys(parsedObject)); // Update keys dynamically
            } catch {
              setKeys([]);
            }
          }}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef}
          onChange={handleFileUpload}
        />

        <div className="checkbox-container">
          <h3>Select Keys to Retain:</h3>
          <ul className="key-list">
            {keys.map((key) => (
              <li key={key} className="key-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedKeys.has(key)}
                    onChange={() => toggleKeySelection(key)}
                  />
                  {key}
                </label>
              </li>
            ))}
          </ul>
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
        </div>
      </div>

      {/* Original Object Section */}
      <div className="array-section original-array-section">
        <h3>Original Object</h3>
        <pre>
          {originalObject
            ? JSON.stringify(originalObject, null, 2)
            : "No input provided"}
        </pre>
      </div>

      {/* Output Object Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Filtered Object</h3>

        <pre>
          {outputObject
            ? JSON.stringify(outputObject, null, 2)
            : "No output generated"}
        </pre>
      </div>
    </div>
  );
};

export default ObjectWithSpecifiedKeysComponent;
