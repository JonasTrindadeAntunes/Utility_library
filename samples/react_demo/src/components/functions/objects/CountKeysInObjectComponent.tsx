import React, { useState, useRef } from "react";
import { countKeysInObject } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const CountKeysInObjectComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [keyCount, setKeyCount] = useState<number | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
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
      } catch (error) {
        if (error instanceof Error) {
          console.error(error.message);
        } else {
          console.error("An unknown error occurred.");
        }
      }
    }
  };

  const handleRun = () => {
    try {
      const obj = parseInput(inputText);

      const startTime = Date.now();
      const result = countKeysInObject(obj, nested);
      const endTime = Date.now();

      setKeyCount(result);
      setProcessingTime(endTime - startTime);
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("An unknown error occurred.");
      }
      setKeyCount(null);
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

        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={nested}
              onChange={(e) => setNested(e.target.checked)}
            />
            Count nested keys also
          </label>
        </div>

        <button className="function-button" onClick={handleRun}>
          Run
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>
            Number of keys in the object: {keyCount !== null ? keyCount : "N/A"}
          </div>
          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Input Object Section */}
      <div className="array-section original-array-section">
        <h3>Input Object</h3>
        <pre>{inputText}</pre>
      </div>
    </div>
  );
};

export default CountKeysInObjectComponent;
