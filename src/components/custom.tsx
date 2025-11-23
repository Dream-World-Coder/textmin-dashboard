"use client";

import React, { useState } from "react";
import {
  Activity,
  Wifi,
  AlertTriangle,
  Database,
  Cpu,
  Users,
  TrendingUp,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  SENSOR_NODES,
  DEVICE_LOGS,
  EDGE_INFERENCE_DATA,
  WEEKLY_INCIDENTS,
} from "@/app/mock-data";

/**
 * UTILITY COMPONENTS
 * ------------------------------------------------------------------
 */
interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon: React.ComponentType<{ size?: number }>;
}

export const TabButton: React.FC<TabButtonProps> = ({
  active,
  onClick,
  children,
  icon: Icon,
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all border-b-2 ${
      active
        ? "border-blue-500 text-blue-400 bg-slate-800/50"
        : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30"
    }`}
  >
    <Icon size={16} />
    {children}
  </button>
);

/**
 * SUB-VIEWS (ZONES)
 * ------------------------------------------------------------------
 */

// ZONE A: THE SENSORS (Hardware focus)
export const ZoneAView: React.FC = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="border-l-4 border-l-blue-500">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">
                Active Nodes
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {SENSOR_NODES.filter((n) => n.status === "active").length}
                <span className="text-slate-500 text-sm font-normal">
                  /{SENSOR_NODES.length}
                </span>
              </h3>
            </div>
            <Wifi className="text-blue-500" size={20} />
          </div>
        </CardContent>
      </Card>
      <Card className="border-l-4 border-l-emerald-500">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">
                Mesh Integrity
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">98.2%</h3>
            </div>
            <Activity className="text-emerald-500" size={20} />
          </div>
        </CardContent>
      </Card>
      <Card className="border-l-4 border-l-amber-500">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">
                Battery Critical
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {
                  SENSOR_NODES.filter(
                    (n) => n.status === "offline" || n.battery < 10,
                  ).length
                }{" "}
                <span className="text-slate-500 text-sm font-normal">
                  Nodes
                </span>
              </h3>
            </div>
            <AlertTriangle className="text-amber-500" size={20} />
          </div>
        </CardContent>
      </Card>
      <Card className="border-l-4 border-l-purple-500">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider">
                Active Miners
              </p>
              <h3 className="text-2xl font-bold text-white mt-1">
                {SENSOR_NODES.filter((n) => n.loc.startsWith("Miner #")).length}
              </h3>
            </div>
            <Users className="text-purple-500" size={20} />
          </div>
        </CardContent>
      </Card>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sensor List */}
      <Card className="lg:col-span-2">
        <CardHeader className="border-b border-slate-800 flex flex-row justify-between items-center">
          <CardTitle className="font-semibold text-slate-200">
            Real-Time Sensor Feed
          </CardTitle>
          <Badge variant="outline">Live - 200ms Latency</Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-400">
              <thead className="bg-slate-950 text-slate-200 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Node ID</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Reading</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {SENSOR_NODES.map((node) => (
                  <tr
                    key={node.id}
                    className="hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-slate-300">
                      {node.id}
                    </td>
                    <td className="px-4 py-3">{node.type}</td>
                    <td className="px-4 py-3">{node.loc}</td>
                    <td
                      className={`px-4 py-3 font-bold ${node.status === "active" ? "text-white" : "text-slate-500"}`}
                    >
                      {node.val}
                    </td>
                    <td className="px-4 py-3">
                      {node.status === "active" && (
                        <Badge
                          variant="default"
                          className="bg-emerald-950 text-emerald-400 border border-emerald-900"
                        >
                          Online
                        </Badge>
                      )}
                      {node.status === "warning" && (
                        <Badge
                          variant="default"
                          className="bg-amber-950 text-amber-400 border border-amber-900"
                        >
                          Check
                        </Badge>
                      )}
                      {node.status === "offline" && (
                        <Badge variant="destructive">Offline</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Device Logs */}
      <Card className="h-full">
        <CardHeader className="border-b border-slate-800">
          <CardTitle className="font-semibold text-slate-200">
            Device Health Logs
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {DEVICE_LOGS.map((log, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <div
                className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                  log.severity === "critical"
                    ? "bg-rose-500"
                    : log.severity === "warning"
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                }`}
              />
              <div>
                <p className="text-slate-300 text-sm">{log.msg}</p>
                <div className="flex gap-2 text-xs text-slate-500 mt-1">
                  <span className="font-mono">{log.time}</span>
                  <span>•</span>
                  <span>{log.id}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
);

