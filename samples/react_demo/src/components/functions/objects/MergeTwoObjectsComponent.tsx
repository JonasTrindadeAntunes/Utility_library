import React, { useState, useRef } from "react";
import { mergeTwoObjects } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const MergeTwoObjectsComponent: React.FC = () => {
  const [inputText1, setInputText1] = useState<string>(""); // State for the first object input
  const [inputText2, setInputText2] = useState<string>(""); // State for the second object input
  const [outputObject, setOutputObject] = useState<object | boolean>(); // State for the merged object
  const [processingTime, setProcessingTime] = useState<number | null>(null); // State for processing time
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // State for error messages
  const fileInputRef1 = useRef<HTMLInputElement | null>(null); // Ref for the first file input
  const fileInputRef2 = useRef<HTMLInputElement | null>(null); // Ref for the second file input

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
    setInputText: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedObject = parseInput(text);
        setInputText(JSON.stringify(parsedObject, null, 2));
        setErrorMessage(null); // Clear any previous error messages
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
      const obj1 = parseInput(inputText1);
      const obj2 = parseInput(inputText2);

      const startTime = Date.now();
      const result = mergeTwoObjects(obj1, obj2);
      const endTime = Date.now();

      setOutputObject(result);
      setProcessingTime(endTime - startTime);
      setErrorMessage(null); // Clear any previous error messages
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("An unknown error occurred.");
      }
      setOutputObject(false);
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
          placeholder="Enter the first JSON object"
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
          placeholder="Enter the second JSON object"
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
          Merge Objects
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

      {/* Input Objects Section */}
      <div className="array-section original-array-section">
        <h3>First Object</h3>
        <pre>{inputText1}</pre>
        <h3>Second Object</h3>
        <pre>{inputText2}</pre>
      </div>

      {/* Output Object Section */}
      <div className="array-section result-section">
        <div className="result-header">
          <h3>Merged Object</h3>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </div>
        <pre>
          {outputObject
            ? JSON.stringify(outputObject, null, 2)
            : "No output generated"}
        </pre>
      </div>
    </div>
  );
};

export default MergeTwoObjectsComponent;
