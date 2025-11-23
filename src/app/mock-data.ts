/**
 * mock-data.ts
 * Fully synthetic, realistic large mock dataset (Pretty formatted)
 *
 * Exports:
 *  - SENSOR_NODES        (200 items)
 *  - DEVICE_LOGS         (150 items)
 *  - EDGE_INFERENCE_DATA (600 items)
 *  - WEEKLY_INCIDENTS    (16 weeks -> 112 entries)
 *
 * Note: generation is deterministic-ish using inline math based on index,
 * so there's no external randomness functions declared at top.
 */

import {
  DeviceLog,
  EdgeInferenceData,
  SensorNode,
  WeeklyIncident,
} from "./types";

/* --------------------------------------------------------------------------
 * SENSOR_NODES (200 nodes)
 * - types: Gas (MQ-4/MQ-7), Seismic, Dust (PM), Temperature, Vitals, Vibration
 * - locations: sectors 7A/7B/7C/8A/8B/9A/9B and Miner IDs
 * - statuses: active | warning | offline
 * - val is a human-friendly string appropriate to the sensor type
 * -------------------------------------------------------------------------*/
export const SENSOR_NODES: SensorNode[] = Array.from(
  { length: 200 },
  (_, idx) => {
    const idNum = 101 + idx; // N-101 ... N-300
    const id = `N-${idNum}`;

    // rotate through a type pool
    const typePool = [
      "Gas (MQ-4)",
      "Gas (MQ-7)",
      "Seismic",
      "Dust (PM)",
      "Temperature",
      "Vitals",
      "Vibration",
    ];
    const type = typePool[idx % typePool.length];

    // location pool: sectors and miner tags
    const sectorPool = [
      "Sector 7A",
      "Sector 7B",
      "Sector 7C",
      "Sector 8A",
      "Sector 8B",
      "Sector 9A",
      "Sector 9B",
    ];
    // occasionally assign to a miner (every 17th)
    const loc =
      idx % 17 === 0
        ? `Miner #${20 + (idx % 80)}`
        : sectorPool[idx % sectorPool.length];

    // battery: some systematic variation so we have warnings/offline
    const batteryBase = 30 + ((idx * 37) % 71); // 30..100-ish
    const battery = Math.min(
      100,
      Math.max(0, batteryBase - Math.floor((idx % 13) * 0.5)),
    );

    // reading/value per type with small deterministic "noise"
    const noise = ((idx * 73) % 97) / 100; // 0..0.96
    let val = "N/A";

    if (type.startsWith("Gas (MQ-4)")) {
      // methane percentage: nominal 0.5% ± noise
      const v = (0.3 + (idx % 11) * 0.02 + noise * 0.15).toFixed(2);
      val = `${v}%`;
    } else if (type.startsWith("Gas (MQ-7)")) {
      // CO ppm reading or error if battery low
      if (battery < 5) val = "ERR";
      else {
        const v = Math.round(5 + (idx % 9) * 3 + noise * 6);
        val = `${v}ppm`;
      }
    } else if (type === "Seismic") {
      const v = (0.02 + (idx % 7) * 0.01 + noise * 0.05).toFixed(2);
      val = `${v}g`;
    } else if (type === "Dust (PM)") {
      const v = Math.round(10 + (idx % 20) * 2 + noise * 50);
      val = `${v}µg`;
    } else if (type === "Temperature") {
      const v = (18 + (idx % 10) * 0.6 + noise * 3).toFixed(1);
      val = `${v}°C`;
    } else if (type === "Vitals") {
      const v = 60 + ((idx % 40) + Math.floor(noise * 15));
      val = `${v}bpm`;
    } else if (type === "Vibration") {
      const v = (0.1 + (idx % 8) * 0.15 + noise * 0.6).toFixed(2);
      val = `${v}g`;
    }

    // status: determine from battery and reading anomalies
    let status: SensorNode["status"] = "active";
    // offline if battery 0 or specific pattern
    if (battery <= 0 || idx % 73 === 0) status = "offline";
    // warning if battery low or reading suspicious
    else if (
      battery < 25 ||
      ((type === "Dust (PM)" || type.startsWith("Gas")) &&
        Number(String(val).replace(/[^\d.]/g, "")) >
          (type === "Dust (PM)" ? 150 : 3.5))
    ) {
      status = "warning";
    } else status = "active";

    return {
      id,
      type,
      loc,
      val,
      status,
      battery,
    };
  },
);

/* --------------------------------------------------------------------------
 * DEVICE_LOGS (150 logs)
 * - time strings within the last few hours (simple rolling clock strings)
 * - id: references nodes from SENSOR_NODES
 * - msg: plausible device messages
 * - severity: critical | warning | success
 * -------------------------------------------------------------------------*/
