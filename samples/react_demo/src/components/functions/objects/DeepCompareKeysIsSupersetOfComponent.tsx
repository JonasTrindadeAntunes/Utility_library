import React, { useState, useRef } from "react";
import { deepCompareKeysIsSupersetOf } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const DeepCompareKeysIsSupersetOfComponent: React.FC = () => {
  const [inputText1, setInputText1] = useState<string>("");
  const [inputText2, setInputText2] = useState<string>("");
  const [duplicates, setDuplicates] = useState<boolean>(false);
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);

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

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setInput: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedObject = parseInput(text);
        setInput(JSON.stringify(parsedObject, null, 2));
      } catch (error) {
        if (error instanceof Error) console.error(error.message);
        else console.error("An unknown error occurred.");
      }
    }
  };

  const handleRun = () => {
    try {
      const obj1 = parseInput(inputText1);
      const obj2 = parseInput(inputText2);

      const startTime = Date.now();
      const result = deepCompareKeysIsSupersetOf(obj1, obj2, duplicates);
      const endTime = Date.now();

      setOutput(
        result
          ? "True: The first object is a superset of the second."
          : "False: The first object is NOT a superset of the second."
      );
      setProcessingTime(endTime - startTime);
    } catch (error) {
      if (error instanceof Error) setOutput(`Error: ${error.message}`);
      else setOutput("An unknown error occurred.");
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
          placeholder="Enter first JSON object (potential superset)"
          value={inputText1}
          onChange={(e) => setInputText1(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef1}
          onChange={(e) => handleFileUpload(e, setInputText1)}
        />

        <textarea
          className="function-textarea"
          placeholder="Enter second JSON object (potential subset)"
          value={inputText2}
          onChange={(e) => setInputText2(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef2}
          onChange={(e) => handleFileUpload(e, setInputText2)}
        />

        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={duplicates}
              onChange={() => setDuplicates((d) => !d)}
            />
            Allow Duplicates
          </label>
        </div>

        <button className="function-button" onClick={handleRun}>
          Is Superset Of?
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

      {/* Original Section */}
      <div className="array-section original-array-section">
        <h3>First Object (Superset?)</h3>
        <pre>{inputText1}</pre>
      </div>
      <div className="array-section original-array-section">
        <h3>Second Object (Subset?)</h3>
        <pre>{inputText2}</pre>
      </div>

      {/* Result Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Superset Result</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default DeepCompareKeysIsSupersetOfComponent;
