(function (root) {
  "use strict";

  function byArrival(a, b) {
    return a.arrival - b.arrival || a.pid - b.pid;
  }

  function fcfs(processes) {
    const segments = [];
    let time = 0;

    for (const { pid, arrival, burst } of [...processes].sort(byArrival)) {
      const start = Math.max(time, arrival);
      time = start + burst;
      segments.push({ pid, start, end: time });
    }
    return segments;
  }

  function sjf(processes) {
    const pending = [...processes];
    const segments = [];
    let time = 0;

    while (pending.length) {
      const ready = pending.filter((p) => p.arrival <= time);
      if (!ready.length) {
        time = Math.min(...pending.map((p) => p.arrival));
        continue;
      }
      const next = ready.reduce((best, p) => (p.burst < best.burst ? p : best));
      segments.push({ pid: next.pid, start: time, end: time + next.burst });
      time += next.burst;
      pending.splice(pending.indexOf(next), 1);
    }
    return segments;
  }

  function roundRobin(processes, quantum) {
    const arrivals = [...processes].sort(byArrival).map((p) => ({ ...p, remaining: p.burst }));
    const queue = [];
    const segments = [];
    let time = 0;

    const admit = () => {
      while (arrivals.length && arrivals[0].arrival <= time) queue.push(arrivals.shift());
    };

    admit();
    while (queue.length || arrivals.length) {
      if (!queue.length) {
        time = arrivals[0].arrival;
        admit();
      }
      const current = queue.shift();
      const slice = Math.min(current.remaining, quantum);
      segments.push({ pid: current.pid, start: time, end: time + slice });
      time += slice;
      current.remaining -= slice;
      admit();
      if (current.remaining > 0) queue.push(current);
    }
    return segments;
  }

  function averages(processes, segments) {
    const totals = { waiting: 0, turnaround: 0, response: 0 };

    for (const { pid, arrival, burst } of processes) {
      const own = segments.filter((s) => s.pid === pid);
      const turnaround = own[own.length - 1].end - arrival;
      totals.turnaround += turnaround;
      totals.waiting += turnaround - burst;
      totals.response += own[0].start - arrival;
    }
    for (const key of Object.keys(totals)) totals[key] /= processes.length;
    return totals;
  }

  function schedule(algorithm, processes, quantum = 2) {
    const run = { fcfs, sjf, rr: roundRobin }[algorithm];
    const segments = run(processes, quantum);
    return { segments, averages: averages(processes, segments) };
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { schedule };
  else root.schedule = schedule;
})(typeof self !== "undefined" ? self : this);
