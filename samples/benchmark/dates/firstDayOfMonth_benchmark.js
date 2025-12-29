const fs = require("fs");
const path = require("path");
const Benchmark = require("benchmark");
const { firstDayOfMonth } = require("@jonasantunes/utility_lib_miew");
const date_fns = require("date-fns");

console.log(
  "\n ================== UTILITY_LIB_MIEW VS DATE-FNS ================== \n"
);

// From utility_lib implementation for comparison
function primaryFirstDayOfMonth(dates) {
  for (const date of dates) firstDayOfMonth(new Date(date));
}

// Alternative implementation for comparison
function alternativeFirstDayOfMonth(dates) {
  for (const date of dates) date_fns.startOfMonth(new Date(date));
}

// Read test data from .txt files
const smallTestData = fs
  .readFileSync(path.join(__dirname, "smallFirstDayOfMonth.txt"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const mediumTestData = fs
  .readFileSync(path.join(__dirname, "mediumFirstDayOfMonth.txt"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

const largeTestData = fs
  .readFileSync(path.join(__dirname, "largeFirstDayOfMonth.txt"), "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line.length > 0);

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
  .add("firstDayOfMonth - Small Data", function () {
    primaryFirstDayOfMonth(smallTestData);
  })
  .add("firstDayOfMonth - Medium Data", function () {
    primaryFirstDayOfMonth(mediumTestData);
  })
  .add("firstDayOfMonth - Large Data", function () {
    primaryFirstDayOfMonth(largeTestData);
  })
  .add("alternativeFirstDayOfMonth - Small Data", function () {
    alternativeFirstDayOfMonth(smallTestData);
  })
  .add("alternativeFirstDayOfMonth - Medium Data", function () {
    alternativeFirstDayOfMonth(mediumTestData);
  })
  .add("alternativeFirstDayOfMonth - Large Data", function () {
    alternativeFirstDayOfMonth(largeTestData);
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
        Name: "firstDayOfMonth - Small Data",
        Latency: measureLatency(primaryFirstDayOfMonth, smallTestData).toFixed(
          3
        ),
      },
      {
        Name: "firstDayOfMonth - Medium Data",
        Latency: measureLatency(primaryFirstDayOfMonth, mediumTestData).toFixed(
          3
        ),
      },
      {
        Name: "firstDayOfMonth - Large Data",
        Latency: measureLatency(primaryFirstDayOfMonth, largeTestData).toFixed(
          3
        ),
      },
      {
        Name: "alternativeFirstDayOfMonth - Small Data",
        Latency: measureLatency(
          alternativeFirstDayOfMonth,
          smallTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeFirstDayOfMonth - Medium Data",
        Latency: measureLatency(
          alternativeFirstDayOfMonth,
          mediumTestData
        ).toFixed(3),
      },
      {
        Name: "alternativeFirstDayOfMonth - Large Data",
        Latency: measureLatency(
          alternativeFirstDayOfMonth,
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
      // Measure memory usage for firstDayOfMonth
      if (global.gc) global.gc(); // Force garbage collection
      memoryBefore = process.memoryUsage();
      primaryFirstDayOfMonth(data);
      memoryAfter = process.memoryUsage();
      const firstDayOfMonthMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "firstDayOfMonth",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (firstDayOfMonthMemory.RSS / 1024 / 1024).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "firstDayOfMonth",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          firstDayOfMonthMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "firstDayOfMonth",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          firstDayOfMonthMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "firstDayOfMonth",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          firstDayOfMonthMemory.External /
          1024 /
          1024
        ).toFixed(4),
      });

      // Measure memory usage for alternativeFirstDayOfMonth
      if (global.gc) global.gc(); // Force garbage collection
      memoryBefore = process.memoryUsage();
      alternativeFirstDayOfMonth(data);
      memoryAfter = process.memoryUsage();
      const alternativeFirstDayOfMonthMemory = {
        RSS: memoryAfter.rss - memoryBefore.rss,
        HeapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
        HeapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
        External: memoryAfter.external - memoryBefore.external,
      };
      memoryUsageResults.push({
        Function: "alternativeFirstDayOfMonth",
        DataSize: name,
        Metric: "RSS",
        "Before (MB)": (memoryBefore.rss / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.rss / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeFirstDayOfMonthMemory.RSS /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeFirstDayOfMonth",
        DataSize: name,
        Metric: "Heap Total",
        "Before (MB)": (memoryBefore.heapTotal / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapTotal / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeFirstDayOfMonthMemory.HeapTotal /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeFirstDayOfMonth",
        DataSize: name,
        Metric: "Heap Used",
        "Before (MB)": (memoryBefore.heapUsed / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.heapUsed / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeFirstDayOfMonthMemory.HeapUsed /
          1024 /
          1024
        ).toFixed(4),
      });
      memoryUsageResults.push({
        Function: "alternativeFirstDayOfMonth",
        DataSize: name,
        Metric: "External",
        "Before (MB)": (memoryBefore.external / 1024 / 1024).toFixed(4),
        "After (MB)": (memoryAfter.external / 1024 / 1024).toFixed(4),
        "Difference (MB)": (
          alternativeFirstDayOfMonthMemory.External /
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
        const firstDayOfMonthDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "firstDayOfMonth" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );
        const alternativeFirstDayOfMonthDiff = parseFloat(
          memoryUsageResults.find(
            (result) =>
              result.Function === "alternativeFirstDayOfMonth" &&
              result.DataSize === dataSize &&
              result.Metric === metric
          )["Difference (MB)"]
        );

        let comparison;
        if (firstDayOfMonthDiff === alternativeFirstDayOfMonthDiff) {
          comparison = "Both Equal";
        } else if (firstDayOfMonthDiff < alternativeFirstDayOfMonthDiff) {
          comparison = "firstDayOfMonth ✅";
        } else {
          comparison = "alternativeFirstDayOfMonth ✅";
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
