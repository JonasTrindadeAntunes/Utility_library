import React, { useState, useRef } from "react";
import { splitArrayByKeyValue } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const SplitArrayByKeyValueComponent = <
  T,
  K extends keyof T,
>(): React.ReactElement => {
  const [inputText, setInputText] = useState<string>("");
  const [originalArray, setOriginalArray] = useState<Array<T>>([]);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [keyToCheck, setKeyToCheck] = useState<string>("");
  const [valueToCheck, setValueToCheck] = useState<string>("");
  const [groupedOutput, setGroupedOutput] = useState<Record<string, Array<T>>>(
    {}
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const parseInput = (input: string): Array<T> => {
    try {
      const parsedArray: Array<T> = JSON.parse(input);
      if (!Array.isArray(parsedArray)) {
        throw new Error("Input is not a valid JSON array.");
      }
      return parsedArray;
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
      const array = inputText ? parseInput(inputText) : originalArray;

      if (!keyToCheck) {
        throw new Error("Please specify a key to check for duplicates.");
      }

      const startTime = Date.now();
      const result = splitArrayByKeyValue<T, K, T[K]>(
        array,
        keyToCheck as K,
        valueToCheck as T[K]
      );
      const endTime = Date.now();

      const adaptedResult: Record<string, T[]> = {};
      result.forEach((group, index) => {
        adaptedResult[`Group by value  ${index + 1}`] = group;
      });

      setOriginalArray(array);
      setGroupedOutput(adaptedResult);
      setProcessingTime(endTime - startTime);
    } catch (error) {
      if (error instanceof Error) console.error(error.message);
      else console.error("An unknown error occurred.");

      setGroupedOutput({});
    }
  };

  const copyToClipboard = () => {
    const textToCopy = JSON.stringify(groupedOutput, null, 2);
    navigator.clipboard.writeText(textToCopy).then(
      () => alert("Copied to clipboard!"),
      (err) => console.error("Failed to copy: ", err)
    );
  };

  const getLineCount = (array: Array<T>): number => array.length;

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
          placeholder="Enter a JSON array of objects (e.g., [{ id: 1, name: 'A' }, { id: 2, name: 'B' }])"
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
        <input
          type="text"
          className="function-text-input"
          placeholder="Enter the key (e.g., 'id')"
          value={keyToCheck}
          onChange={(e) => setKeyToCheck(e.target.value)}
        />
        <input
          type="text"
          className="function-text-input"
          placeholder="Enter the value (e.g., '123456')"
          value={valueToCheck}
          onChange={(e) => setValueToCheck(e.target.value)}
        />

        <button className="function-button" onClick={handleRun}>
          Run
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>
            Number of entries in original array: {getLineCount(originalArray)}
          </div>
          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Original Array Section */}
      <div className="array-section original-array-section">
        <h3>Original Array</h3>
        <pre>
          {originalArray.map((item, index) => (
            <div key={index} style={{ display: "block" }}>
              {JSON.stringify(item, null, 2)}
            </div>
          ))}
        </pre>
      </div>

      {/* Output Array Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Output Array (Duplicates Removed)</h3>

        <pre>{JSON.stringify(groupedOutput, null, 2)}</pre>
      </div>
    </div>
  );
};

export default SplitArrayByKeyValueComponent;
