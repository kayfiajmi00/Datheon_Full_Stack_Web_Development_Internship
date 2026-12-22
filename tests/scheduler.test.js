const test = require("node:test");
const assert = require("node:assert/strict");
const { schedule } = require("../scheduler.js");

// Expected values are the output of src/scheduler.c in OS-Resource-Manager-Simulator.
const staggered = [
  { pid: 1, arrival: 0, burst: 5 },
  { pid: 2, arrival: 1, burst: 8 },
  { pid: 3, arrival: 2, burst: 3 },
];
const withIdleTime = [
  { pid: 1, arrival: 4, burst: 2 },
  { pid: 2, arrival: 9, burst: 4 },
  { pid: 3, arrival: 0, burst: 3 },
];

const cases = [
  ["fcfs", staggered, 2, "1:5 2:13 3:16", [5, 10.33, 5]],
  ["sjf", staggered, 2, "1:5 3:8 2:16", [3.33, 8.67, 3.33]],
  ["rr", staggered, 2, "1:2 2:4 3:6 1:8 2:10 3:11 1:12 2:14 2:16", [6.67, 12, 1]],
  ["rr", staggered, 3, "1:3 2:6 3:9 1:11 2:14 2:16", [5.67, 11, 2]],
  ["fcfs", withIdleTime, 2, "3:3 1:6 2:13", [0, 3, 0]],
  ["sjf", withIdleTime, 2, "3:3 1:6 2:13", [0, 3, 0]],
  ["rr", withIdleTime, 2, "3:2 3:3 1:6 2:11 2:13", [0, 3, 0]],
  ["rr", withIdleTime, 3, "3:3 1:6 2:12 2:13", [0, 3, 0]],
];

for (const [algorithm, processes, quantum, order, [waiting, turnaround, response]] of cases) {
  const name = processes === staggered ? "staggered arrivals" : "idle CPU";
  test(`${algorithm}, quantum ${quantum}, ${name}`, () => {
    const result = schedule(algorithm, processes, quantum);
    assert.equal(result.segments.map((s) => `${s.pid}:${s.end}`).join(" "), order);
    assert.equal(result.averages.waiting.toFixed(2), waiting.toFixed(2));
    assert.equal(result.averages.turnaround.toFixed(2), turnaround.toFixed(2));
    assert.equal(result.averages.response.toFixed(2), response.toFixed(2));
  });
}
