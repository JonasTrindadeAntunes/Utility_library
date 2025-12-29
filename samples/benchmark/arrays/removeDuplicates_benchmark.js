const fs = require("fs");
const path = require("path");
const Benchmark = require("benchmark");
const { removeDuplicates } = require("@jonasantunes/utility_lib_miew");
const lodash = require("lodash");

console.log(
  "\n ================== UTILITY_LIB_MIEW VS LODASH ================== \n"
);

// From utility_lib implementation for comparison
function primaryRemoveDuplicates(arr) {
  return removeDuplicates(arr);
}

function isValidArray(...arrays) {
  return arrays.every((array) => Array.isArray(array) && array.length > 0);
}

function isValidPrimitive(item) {
  return typeof item !== "object" || item === null;
}

function isValidObject(obj) {
  return typeof obj === "object" && obj !== null;
}

function handlePrimitives(item, caseSensitive) {
  return !caseSensitive && typeof item === "string"
    ? item.toLowerCase()
    : String(item);
}

function handleObjects(item, caseSensitive) {
  // Sort keys to ensure consistent order, {a: 1, b: 2} is the same as {b: 2, a: 1}
  const keys = Object.keys(item).sort();

  const values = keys.map((key) => {
    const value = item[key];

    // For each key-value pair, return a string representation of the key and value
    if (typeof value === "string")
      return caseSensitive
        ? key + ":" + value
        : key + ":" + value.toLowerCase();

    if (typeof value === "object" && value !== null)
      return key + ":" + handleObjects(value, caseSensitive);

    return key + ":" + String(value);
  });

  // Returns a string on format key-value pairs ["a:1","b:2"]
  return JSON.stringify(values);
}

// Alternative implementation for comparison
function alternativeRemoveDuplicates(arr) {
  if (!isValidArray(arr)) return [];

  return lodash.uniqBy(arr, (item) => {
    if (isValidPrimitive(item)) return handlePrimitives(item, false);
    if (isValidObject(item)) return handleObjects(item, false);
    return undefined;
  });
}

// Read test data from .txt files and parse as arrays
const smallTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "smallRemoveDuplicates.txt"), "utf8")
);

const mediumTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "mediumRemoveDuplicates.txt"), "utf8")
);

const largeTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "largeRemoveDuplicates.txt"), "utf8")
);

// Helper to measure latency
function measureLatency(fn, data) {
  const start = process.hrtime.bigint(); // High-resolution time
  fn(data);
  const end = process.hrtime.bigint();
  return Number(end - start) / 1e6; // Convert nanoseconds to milliseconds
}

// Benchmark suite
const suite = new Benchmark.Suite();

