import React, { useState, useRef } from "react";
import { arrayDifference } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css"; // Import shared styles

const ArrayDifferenceComponent = <T,>(): React.ReactElement => {
  const [inputText1, setInputText1] = useState<string>("");
  const [inputText2, setInputText2] = useState<string>("");
  const [originalArray1, setOriginalArray1] = useState<Array<T>>([]);
  const [originalArray2, setOriginalArray2] = useState<Array<T>>([]);
  const [output, setOutput] = useState<Array<T>>([]);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const [withDuplicates, setWithDuplicates] = useState<boolean>(false);
  const [arrayDifferenceLength, setArrayDifferenceLength] = useState<
    number | null
  >(null);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);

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

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setArray: React.Dispatch<React.SetStateAction<Array<T>>>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const parsedArray = parseInput(text);
        setArray(parsedArray);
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
      const arrayX = inputText1 ? parseInput(inputText1) : originalArray1;
      const arrayY = inputText2 ? parseInput(inputText2) : originalArray2;

      const startTime = Date.now();
      const result = arrayDifference(
        arrayX,
        arrayY,
        caseSensitive,
        withDuplicates
      );
      const endTime = Date.now();

      setOriginalArray1(arrayX);
      setOriginalArray2(arrayY);
      setOutput(result);
      setArrayDifferenceLength(result.length);
      setProcessingTime(endTime - startTime);
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("An unknown error occurred.");
      }
    }
  };

  const copyToClipboard = () => {
    const textToCopy = JSON.stringify(output, null, 2);
    navigator.clipboard.writeText(textToCopy).then(
      () => alert("Copied to clipboard!"),
      (err) => console.error("Failed to copy: ", err)
    );
  };

  const getLineCount = (array: Array<T>): number => array.length;

  const isHighlighted = (element: T): boolean =>
    output.some(
      (commonElement) =>
        JSON.stringify(commonElement) === JSON.stringify(element)
    );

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
          onChange={(e) => handleFileUpload(e, setOriginalArray1)}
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
          onChange={(e) => handleFileUpload(e, setOriginalArray2)}
        />
        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
            />
            Case Sensitive
          </label>
          <label>
            <input
              type="checkbox"
              checked={withDuplicates}
              onChange={(e) => setWithDuplicates(e.target.checked)}
            />
            With Duplicates
          </label>
        </div>
        <button className="function-button" onClick={handleRun}>
          Run
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>
            Number of entries in original array 1:{" "}
            {getLineCount(originalArray1)}
          </div>
          <div>
            Number of entries in original array 2:{" "}
            {getLineCount(originalArray2)}
          </div>
          <div>
            Number of elements in array difference: {arrayDifferenceLength}
          </div>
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
            <div key={index}>{JSON.stringify(item, null, 2)}</div>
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

        <h3>Array Difference</h3>

        <pre>
          {output.map((item, index) => (
            <div key={index}>{JSON.stringify(item, null, 2)}</div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export default ArrayDifferenceComponent;
