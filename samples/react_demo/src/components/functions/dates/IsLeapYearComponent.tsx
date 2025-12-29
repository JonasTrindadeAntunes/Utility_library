import React, { useState, useRef } from "react";
import { isLeapYear } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const IsLeapYearComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [output, setOutput] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileData, setFileData] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setFileData(text.trim());
    }
  };

  const processInput = (data: string): string[] => {
    return data
      .split("\n")
      .map((string) => string.trim())
      .filter((string) => string.length > 0);
  };

  const handleCheckLeapYear = () => {
    const years = fileData || inputText;
    try {
      const stringList = processInput(years);

      const startTime = Date.now();
      const results = stringList.map((year) => {
        const isLeapyear = isLeapYear(year) ? true : false;
        return `${year}, ${isLeapyear}`;
      });

      const endTime = Date.now();
      setProcessingTime(endTime - startTime);
      setOutput(results.join("\n"));
    } catch (error) {
      if (error instanceof Error) console.error(error.message);
      else console.error("An unknown error occurred.");
    }
  };

  const getLineCount = () => {
    const data = fileData || inputText;
    return data
      ? data.split("\n").filter((line) => line.trim().length > 0).length
      : 0;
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
          placeholder="Enter years (one per line)"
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

        <button className="function-button" onClick={handleCheckLeapYear}>
          Check Leap Year
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          {processingTime !== null && (
            <div>
              Processing Time:{" "}
              <span className="highlighted-value">{processingTime} ms</span>
            </div>
          )}

          <div className="line-count-box">
            Number of entries: {getLineCount()}
          </div>
        </div>
      </div>

      {/* Original Section */}
      <div className="array-section original-array-section">
        <h3>Input</h3>
        <pre>{fileData || inputText}</pre>
      </div>

      {/* Result Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Output</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default IsLeapYearComponent;