suite
  .add("removeDuplicates - Small Data", function () {
    primaryRemoveDuplicates(smallTestData);
  })
  .add("removeDuplicates - Medium Data", function () {
    primaryRemoveDuplicates(mediumTestData);
  })
  .add("removeDuplicates - Large Data", function () {
    primaryRemoveDuplicates(largeTestData);
  })
  .add("alternativeRemoveDuplicates - Small Data", function () {
    alternativeRemoveDuplicates(smallTestData);
  })
  .add("alternativeRemoveDuplicates - Medium Data", function () {
    alternativeRemoveDuplicates(mediumTestData);
  })
  .add("alternativeRemoveDuplicates - Large Data", function () {
    alternativeRemoveDuplicates(largeTestData);
  })
  .on("cycle", function (event) {
    console.log(String(event.target));
  })
  .on("complete", function () {
    console.log("\nBenchmark Results:");
    const fastest = this.filter("fastest").map("name")[0]; // Get the fastest function
    const benchmarkResults = this.map((benchmark) => ({
      Name: benchmark.name,
      "Ops/sec": benchmark.hz.toFixed(2),
      "Margin of Error (%)": benchmark.stats.rme.toFixed(2),
      Samples: benchmark.stats.sample.length,
      Fastest: benchmark.name === fastest ? "✅" : "❌", // Mark the fastest function
    }));
    console.table(benchmarkResults);

    console.log("\nLatency Analysis (in milliseconds):");
    const latencyResults = [
      {
        Name: "removeDuplicates - Small Data",
        Latency: measureLatency(primaryRemoveDuplicates, smallTestData).toFixed(
          3
        ),
      },
      {
        Name: "removeDuplicates - Medium Data",
        Latency: measureLatency(
          primaryRemoveDuplicates,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "removeDuplicates - Large Data",
        Latency: measureLatency(primaryRemoveDuplicates, largeTestData).toFixed(
          3
        ),
      },
      {
        Name: "alternativeRemoveDuplicates - Small Data",
        Latency: measureLatency(
          alternativeRemoveDuplicates,
          smallTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeRemoveDuplicates - Medium Data",
        Latency: measureLatency(
          alternativeRemoveDuplicates,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeRemoveDuplicates - Large Data",
        Latency: measureLatency(
          alternativeRemoveDuplicates,
          largeTestData
        ).toFixed(3),
      },
    ];

    // Find the best latency for each dataset size
    const bestLatency = {
      "Small Data": Math.min(
        ...latencyResults
          .filter((r) => r.Name.includes("Small Data"))
          .map((r) => parseFloat(r.Latency))
      ),
      "Medium Data": Math.min(
        ...latencyResults
          .filter((r) => r.Name.includes("Medium Data"))
          .map((r) => parseFloat(r.Latency))
      ),
      "Large Data": Math.min(
        ...latencyResults
          .filter((r) => r.Name.includes("Large Data"))
          .map((r) => parseFloat(r.Latency))
      ),
    };

    // Add a "Best" column to the table
    latencyResults.forEach((result) => {
      const datasetSize = result.Name.includes("Small Data")
        ? "Small Data"
        : result.Name.includes("Medium Data")
          ? "Medium Data"
          : "Large Data";

      result.Best =
        parseFloat(result.Latency) === bestLatency[datasetSize] ? "✅" : "❌";
    });

    console.table(latencyResults);

    console.log("\nMemory Usage Analysis:");
    const memoryUsageResults = [];
    const testDataSizes = [
      { name: "Small Data", data: smallTestData },
      { name: "Medium Data", data: mediumTestData },
      { name: "Large Data", data: largeTestData },
    ];

    testDataSizes.forEach(({ name, data }) => {
      // Measure memory usage for removeDuplicates
      if (global.gc) global.gc(); // Force garbage collection
      let memoryBefore = process.memoryUsage();
      primaryRemoveDuplicates(data);
      let memoryAfter = process.memoryUsage();
      const removeDuplicatesMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "removeDuplicates",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (removeDuplicatesMemory.RSS / 1024 / 1024).toFixed(
          4
        ),
      });
      memoryUsageResults.push({
        Function: "removeDuplicates",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removeDuplicatesMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "removeDuplicates",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removeDuplicatesMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "removeDuplicates",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removeDuplicatesMemory.External /
          1024 /
          1024
        ).toFixed(4),
      });

      // Measure memory usage for alternativeRemoveDuplicates
      if (global.gc) global.gc(); // Force garbage collection
      memoryBefore = process.memoryUsage();
      alternativeRemoveDuplicates(data);
      memoryAfter = process.memoryUsage();
      const alternativeRemoveDuplicatesMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "alternativeRemoveDuplicates",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemoveDuplicatesMemory.RSS /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemoveDuplicates",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemoveDuplicatesMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemoveDuplicates",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemoveDuplicatesMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemoveDuplicates",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemoveDuplicatesMemory.External /
          1024 /
          1024
        ).toFixed(4),
      });
    });

    console.table(memoryUsageResults);

    // Add a comparison column for the difference between the two functions for each dataset size
    const comparisonResults = [];
    const metrics = ["RSS", "Heap Total", "Heap Used", "External"];
    const dataSizes = ["Small Data", "Medium Data", "Large Data"];

    dataSizes.forEach((dataSize) => {
      metrics.forEach((metric) => {
        const removeDuplicatesDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "removeDuplicates" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );
        const alternativeRemoveDuplicatesDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "alternativeRemoveDuplicates" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );

        let comparison;
        if (removeDuplicatesDiff === alternativeRemoveDuplicatesDiff) {
          comparison = "Both Equal";
        } else if (removeDuplicatesDiff < alternativeRemoveDuplicatesDiff) {
          comparison = "removeDuplicates ✅";
        } else {
          comparison = "alternativeRemoveDuplicates ✅";
        }

        comparisonResults.push({
          DataSize: dataSize,
          Metric: metric,
          Comparison: comparison,
        });
      });
    });

    console.log("\nComparison Between Functions:");
    console.table(comparisonResults);

    // Interpretation of the Benchmark Results
    console.log("\nInterpretation of Results:");

    console.log("\n1. Benchmark Results:");
    console.log(
      "The benchmark results display the operations per second (Ops/sec) for each function and dataset size.\n" +
        "- The function with the highest Ops/sec is marked as the fastest (✅).\n" +
        "- This indicates which function performs better in terms of raw execution speed."
    );

    console.log("\n2. Latency Analysis:");
    console.log(
      "The latency analysis shows the time taken (in milliseconds) for each function to process the dataset.\n" +
        "- The function with the lowest latency for each dataset size is marked as the best (✅).\n" +
        "- This helps identify which function is more efficient in terms of execution time."
    );

    console.log("\n3. Memory Usage Analysis:");
    console.log(
      "The memory usage analysis provides insights into the memory consumption (in MB) for each function and dataset size.\n" +
        "- Metrics include:\n" +
        "  * RSS (Resident Set Size): Total memory allocated for the process.\n" +
        "  * Heap Total: Total memory allocated for the JavaScript heap.\n" +
        "  * Heap Used: Memory actually used by JavaScript objects.\n" +
        "  * External: Memory used by external resources (e.g., buffers).\n" +
        "- The 'Difference (MB)' column highlights the memory allocated during the function's execution."
    );

    console.log("\n4. Comparison Between Functions:");
    console.log(
      "The comparison table evaluates memory usage differences for each metric (RSS, Heap Total, Heap Used, External)\n" +
        "and dataset size (Small, Medium, Large):\n" +
        "- If both functions have the same memory usage, it is marked as 'Both Equal'.\n" +
        "- Otherwise, the function with lower memory usage is marked as the better one (✅)."
    );
  })
  .run({ async: true });
