# **Benchmark**

This project benchmarks the performance, latency, and memory usage of multiple functions, examples are: `stringToTitleCase` and `alternativeTitleCase`. The benchmark evaluates the functions using small, medium, and large datasets.

---

## **Installation**

1. Clone the repository:

   ```bash
   git clone https://github.com/your-repo/benchmark-project.git
   cd benchmark-project
   ```

2. Install dependencies:

   ```bash
   npm install benchmark @jonasantunes/utility_lib_miew
   ```

3. Ensure Node.js is installed on your system. Use version `>=14.0.0`.

4. Enable garbage collection for accurate memory usage analysis by running Node.js with the `--expose-gc` flag.

---

## **Commands**

### **Run the Benchmark**

To execute the benchmark and view the results:

```bash
node --expose-gc name_benchmark.js
```

To execute all benchmarks and view the results:

```bash
node runAllBenchmarks.js
```

---

## **What Happens During Execution**

1. **Benchmark Results**:

   - Measures the operations per second (Ops/sec) for each function and dataset size.
   - Identifies the fastest function for each dataset size.

2. **Latency Analysis**:

   - Measures the time taken (in milliseconds) for each function to process the dataset.
   - Highlights the function with the lowest latency.

3. **Memory Usage Analysis**:

   - Evaluates memory consumption (RSS, Heap Total, Heap Used, External) for each function and dataset size.
   - Displays the memory allocated during execution.

4. **Comparison Between Functions**:
   - Compares memory usage for each metric and dataset size.
   - Highlights the function with better memory efficiency or marks them as "Both Equal."

---

## **Output Example**

### **Benchmark Results**

```
┌──────────────────────────────────────┬────────────┬──────────────────────┬──────────┬─────────┐
│ Name                                 │ Ops/sec    │ Margin of Error (%)  │ Samples  │ Fastest │
├──────────────────────────────────────┼────────────┼──────────────────────┼──────────┼─────────┤
│ stringToTitleCase - Small Data       │ 10000.00   │ 0.50                 │ 50       │ ✅      │
│ stringToTitleCase - Medium Data      │ 5000.00    │ 0.75                 │ 50       │         │
│ stringToTitleCase - Large Data       │ 1000.00    │ 1.00                 │ 50       │         │
│ alternativeTitleCase - Small Data    │ 9500.00    │ 0.60                 │ 50       │         │
│ alternativeTitleCase - Medium Data   │ 4800.00    │ 0.80                 │ 50       │         │
│ alternativeTitleCase - Large Data    │ 900.00     │ 1.20                 │ 50       │         │
└──────────────────────────────────────┴────────────┴──────────────────────┴──────────┴─────────┘
```

### **Latency Analysis**

```
┌──────────────────────────────────────┬────────────┬─────────┐
│ Name                                 │ Latency    │ Best    │
├──────────────────────────────────────┼────────────┼─────────┤
│ stringToTitleCase - Small Data       │ 0.500      │ ✅      │
│ stringToTitleCase - Medium Data      │ 1.000      │ ✅      │
│ stringToTitleCase - Large Data       │ 5.000      │ ✅      │
│ alternativeTitleCase - Small Data    │ 0.600      │         │
│ alternativeTitleCase - Medium Data   │ 1.200      │         │
│ alternativeTitleCase - Large Data    │ 6.000      │         │
└──────────────────────────────────────┴────────────┴─────────┘
```

### **Memory Usage Analysis**

```
┌───────────────────────────┬──────────────┬───────────────┬───────────────┬────────────────┐
│ Function                  │ DataSize     │ Metric        │ Before (MB)   │ After (MB)     │
├───────────────────────────┼──────────────┼───────────────┼───────────────┼────────────────┤
│ stringToTitleCase         │ Small Data   │ RSS           │ 84.9900       │ 85.1800        │
│ stringToTitleCase         │ Small Data   │ Heap Total    │ 48.9000       │ 49.0300        │
│ stringToTitleCase         │ Small Data   │ Heap Used     │ 13.9000       │ 14.4200        │
│ stringToTitleCase         │ Small Data   │ External      │ 1.5500        │ 1.5500         │
│ alternativeTitleCase      │ Small Data   │ RSS           │ 85.1800       │ 85.5000        │
│ alternativeTitleCase      │ Small Data   │ Heap Total    │ 49.0300       │ 49.5000        │
│ alternativeTitleCase      │ Small Data   │ Heap Used     │ 14.4200       │ 15.0000        │
│ alternativeTitleCase      │ Small Data   │ External      │ 1.5500        │ 1.5500         │
│ ...                       │ ...          │ ...           │ ...           │ ...            │
└───────────────────────────┴──────────────┴───────────────┴───────────────┴────────────────┘
```

### **Comparison Between Functions**

```
┌──────────────┬──────────────┬──────────────────────────────┐
│ DataSize     │ Metric       │ Comparison                   │
├──────────────┼──────────────┼──────────────────────────────┤
│ Small Data   │ RSS          │ stringToTitleCase ✅         │
│ Small Data   │ Heap Total   │ stringToTitleCase ✅         │
│ Small Data   │ Heap Used    │ stringToTitleCase ✅         │
│ Small Data   │ External     │ Both Equal                   │
│ Medium Data  │ RSS          │ alternativeTitleCase ✅      │
│ Medium Data  │ Heap Total   │ Both Equal                   │
│ Medium Data  │ Heap Used    │ alternativeTitleCase ✅      │
│ Medium Data  │ External     │ Both Equal                   │
│ Large Data   │ RSS          │ stringToTitleCase ✅         │
│ Large Data   │ Heap Total   │ stringToTitleCase ✅         │
│ Large Data   │ Heap Used    │ stringToTitleCase ✅         │
│ Large Data   │ External     │ Both Equal                   │
└──────────────┴──────────────┴──────────────────────────────┘
```

---

## **Interpretation of Results**

### **1. Benchmark Results**

- The benchmark results display the operations per second (Ops/sec) for each function and dataset size.
- The function with the highest Ops/sec is marked as the fastest (✅).
- This indicates which function performs better in terms of raw execution speed.

### **2. Latency Analysis**

- The latency analysis shows the time taken (in milliseconds) for each function to process the dataset.
- The function with the lowest latency for each dataset size is marked as the best (✅).
- This helps identify which function is more efficient in terms of execution time.

### **3. Memory Usage Analysis**

- The memory usage analysis provides insights into the memory consumption (in MB) for each function and dataset size.
- Metrics include:
  - **RSS (Resident Set Size)**: Total memory allocated for the process.
  - **Heap Total**: Total memory allocated for the JavaScript heap.
  - **Heap Used**: Memory actually used by JavaScript objects.
  - **External**: Memory used by external resources (e.g., buffers).
- The 'Difference (MB)' column highlights the memory allocated during the function's execution.

### **4. Comparison Between Functions**

- The comparison table evaluates memory usage differences for each metric (RSS, Heap Total, Heap Used, External) and dataset size (Small, Medium, Large).
- If both functions have the same memory usage, it is marked as "Both Equal."
- Otherwise, the function with lower memory usage is marked as the better one (✅).

---
