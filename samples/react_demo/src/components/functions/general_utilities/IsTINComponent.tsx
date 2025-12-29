import React, { useState, useRef } from "react";
import { isTIN } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const IsTINComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [fileData, setFileData] = useState<string | null>(null);
  const [originalData, setOriginalData] = useState<string | null>(null);
  const [output, setOutput] = useState<string>("");

  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      const array = JSON.parse(text);
      if (!Array.isArray(array)) {
        throw new Error("File content must be a valid JSON array.");
      }
      const jsonString = JSON.stringify(array);
      setFileData(jsonString);
      setOriginalData(jsonString);
    }
  };

  const handleRun = () => {
    const dataToValidate = fileData || inputText;
    try {
      const array = JSON.parse(dataToValidate);
      if (!Array.isArray(array)) {
        throw new Error("Input must be an array.");
      }
      setOriginalData(dataToValidate);

      const startTime = Date.now();

      const results = array.map((tin) => ({
        tinNumber: tin.tinNumber,
        countryCode: tin.countryCode,
        isValid: isTIN(tin.tinNumber, tin.countryCode),
      }));

      const endTime = Date.now();
      const timeTaken = endTime - startTime;
      setProcessingTime(timeTaken);
      setOutput(JSON.stringify(results, null, 2));

      const outputText = results
        .map(
          (result) =>
            `${result.countryCode} ${result.tinNumber}: ${result.isValid ? "✅ Valid" : "❌ Invalid"}`
        )
        .join("\n");

      setOutput(outputText);

      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      setOutput(
        "❌ Error: " +
          (error instanceof Error ? error.message : "An unknown error occurred")
      );
    }
  };

  const getLineCount = () => {
    const data = originalData;
    try {
      const array = JSON.parse(data || "");
      if (!Array.isArray(array)) return 0;

      return array.length;
    } catch {
      return 0;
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
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Go Back
        </button>
        <textarea
          className="function-textarea"
          placeholder="Enter TIN's separated by new lines ( one per line)"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <input
          type="file"
          className="function-file-input"
          accept=".txt"
          ref={fileInputRef} // Attach the ref to the file input
          onChange={handleFileUpload}
        />

        <button className="function-button" onClick={handleRun}>
          Run
        </button>

        <div className="statistics-box">
          <h3>Statistics</h3>
          <div>Number of entries: {getLineCount()}</div>

          {processingTime !== null && (
            <div>Processing Time: {processingTime} ms</div>
          )}
        </div>
      </div>

      {/* Original Section */}
      <div className="array-section original-array-section">
        <h3>Original TIN Numbers</h3>
        <pre>
          {originalData
            ? JSON.stringify(JSON.parse(originalData), null, 2)
            : ""}
        </pre>
      </div>

      {/* OutPut Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>TIN Numbers Checked</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default IsTINComponent;
