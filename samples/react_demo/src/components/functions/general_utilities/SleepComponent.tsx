import React, { useState } from "react";
import { sleep } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const SleepComponent: React.FC = () => {
  const [inputMs, setInputMs] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [output, setOutput] = useState<string>("");

  const handleSleep = async () => {
    try {
      const ms = Number(inputMs);
      if (isNaN(ms) || ms < 0) {
        setOutput("Please enter a valid number of milliseconds.");
        return;
      }
      const startTime = Date.now();
      const result = await sleep(ms);
      const endTime = Date.now();
      setProcessingTime(endTime - startTime);
      setOutput(`Slept for ${ms} ms. Result: ${result}`);
    } catch (error) {
      if (error instanceof Error) setOutput(`Error: ${error.message}`);
      else setOutput("Unknown error occurred.");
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
      <div className="input-section">
        <button
          className="go-back-button"
          onClick={() => (window.location.href = "/")}
        >
          Go Back
        </button>

        <div className="checkbox-container">
          <label>
            Milliseconds to sleep:
            <input
              type="number"
              value={inputMs}
              min={0}
              onChange={(e) => setInputMs(e.target.value)}
              placeholder="e.g., 1000"
            />
          </label>
        </div>

        <button className="function-button" onClick={handleSleep}>
          Sleep
        </button>
        <div className="statistics-box">
          <h3>Statistics</h3>
          {processingTime !== null && (
            <div>
              Actual Time Slept:{" "}
              <span className="highlighted-value">{processingTime} ms</span>
            </div>
          )}
        </div>
      </div>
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

export default SleepComponent;
