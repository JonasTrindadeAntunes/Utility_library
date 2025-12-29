const fs = require("fs");
const path = require("path");
const Benchmark = require("benchmark");
const { deepCompare } = require("@jonasantunes/utility_lib_miew");
const lodash = require("lodash");

console.log(
  "\n ================== UTILITY_LIB_MIEW VS LODASH ================== \n"
);

// From utility_lib implementation for comparison
function primaryDeepCompare(obj, obj1) {
  return deepCompare(obj, obj1);
}

// Alternative implementation for comparison
function alternativeDeepCompare(obj, obj1) {
  return lodash.isEqual(obj, obj1);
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

const extraLargeTestData = JSON.parse(
  fs.readFileSync(path.join(__dirname, "extraLargeObject.txt"), "utf8")
);

// Helper to measure latency
function measureLatency(fn, arg1, arg2) {
  const start = process.hrtime.bigint(); // High-resolution time
  fn(arg1, arg2);
  const end = process.hrtime.bigint();
  return Number(end - start) / 1e6; // Convert nanoseconds to milliseconds
}

// Benchmark suite
const suite = new Benchmark.Suite();

suite
  .add("deepCompare - Small Data", function () {
    primaryDeepCompare(smallTestData, mediumTestData);
  })
  .add("deepCompare - Medium Data", function () {
    primaryDeepCompare(mediumTestData, largeTestData);
  })
  .add("deepCompare - Large Data", function () {
    primaryDeepCompare(largeTestData, extraLargeTestData);
  })
  .add("alternativeDeepCompare - Small Data", function () {
    alternativeDeepCompare(smallTestData, mediumTestData);
  })
  .add("alternativeDeepCompare - Medium Data", function () {
    alternativeDeepCompare(mediumTestData, largeTestData);
  })
  .add("alternativeDeepCompare - Large Data", function () {
    alternativeDeepCompare(largeTestData, extraLargeTestData);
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
        Name: "deepCompare - Small Data",
        Latency: measureLatency(
          deepCompare,
          smallTestData,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "deepCompare - Medium Data",
        Latency: measureLatency(
          deepCompare,
          mediumTestData,
          largeTestData
        ).toFixed(3),
      },
      {
        Name: "deepCompare - Large Data",
        Latency: measureLatency(
          deepCompare,
          largeTestData,
          extraLargeTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeDeepCompare - Small Data",
        Latency: measureLatency(
          alternativeDeepCompare,
          smallTestData,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeDeepCompare - Medium Data",
        Latency: measureLatency(
          alternativeDeepCompare,
          mediumTestData,
          largeTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeDeepCompare - Large Data",
        Latency: measureLatency(
          alternativeDeepCompare,
          largeTestData,
          extraLargeTestData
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
      { name: "Small Data", data1: smallTestData, data2: mediumTestData },
      { name: "Medium Data", data1: mediumTestData, data2: largeTestData },
      { name: "Large Data", data1: largeTestData, data2: extraLargeTestData },
    ];

    testDataSizes.forEach(({ name, data1, data2 }) => {
      // Measure memory usage for deepCompare
      if (global.gc) global.gc(); // Force garbage collection
      let memoryBefore = process.memoryUsage();
      primaryDeepCompare(data1, data2);
      let memoryAfter = process.memoryUsage();
      const deepCompareMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "deepCompare",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (deepCompareMemory.RSS / 1024 / 1024).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "deepCompare",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (deepCompareMemory.HeapTotal / 1024 / 1024).toFixed(
          4
        ),
      });
      memoryUsageResults.push({
        Function: "deepCompare",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (deepCompareMemory.HeapUsed / 1024 / 1024).toFixed(
          4
        ),
      });
      memoryUsageResults.push({
        Function: "deepCompare",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (deepCompareMemory.External / 1024 / 1024).toFixed(
          4
        ),
      });

      // Measure memory usage for alternativeDeepCompare
      if (global.gc) global.gc(); // Force garbage collection
      memoryBefore = process.memoryUsage();
      alternativeDeepCompare(data1, data2);
      memoryAfter = process.memoryUsage();
      const alternativeDeepCompareMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "alternativeDeepCompare",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeDeepCompareMemory.RSS /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeDeepCompare",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeDeepCompareMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeDeepCompare",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeDeepCompareMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeDeepCompare",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeDeepCompareMemory.External /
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
        const deepCompareDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "deepCompare" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );
        const alternativeDeepCompareDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "alternativeDeepCompare" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );

        let comparison;
        if (deepCompareDiff === alternativeDeepCompareDiff) {
          comparison = "Both Equal";
        } else if (deepCompareDiff < alternativeDeepCompareDiff) {
          comparison = "deepCompare ✅";
        } else {
          comparison = "alternativeDeepCompare ✅";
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
