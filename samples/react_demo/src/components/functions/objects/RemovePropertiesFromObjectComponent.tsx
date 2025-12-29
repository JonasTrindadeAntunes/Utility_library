import React, { useState, useRef } from "react";
import {
  nestedKeys,
  removePropertiesFromObject,
} from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const RemovePropertiesFromObjectComponent = <
  T extends object,
  K extends keyof T,
>(): React.ReactElement => {
  const [inputText, setInputText] = useState<string>("");
  const [keys, setKeys] = useState<K[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<Set<K>>(new Set());
  const [outputObject, setOutputObject] = useState<object | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedObject = parseInput(text);
        setInputText(JSON.stringify(parsedObject, null, 2));
        setKeys(nestedKeys(parsedObject));
      } catch (error) {
        if (error instanceof Error) console.log(error.message);
        else console.log("An unknown error occurred.");

        setKeys([]);
      }
    }
  };

  const handleRun = () => {
    try {
      const obj = parseInput(inputText);

      const startTime = Date.now();
      // Use removePropertiesFromObject as described in objects.ts
      // Accepts array or set of keys, and nested flag
      const result = removePropertiesFromObject<T, K>(
        { ...obj }, // avoid mutating original
        Array.from(selectedKeys),
        nested
      );
      const endTime = Date.now();

      setOutputObject(result);
      setProcessingTime(endTime - startTime);
    } catch (error) {
      if (error instanceof Error) console.log(error.message);
      else console.log("An unknown error occurred.");
      setOutputObject(null);
    }
  };

  const toggleKeySelection = (key: K) => {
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
          placeholder="Enter a JSON object (e.g., { name: Jonas, age: 29 })"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            try {
              const parsedObject = parseInput(e.target.value);
              setKeys(nestedKeys(parsedObject));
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
          <label>
            <input
              type="checkbox"
              checked={nested}
              onChange={(e) => setNested(e.target.checked)}
            />
            Remove from nested objects also
          </label>
        </div>

        <div className="checkbox-container">
          <h3>Select Keys to Remove:</h3>
          <ul className="key-list">
            {keys.map((key) => (
              <li key={String(key)} className="key-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedKeys.has(key)}
                    onChange={() => toggleKeySelection(key)}
                  />
                  {String(key)}
                </label>
              </li>
            ))}
          </ul>
        </div>

        <button className="function-button" onClick={handleRun}>
          Remove Properties
        </button>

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
        <h3>Output Object</h3>
        <pre>
          {outputObject
            ? JSON.stringify(outputObject, null, 2)
            : "No output generated"}
        </pre>
      </div>
    </div>
  );
};

export default RemovePropertiesFromObjectComponent;
