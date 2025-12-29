const fs = require("fs");
const path = require("path");
const Benchmark = require("benchmark");
const {
  removePropertiesFromObject,
} = require("@jonasantunes/utility_lib_miew");
const lodash = require("lodash");

console.log(
  "\n ================== UTILITY_LIB_MIEW VS LODASH ================== \n"
);

// From utility_lib implementation for comparison
function primaryRemovePropertiesFromObject(obj) {
  return removePropertiesFromObject(
    obj,
    new Set("Emissão", "AderirDébitoDiretoFatura", "Adicionar grupos")
  );
}

// Alternative implementation for comparison
function alternativeRemovePropertiesFromObject(obj) {
  return lodash.omit(obj, [
    "Emissão",
    "AderirDébitoDiretoFatura",
    "Adicionar grupos",
  ]);
}

// Read test data from .txt files and parse as arrays
const smallTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "smallObject.txt"), "utf8")
);

const mediumTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "mediumObject.txt"), "utf8")
);

const largeTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "largeObject.txt"), "utf8")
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
  .add("removePropertiesFromObject - Small Data", function () {
    primaryRemovePropertiesFromObject(smallTestData);
  })
  .add("removePropertiesFromObject - Medium Data", function () {
    primaryRemovePropertiesFromObject(mediumTestData);
  })
  .add("removePropertiesFromObject - Large Data", function () {
    primaryRemovePropertiesFromObject(largeTestData);
  })
  .add("alternativeRemovePropertiesFromObject - Small Data", function () {
    alternativeRemovePropertiesFromObject(smallTestData);
  })
  .add("alternativeRemovePropertiesFromObject - Medium Data", function () {
    alternativeRemovePropertiesFromObject(mediumTestData);
  })
  .add("alternativeRemovePropertiesFromObject - Large Data", function () {
    alternativeRemovePropertiesFromObject(largeTestData);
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
        Name: "removePropertiesFromObject - Small Data",
        Latency: measureLatency(
          primaryRemovePropertiesFromObject,
          smallTestData
        ).toFixed(3),
      },
      {
        Name: "removePropertiesFromObject - Medium Data",
        Latency: measureLatency(
          primaryRemovePropertiesFromObject,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "removePropertiesFromObject - Large Data",
        Latency: measureLatency(
          primaryRemovePropertiesFromObject,
          largeTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeRemovePropertiesFromObject - Small Data",
        Latency: measureLatency(
          alternativeRemovePropertiesFromObject,
          smallTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeRemovePropertiesFromObject - Medium Data",
        Latency: measureLatency(
          alternativeRemovePropertiesFromObject,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeRemovePropertiesFromObject - Large Data",
        Latency: measureLatency(
          alternativeRemovePropertiesFromObject,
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
      // Measure memory usage for removePropertiesFromObject
      if (global.gc) global.gc(); // Force garbage collection
      let memoryBefore = process.memoryUsage();
      primaryRemovePropertiesFromObject(data);
      let memoryAfter = process.memoryUsage();
      const removePropertiesFromObjectMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "removePropertiesFromObject",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removePropertiesFromObjectMemory.RSS /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "removePropertiesFromObject",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removePropertiesFromObjectMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "removePropertiesFromObject",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removePropertiesFromObjectMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "removePropertiesFromObject",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          removePropertiesFromObjectMemory.External /
          1024 /
          1024
        ).toFixed(4),
      });

      // Measure memory usage for alternativeRemovePropertiesFromObject
      if (global.gc) global.gc(); // Force garbage collection
      memoryBefore = process.memoryUsage();
      alternativeRemovePropertiesFromObject(data);
      memoryAfter = process.memoryUsage();
      const alternativeRemovePropertiesFromObjectMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "alternativeRemovePropertiesFromObject",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemovePropertiesFromObjectMemory.RSS /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemovePropertiesFromObject",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemovePropertiesFromObjectMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemovePropertiesFromObject",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemovePropertiesFromObjectMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeRemovePropertiesFromObject",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeRemovePropertiesFromObjectMemory.External /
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
        const removePropertiesFromObjectDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "removePropertiesFromObject" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );
        const alternativeRemovePropertiesFromObjectDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "alternativeRemovePropertiesFromObject" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );

        let comparison;
        if (
          removePropertiesFromObjectDiff ===
          alternativeRemovePropertiesFromObjectDiff
        ) {
          comparison = "Both Equal";
        } else if (
          removePropertiesFromObjectDiff <
          alternativeRemovePropertiesFromObjectDiff
        ) {
          comparison = "removePropertiesFromObject ✅";
        } else {
          comparison = "alternativeRemovePropertiesFromObject ✅";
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
