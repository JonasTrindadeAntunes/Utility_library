import React, { useState, useRef } from "react";
import { commonElements } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ArrayElement = { [key: string]: any } | string | number;

const CommonElementsComponent: React.FC = () => {
  const [inputText1, setInputText1] = useState<string>("");
  const [inputText2, setInputText2] = useState<string>("");
  const [originalArray1, setOriginalArray1] = useState<ArrayElement[]>([]);
  const [originalArray2, setOriginalArray2] = useState<ArrayElement[]>([]);
  const [output, setOutput] = useState<ArrayElement[]>([]);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [numberOfCommonElements, setNumberOfCommonElements] = useState<
    number | null
  >(null);
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);

  const handleFileUpload1 = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      const parsedArray: ArrayElement[] = JSON.parse(text);
      if (Array.isArray(parsedArray)) {
        setOriginalArray1(parsedArray);
      } else {
        console.error("Uploaded file for Array 1 is not a valid JSON array.");
      }
    }
  };

  const handleFileUpload2 = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      const parsedArray: ArrayElement[] = JSON.parse(text);
      if (Array.isArray(parsedArray)) {
        setOriginalArray2(parsedArray);
      } else {
        console.error("Uploaded file for Array 2 is not a valid JSON array.");
      }
    }
  };

  const handleRun = () => {
    try {
      const arrayX: ArrayElement[] = inputText1
        ? JSON.parse(inputText1)
        : originalArray1;
      const arrayY: ArrayElement[] = inputText2
        ? JSON.parse(inputText2)
        : originalArray2;

      if (!Array.isArray(arrayX) || !Array.isArray(arrayY)) {
        throw new Error("Both inputs must be valid JSON arrays.");
      }

      setOriginalArray1(arrayX);
      setOriginalArray2(arrayY);

      const startTime = Date.now();
      const result = commonElements(arrayX, arrayY, caseSensitive);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setNumberOfCommonElements(result.length);

      setOutput(result);
    } catch (error) {
      setOutput([]);
      console.error("Error:", error);
    }
  };

  const copyToClipboard = () => {
    const textToCopy = JSON.stringify(output, null, 2);
    navigator.clipboard.writeText(textToCopy).then(
      () => {
        alert("Copied to clipboard!");
      },
      (err) => {
        console.error("Failed to copy: ", err);
      }
    );
  };

  const getLineCount1 = () => {
    try {
      const array = inputText1 ? JSON.parse(inputText1) : originalArray1;
      if (!Array.isArray(array)) return 0;
      return array.length;
    } catch {
      return 0;
    }
  };

  const getLineCount2 = () => {
    try {
      const array = inputText2 ? JSON.parse(inputText2) : originalArray2;
      if (!Array.isArray(array)) return 0;
      return array.length;
    } catch {
      return 0;
    }
  };

  const isHighlighted = (element: ArrayElement): boolean => {
    return output.some(
      (commonElement) =>
        JSON.stringify(commonElement) === JSON.stringify(element)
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
          placeholder="Enter the first array (e.g., [1, 2, 3])"
          value={inputText1}
          onChange={(e) => setInputText1(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef1}
          onChange={handleFileUpload1}
        />
        <textarea
          className="function-textarea"
          placeholder="Enter the second array (e.g., [2, 3, 4])"
          value={inputText2}
          onChange={(e) => setInputText2(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef2}
          onChange={handleFileUpload2}
        />
        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
          </label>
          <div className="case-sensitive-status">
            Case Sensitive: {caseSensitive ? "True" : "False"}
          </div>
        </div>
        <button className="function-button" onClick={handleRun}>
          Run
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>Number of entries in original array 1: {getLineCount1()}</div>
          <div>Number of entries in original array 2: {getLineCount2()}</div>
          <div>Number of common elements: {numberOfCommonElements}</div>
          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Original Arrays Section */}
      <div className="array-section original-array-section">
        <h3>Original Array 1</h3>
        <pre>
          {originalArray1.map((item, index) => (
            <div
              key={index}
              className={isHighlighted(item) ? "highlighted" : ""}
              style={{ display: "block" }}
            >
              {JSON.stringify(item, null, 2)}
            </div>
          ))}
        </pre>
      </div>
      <div className="array-section original-array-section">
        <h3>Original Array 2</h3>
        <pre>
          {originalArray2.map((item, index) => (
            <div
              key={index}
              className={isHighlighted(item) ? "highlighted" : ""}
              style={{ display: "block" }}
            >
              {JSON.stringify(item, null, 2)}
            </div>
          ))}
        </pre>
      </div>

      {/* Result Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>

        <h3>Common Elements</h3>

        <pre>
          {output.map((item, index) => (
            <div key={index}>{JSON.stringify(item, null, 2)}</div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export default CommonElementsComponent;