// ZONE B: THE EDGE (Processing focus)
export const ZoneBView: React.FC = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex gap-4 items-center mb-2">
      <Badge variant="outline" className="border-blue-500/30 text-blue-400">
        <Cpu size={12} className="inline mr-1" /> Edge Node: Sector 7-Main
        (Jetson Nano)
      </Badge>
      <span className="text-xs text-slate-500">
        Model: YOLOv8-Tiny + LSTM-Quantized
      </span>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Graph: Why the AI triggered? */}
      <Card className="lg:col-span-2">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Methane Hazard Prediction (LSTM)
              </h3>
              <p className="text-sm text-slate-400">
                Visualizing the deviation that triggers alerts. Red line =
                Explosion Threshold.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Reading
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <div className="w-3 h-3 bg-rose-500 rounded-sm"></div> Threshold
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={EDGE_INFERENCE_DATA}>
                <defs>
                  <linearGradient id="colorMethane" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  vertical={false}
                />
                <XAxis
                  dataKey="time"
                  stroke="#475569"
                  tick={{ fontSize: 12 }}
                />
                <YAxis stroke="#475569" tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    color: "#f8fafc",
                  }}
                  itemStyle={{ color: "#94a3b8" }}
                />
                <ReferenceLine
                  y={4.5}
                  stroke="#f43f5e"
                  strokeDasharray="3 3"
                  label={{
                    value: "CRITICAL",
                    fill: "#f43f5e",
                    fontSize: 10,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="methane"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorMethane)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Edge Diagnostics */}
      <div className="space-y-6">
        <Card>
          <CardContent className="p-4">
            <h4 className="text-sm font-semibold text-slate-300 mb-4 uppercase">
              Current Inference Load
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1 text-slate-400">
                  <span>GPU Usage</span>
                  <span>82%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: "82%" }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1 text-slate-400">
                  <span>Inference Latency</span>
                  <span>45ms</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-amber-500 bg-amber-950/10">
          <CardContent className="p-4">
            <h4 className="text-sm font-bold text-amber-500 mb-2 flex items-center gap-2">
              <AlertTriangle size={16} />
              Recent Edge Triggers
            </h4>
            <ul className="space-y-3">
              <li className="text-sm text-slate-300 pb-2 border-b border-amber-900/30">
                <span className="block font-mono text-xs text-amber-400/70">
                  10:41:05
                </span>
                Person detected in restricted zone (YOLO)
              </li>
              <li className="text-sm text-slate-300">
                <span className="block font-mono text-xs text-amber-400/70">
                  10:38:12
                </span>
                Vibration anomaly &gt; 2.0g (Isolation Forest)
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

// ZONE C: THE SURFACE (Managerial focus)
export const ZoneCView: React.FC = () => {
  const [range, setRange] = useState<"16" | "4" | "1">("16");

  // ---- Weekly data slicing logic ----
  const sliceMap = {
    "16": 16 * 7,
    "4": 4 * 7,
    "1": 1 * 7,
  };

  const displayedData = WEEKLY_INCIDENTS.slice(
    WEEKLY_INCIDENTS.length - sliceMap[range],
  );

  const totalInsidents = () => {
    let res = 0;
    displayedData.forEach((i) => (res += i.incidents));
    return res;
  };

  const safetyIndex = () => {
    let s = 0;
    displayedData.forEach((i) => (s += i.safetyScore));
    return Number((s / (displayedData.length * 100)).toFixed(3));
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-slate-400 text-sm font-medium mb-1">
              Safety Index ({range} weeks)
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">
                {safetyIndex()}
              </span>
              <span className="text-emerald-500 text-sm font-medium flex items-center">
                <TrendingUp size={14} className="mr-1" /> +1.2%
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Aggregated from all active zones
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-slate-400 text-sm font-medium mb-1">
              Total Incidents ({range} weeks)
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">
                {totalInsidents()}
              </span>
              <span className="text-slate-500 text-sm font-medium">
                Alerts processed
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Zero critical injuries reported.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-slate-400 text-sm font-medium mb-1">
              Model Retraining
            </h3>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-10 w-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Database size={20} />
              </div>
              <div>
                <p className="text-sm text-white font-medium">
                  Batch #4092 Ready
                </p>
                <p className="text-xs text-slate-500">12GB New Sensor Data</p>
              </div>
            </div>
            <Button className="mt-4 w-full">Initiate Training</Button>
          </CardContent>
        </Card>
      </div>

      {/* ------------------------------------------------------------------------------------------------ */}
      {/* WEEKLY CHART CARD */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              Weekly Safety Trends
            </h3>

            {/* RANGE SELECTOR (shadcn) */}
            <Select
              value={range}
              onValueChange={(value: "16" | "4" | "1") => setRange(value)}
            >
              <SelectTrigger className="w-[160px] bg-slate-900 text-slate-200 border-slate-700">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 text-slate-100 border-slate-700">
                <SelectItem value="16">Last 16 Weeks</SelectItem>
                <SelectItem value="4">Last 4 Weeks</SelectItem>
                <SelectItem value="1">Last 1 Week</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={displayedData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                  vertical={false}
                />
                <XAxis dataKey="day" stroke="#475569" tick={{ fontSize: 12 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: "#1e293b" }}
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    color: "#f8fafc",
                  }}
                />
                <Bar
                  dataKey="safetyScore"
                  fill="#3b82f6"
                  name="Safety Score"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="incidents"
                  fill="#f43f5e"
                  name="Incidents"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
