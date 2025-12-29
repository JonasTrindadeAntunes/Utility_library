import React, { useState, useRef } from "react";
import { differenceBetweenDates } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const DifferenceBetweenDatesComponent: React.FC = () => {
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

  const processInput = (data: string): [string, string][] => {
    return data
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => {
        const [date1, date2] = line.split(",").map((date) => date.trim());
        return [date1, date2];
      });
  };

  const handleCalculateDifference = () => {
    const data = fileData || inputText;
    try {
      const datePairs = processInput(data);

      const startTime = Date.now();
      const results = datePairs.map(([date1, date2]) => {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diff = differenceBetweenDates(d1, d2);
        return `${date1},${date2},${diff}`;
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
          placeholder="Enter date pairs (e.g., 2025-04-01, 2025-04-05) one per line"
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
        <button className="function-button" onClick={handleCalculateDifference}>
          Calculate Difference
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

export default DifferenceBetweenDatesComponent;
