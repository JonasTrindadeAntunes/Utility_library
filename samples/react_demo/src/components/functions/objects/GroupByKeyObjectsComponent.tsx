import React, { useState, useRef } from "react";
import { groupByKeyObjects } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const GroupByKeyObjectsComponent = <
  T extends object,
  K extends keyof T,
>(): React.ReactElement => {
  const [inputText, setInputText] = useState<string>("");
  const [originalArray, setOriginalArray] = useState<T[]>([]);
  const [groupedObject, setGroupedObject] = useState<object | null>(null);
  const [keys, setKeys] = useState<string[]>([]);
  const [selectedKey, setSelectedKey] = useState<K | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const parseInput = (input: string): T[] => {
    try {
      const parsedArray = JSON.parse(input);
      if (!Array.isArray(parsedArray)) {
        throw new Error("Input is not a valid JSON array.");
      }
      return parsedArray as T[];
    } catch {
      throw new Error("Failed to parse input as a JSON array.");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedArray = parseInput(text);
        setOriginalArray(parsedArray);
        setInputText(JSON.stringify(parsedArray, null, 2));
        if (parsedArray.length > 0 && typeof parsedArray[0] === "object")
          setKeys(Object.keys(parsedArray[0]));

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
      const array = inputText ? parseInput(inputText) : originalArray;
      if (!selectedKey) {
        throw new Error("Please select a key to group by.");
      }

      const startTime = Date.now();
      const result = groupByKeyObjects<T, K>(array, selectedKey);
      const endTime = Date.now();

      setGroupedObject(result);
      setProcessingTime(endTime - startTime);
      setErrorMessage(null);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("An unknown error occurred.");
      }
      setGroupedObject(null);
    }
  };

  const copyToClipboard = () => {
    if (groupedObject) {
      const textToCopy = JSON.stringify(groupedObject, null, 2);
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
          placeholder="Enter an array of objects (e.g., [{ name: 'Jonas', age: 29 }])"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            try {
              const parsedArray = parseInput(e.target.value);
              setOriginalArray(parsedArray);
              if (
                parsedArray.length > 0 &&
                typeof parsedArray[0] === "object"
              ) {
                setKeys(Object.keys(parsedArray[0])); // Update keys dynamically
              }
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

        <div className="dropdown-container">
          <h3>Select Key to Group By:</h3>
          <select
            className="function-dropdown"
            value={(selectedKey as string | number | undefined) || ""}
            onChange={(e) => setSelectedKey(e.target.value as K)}
          >
            <option value="" disabled>
              Select a key
            </option>
            {keys.map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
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
          <div>Number of objects in the array: {originalArray.length}</div>
          {processingTime !== null && (
            <div>
              Processing Time:{" "}
              <span className="highlighted-value">{processingTime} ms</span>
            </div>
          )}
        </div>
      </div>

      {/* Original Array Section */}
      <div className="array-section original-array-section">
        <h3>Original Array</h3>
        <pre>{JSON.stringify(originalArray, null, 2)}</pre>
      </div>

      {/* Grouped Object Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>

        <h3>Grouped Object</h3>

        <pre>
          {groupedObject
            ? JSON.stringify(groupedObject, null, 2)
            : "No output generated"}
        </pre>
      </div>
    </div>
  );
};

export default GroupByKeyObjectsComponent;
