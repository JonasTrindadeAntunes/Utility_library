import React, { useState, useRef } from "react";
import { addToDate } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const AddToDateComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [output, setOutput] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileData, setFileData] = useState<string | null>(null);
  const [seconds, setSeconds] = useState<number>(0);
  const [minutes, setMinutes] = useState<number>(0);
  const [hours, setHours] = useState<number>(0);
  const [days, setDays] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [years, setYears] = useState<number>(0);
  const [useUTC, setUseUTC] = useState<boolean>(false);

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
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  };

  const handleAddToDate = () => {
    const data = fileData || inputText;
    try {
      const dates = processInput(data);

      const startTime = Date.now();
      const results = dates.map((date) => {
        const parsedDate = new Date(date);
        const newDate = addToDate(
          parsedDate,
          seconds,
          minutes,
          hours,
          days,
          months,
          years,
          useUTC
        );
        return newDate instanceof Date && useUTC
          ? `${newDate.toISOString()}`
          : `${newDate.toString()}`;
      });
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(results.join("\n"));
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error("An unknown error occurred.");
      }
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
          placeholder="Enter dates (one per line, e.g., 2025-04-01)"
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

        <div className="checkbox-container">
          <label>
            Seconds to Add:
            <input
              type="number"
              value={seconds}
              onChange={(e) => setSeconds(Number(e.target.value))}
            />
          </label>
          <label>
            Minutes to Add:
            <input
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
            />
          </label>
          <label>
            Hours to Add:
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="checkbox-container">
          <label>
            Days to Add:
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
          </label>
          <label>
            Months to Add:
            <input
              type="number"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
            />
          </label>
          <label>
            Years to Add:
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="checkbox-container">
          <label>
            <input
              type="checkbox"
              checked={useUTC}
              onChange={(e) => setUseUTC(e.target.checked)}
            />
            Use UTC
          </label>
        </div>

        <button className="function-button" onClick={handleAddToDate}>
          Add to Date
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

export default AddToDateComponent;
