export interface SensorNode {
  id: string;
  type: string;
  loc: string;
  val: string;
  status: "active" | "warning" | "offline";
  battery: number;
}

export interface DeviceLog {
  time: string;
  id: string;
  msg: string;
  severity: "critical" | "warning" | "success";
}

export interface EdgeInferenceData {
  time: string;
  methane: number;
  threshold: number;
  predictionScore: number;
}

export interface WeeklyIncident {
  day: string;
  incidents: number;
  safetyScore: number;
}
