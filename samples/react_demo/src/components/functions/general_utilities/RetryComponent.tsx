import React, { useState } from "react";
import { retry } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const RetryComponent: React.FC = () => {
  const [functionBody, setFunctionBody] = useState<string>("");
  const [functionName, setFunctionName] = useState<string>("");
  const [argsText, setArgsText] = useState<string>("");
  const [maxRetries, setMaxRetries] = useState<number>(0);
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const [output, setOutput] = useState<string>("");

  const runRetry = async () => {
    try {
      if (!functionName.trim()) {
        setOutput("Please provide the function name.");
        return;
      }
      const userFunc = new Function(
        `${functionBody}; return ${functionName};`
      )();
      const args = JSON.parse(argsText);
      const startTime = Date.now();
      const { result, attempt } = await retry(userFunc, args, maxRetries);
      const endTime = Date.now();

      setProcessingTime(endTime - startTime);
      setOutput(`Result: ${JSON.stringify(result)}\nAttempts: ${attempt}`);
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

        <textarea
          className="function-textarea"
          rows={7}
          value={functionBody}
          onChange={(e) => setFunctionBody(e.target.value)}
          placeholder="Paste your async function here"
        />
        <label>
          Function Name:
          <input
            type="text"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
            placeholder="e.g., callAPI"
          />
        </label>
        <label>
          Arguments:
          <input
            type="text"
            value={argsText}
            onChange={(e) => setArgsText(e.target.value)}
            placeholder="['arguments']"
          />
        </label>
        <label>
          Max Retries:
          <input
            type="number"
            value={maxRetries}
            min={1}
            onChange={(e) => setMaxRetries(Number(e.target.value))}
          />
        </label>
        <button className="function-button" onClick={runRetry}>
          Run Retry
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

export default RetryComponent;
