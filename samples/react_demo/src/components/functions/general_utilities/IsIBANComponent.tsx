import React, { useState, useRef } from "react";
import { isIBAN } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const IsIBANComponent: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [fileData, setFileData] = useState<string | null>(null);
  const [output, setOutput] = useState<string>("");
  const [processingTime, setProcessingTime] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setFileData(text);
    }
  };

  const handleRun = () => {
    const dataToValidate = fileData || inputText;
    try {
      const ibanList = dataToValidate
        .split("\n")
        .map((iban) => iban.trim())
        .filter((iban) => iban.length > 0);

      const startTime = Date.now();

      const results = ibanList.map((iban) => ({
        iban,
        isValid: isIBAN(iban),
      }));

      const endTime = Date.now();
      const timeTaken = endTime - startTime;
      setProcessingTime(timeTaken);

      // Format the results for display
      const outputText = results
        .map(
          (result) =>
            `${result.iban}: ${result.isValid ? "✅ Valid" : "❌ Invalid"}`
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
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Go Back
        </button>
        <textarea
          className="function-textarea"
          placeholder="Enter IBANs separated by new lines (DE89370400440532013000 one per line)"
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
        <h3>Original IBANS</h3>
        <pre>{fileData || inputText}</pre>
      </div>

      {/* OutPut Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>IBANS Checked</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default IsIBANComponent;
