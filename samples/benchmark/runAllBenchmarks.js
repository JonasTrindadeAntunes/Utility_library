const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const benchmarksDir = __dirname;
const logsDir = path.join(benchmarksDir, "logs");

// Ensure the logs directory exists
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

// Recursively find all *_benchmark.js files in subfolders
function findBenchmarkFiles(dir) {
  let results = [];

  const list = fs.readdirSync(dir);

  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat && stat.isDirectory())
      results = results.concat(findBenchmarkFiles(filePath));
    else if (file.endsWith("_benchmark.js")) results.push(filePath);
  });

  return results;
}

const benchmarkFiles = findBenchmarkFiles(benchmarksDir).filter(
  (file) => !file.endsWith("runAllBenchmarks.js")
);

console.log("Found benchmark files:", benchmarkFiles);

// Function to run a single benchmark and save its output to a log file in logs/ (mirroring structure)
const runBenchmark = (file) => {
  return new Promise((resolve, reject) => {
    const relPath = path.relative(benchmarksDir, file);
    const logSubDir = path.dirname(relPath); // Get the directory part (e.g., dates, arrays, objects)
    const logDirPath = path.join(logsDir, logSubDir); // Create the corresponding directory inside logs/

    if (!fs.existsSync(logDirPath))
      fs.mkdirSync(logDirPath, { recursive: true });

    const logFileName = path.basename(file) + ".log";
    const logFilePath = path.join(logDirPath, logFileName);

    console.log(`Running benchmark: ${file}`);

    exec(`node --expose-gc "${file}"`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error running ${file}:`, error.message);
        fs.writeFileSync(logFilePath, `Error: ${error.message}\n`);
        return reject(error);
      }

      if (stderr) {
        console.error(`Error output from ${file}:`, stderr);
        fs.writeFileSync(logFilePath, `Error Output: ${stderr}\n`);
        return reject(new Error(stderr));
      }

      fs.writeFileSync(logFilePath, stdout); // Save the output to a log file in logs/ with mirrored structure

      console.log(`Output from ${file} saved to ${logFilePath}`);

      resolve(stdout);
    });
  });
};

// Run all benchmarks in parallel
Promise.all(benchmarkFiles.map(runBenchmark))
  .then(() => {
    console.log("All benchmarks completed successfully.");
  })
  .catch((error) => {
    console.error("One or more benchmarks failed:", error.message);
  });

/*
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

// Correct the path to the folder containing benchmark files
const benchmarksDir = path.join(__dirname); // This points to the current directory where the script is located

// Find all benchmark.js files in the directory
const benchmarkFiles = fs
  .readdirSync(benchmarksDir)
  .filter((file) => file.endsWith("_benchmark.js"));

console.log("Found benchmark files:", benchmarkFiles);

// Function to run a single benchmark and save its output to a log file
const runBenchmark = (file) => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(benchmarksDir, file);
    const logFilePath = path.join(benchmarksDir, `${file}.log`);
    console.log(`Running benchmark: ${file}`);

    exec(`node --expose-gc ${filePath}`, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error running ${file}:`, error.message);
        fs.writeFileSync(logFilePath, `Error: ${error.message}\n`);
        return reject(error);
      }
      if (stderr) {
        console.error(`Error output from ${file}:`, stderr);
        fs.writeFileSync(logFilePath, `Error Output: ${stderr}\n`);
        return reject(new Error(stderr));
      }

      // Save the output to a log file
      fs.writeFileSync(logFilePath, stdout);
      console.log(`Output from ${file} saved to ${logFilePath}`);
      resolve(stdout);
    });
  });
};

// Run all benchmarks in parallel
Promise.all(benchmarkFiles.map(runBenchmark))
  .then(() => {
    console.log("All benchmarks completed successfully.");
  })
  .catch((error) => {
    console.error("One or more benchmarks failed:", error.message);
  });

*/
