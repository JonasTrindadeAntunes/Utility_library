import React, { useState, useRef } from "react";
import { deepCompare } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const DeepCompareComponent: React.FC = () => {
  const [inputText1, setInputText1] = useState<string>("");
  const [inputText2, setInputText2] = useState<string>("");
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);

  const parseInput = (input: string): object => {
    try {
      return JSON.parse(input);
    } catch {
      throw new Error("Failed to parse input as a JSON value.");
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setInput: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setInput(text);
    }
  };

  const handleRun = () => {
    try {
      const obj1 = parseInput(inputText1);
      const obj2 = parseInput(inputText2);

      const startTime = Date.now();
      const result = deepCompare(obj1, obj2);
      const endTime = Date.now();

      setOutput(
        result
          ? "True: The objects are deeply equal."
          : "False: The objects are NOT deeply equal."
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
          placeholder="Enter first JSON value"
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
          placeholder="Enter second JSON value"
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

        <button className="function-button" onClick={handleRun}>
          Deep Compare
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
        <h3>First Value</h3>
        <pre>{inputText1}</pre>
      </div>
      <div className="array-section original-array-section">
        <h3>Second Value</h3>
        <pre>{inputText2}</pre>
      </div>

      {/* Result Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Deep Compare</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default DeepCompareComponent;
