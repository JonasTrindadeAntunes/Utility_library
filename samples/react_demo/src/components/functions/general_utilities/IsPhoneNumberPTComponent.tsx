import React, { useState, useRef } from "react";
import { isPhoneNumberPT } from "@jonasantunes/utility_lib_miew";
import "../FunctionComponent.css";

const IsPhoneNumberPTComponent: React.FC = () => {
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
      const phoneNumberList = dataToValidate
        .split("\n")
        .map((phoneNumber) => phoneNumber.trim())
        .filter((phoneNumber) => phoneNumber.length > 0);
      const startTime = Date.now();

      const results = phoneNumberList.map((phoneNumber) => ({
        phoneNumber,
        isValid: isPhoneNumberPT(phoneNumber),
      }));

      const endTime = Date.now();
      const timeTaken = endTime - startTime;
      setProcessingTime(timeTaken);

      const outputText = results
        .map(
          (result) =>
            `${result.phoneNumber}: ${result.isValid ? "✅ Valid" : "❌ Invalid"}`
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
            window.location.href = "/"; // Navigate to the main page
          }}
        >
          Go Back
        </button>
        <textarea
          className="function-textarea"
          placeholder="Enter phone numbers separated by new lines (+351 912 345 678 one per line)"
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
        <h3>Original Phone Numbers</h3>
        <pre>{fileData || inputText}</pre>
      </div>

      {/* OutPut Section */}
      <div className="array-section result-section">
        <h1>
          <button className="copy-button" onClick={copyToClipboard}>
            Copy
          </button>
        </h1>
        <h3>Phone Numbers Checked</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default IsPhoneNumberPTComponent;