const _logMessages = [
  "Heartbeat timeout",
  "Reconnected via Mesh",
  "Sensor drift detected",
  "Firmware update applied",
  "Low battery warning",
  "Calibration required",
  "Signal strength degraded",
  "Over-threshold reading",
  "Periodic status check",
  "Self-test passed",
  "Mesh routing change",
  "Sensor offline, attempting reconnection",
  "Anomalous vibration detected",
  "Data buffer overflow - persisted",
  "Power cycle performed",
];

export const DEVICE_LOGS: DeviceLog[] = Array.from({ length: 150 }, (_, i) => {
  // index to map to a recent time string (simple hh:mm:ss)
  const hoursBack = Math.floor(i % 6); // 0..5 hours ago
  const minutes = 59 - (i % 60);
  const seconds = 59 - ((i * 7) % 60);
  const hh = (10 + (hoursBack % 12)).toString().padStart(2, "0"); // keep times around 10..15
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const time = `${hh}:${mm}:${ss}`;

  // pick a node id (mix of active/warning/offline)
  const nodeIdx = (i * 11) % SENSOR_NODES.length;
  const id = SENSOR_NODES[nodeIdx].id;

  // choose message from pool
  const msg = _logMessages[(i * 13) % _logMessages.length];

  // severity logic: some messages imply critical, others success
  let severity: DeviceLog["severity"] = "success";
  if (
    msg.includes("timeout") ||
    msg.includes("offline") ||
    msg.includes("Over-threshold")
  )
    severity = "critical";
  else if (
    msg.includes("warning") ||
    msg.includes("drift") ||
    msg.includes("Calibration")
  )
    severity = "warning";
  else severity = "success";

  return { time, id, msg, severity };
});

/* --------------------------------------------------------------------------
 * EDGE_INFERENCE_DATA (600 points)
 * - time: "T-599s" ... "T-0s"
 * - methane: baseline with smooth variation + deterministic spikes
 * - threshold: 4.5 (constant)
 * - predictionScore: 0..100 (influenced by methane)
 * -------------------------------------------------------------------------*/
export const EDGE_INFERENCE_DATA: EdgeInferenceData[] = Array.from(
  { length: 600 },
  (_, i) => {
    // index 0..599 -> want time T-599s ... T-0s
    const idx = 599 - i;
    const time = `T-${idx}s`;

    // smooth curve using sin + index-based modulation to create realistic oscillation
    const base = 1.5 + Math.sin(i * 0.05) * 0.6 + Math.cos(i * 0.011) * 0.12;

    // deterministic "spikes" at periodic positions
    const spike = i % 83 === 11 || i % 137 === 3 ? 1.8 + (i % 7) * 0.4 : 0;
    const randomish = ((i * 37) % 97) / 100; // 0..0.96 pseudo-noise

    // methane reading (percent)
    const methane = Math.max(
      0,
      parseFloat((base + spike + randomish * 0.3).toFixed(3)),
    );

    // predictionScore correlates with methane (higher when methane higher) + some noise
    const predictionScore = Math.min(
      100,
      Math.round((methane / 5.5) * 100 + (i % 13) * 2.1),
    );

    const threshold = 4.5;

    return { time, methane, threshold, predictionScore };
  },
);

/* --------------------------------------------------------------------------
 * WEEKLY_INCIDENTS (16 weeks => 112 entries)
 * - day: Mon..Sun
 * - incidents: 0..10-ish (with occasional bad weeks)
 * - safetyScore: 60..100 (inversely correlated with incidents)
 * -------------------------------------------------------------------------*/
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// create 16 sequential weeks with some variance and occasional spikes
export const WEEKLY_INCIDENTS: WeeklyIncident[] = Array.from(
  { length: 16 * 7 },
  (_, i) => {
    const week = Math.floor(i / 7); // 0..15
    const day = days[i % 7];

    // weekly baseline incidents: most weeks low (0..2), some moderate (3..6), some bad spikes
    const baseForWeek = week % 8 === 3 ? 3 : week % 5 === 0 ? 1 : 0;
    // produce occasional bad week spikes every ~9th week
    const spikeWeek = week % 9 === 4 ? 1 : 0;

    // dayModifier to vary day-to-day (weekends lower generally)
    const dayModifier = day === "Sat" || day === "Sun" ? -1 : 0;

    // deterministic pseudo-random like term using index math
    const pseudo = ((i * 29) % 11) - 3; // -3..7

    // incidents formula
    let incidents = Math.max(
      0,
      baseForWeek +
        spikeWeek * (week % 3 === 0 ? 3 : 2) +
        Math.floor((pseudo + dayModifier) / 2),
    );
    // clamp occasional highs
    if (week % 11 === 2 && day === "Thu") incidents += 4; // a bad thursday sometimes
    incidents = Math.min(12, incidents);

    // safetyScore: inversely correlated - basic mapping
    const safetyScore = Math.max(
      60,
      Math.min(100, 100 - Math.round(incidents * 3.8 + (week % 4) * 1.2)),
    );

    return { day, incidents, safetyScore };
  },
);
