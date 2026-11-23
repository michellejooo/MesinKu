import React, { useState } from 'react';
import { SensorDataPoint } from '../types';
import { TELEMETRY_SIMULATION_SERIES } from '../data/mockData';
import { Activity, Thermometer, Gauge, Info } from 'lucide-react';

interface TelemetryChartProps {
  machineId: string;
  machineName: string;
  metric?: 'temperature' | 'vibration';
  height?: number;
}

export const TelemetryChart: React.FC<TelemetryChartProps> = ({
  machineId,
  machineName,
  metric: defaultMetric = 'temperature',
  height = 200
}) => {
  const [selectedMetric, setSelectedMetric] = useState<'temperature' | 'vibration'>(defaultMetric);
  const [hoveredPoint, setHoveredPoint] = useState<SensorDataPoint | null>(null);

  const series = TELEMETRY_SIMULATION_SERIES[machineId] || TELEMETRY_SIMULATION_SERIES['CVY-01'];

  const metricConfig = {
    temperature: {
      label: 'Suhu Operasional',
      unit: '°C',
      key: 'temperature' as const,
      color: '#ea580c', // industrial orange
      threshold: machineId === 'PMP-02' ? 65 : 60,
      thresholdLabel: 'Ambang Batas Peringatan',
      min: 30,
      max: 80
    },
    vibration: {
      label: 'Tingkat Getaran (Vibrasi)',
      unit: 'mm/s',
      key: 'vibration' as const,
      color: '#0284c7', // industrial cyan blue
      threshold: 4.0,
      thresholdLabel: 'Batas Maksimum ISO 10816',
      min: 0,
      max: 5
    }
  }[selectedMetric];

  // SVG dimensions
  const width = 560;
  const paddingX = 45;
  const paddingY = 30;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const points = series.map((pt, index) => {
    const x = paddingX + (index / (series.length - 1)) * chartWidth;
    const value = pt[metricConfig.key];
    const normalizedY = (value - metricConfig.min) / (metricConfig.max - metricConfig.min);
    const clampedY = Math.max(0, Math.min(1, normalizedY));
    const y = height - paddingY - clampedY * chartHeight;
    return { x, y, data: pt, value };
  });

  const pathD = points.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, '');

  // Calculate threshold Y coordinate
  const thresholdNorm = (metricConfig.threshold - metricConfig.min) / (metricConfig.max - metricConfig.min);
  const thresholdY = height - paddingY - thresholdNorm * chartHeight;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-orange-600" />
            <h4 className="text-sm font-bold text-slate-900">
              Grafik Parameter: {metricConfig.label}
            </h4>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Simulasi riwayat pemantauan {machineName} (6 interval terakhir)
          </p>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setSelectedMetric('temperature')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              selectedMetric === 'temperature'
                ? 'bg-white text-orange-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Suhu (°C)
          </button>
          <button
            onClick={() => setSelectedMetric('vibration')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              selectedMetric === 'vibration'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Getaran (mm/s)
          </button>
        </div>
      </div>

      {/* Hover Information / Live reading */}
      <div className="flex items-center justify-between text-xs px-2 py-1.5 bg-slate-50 border border-slate-100 rounded-lg mb-2">
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Nilai Terkini:</span>
          <span className="font-mono font-bold text-slate-900 text-sm">
            {hoveredPoint ? hoveredPoint[metricConfig.key] : series[series.length - 1][metricConfig.key]} {metricConfig.unit}
          </span>
          {hoveredPoint && (
            <span className="text-slate-400">
              (Jam: {hoveredPoint.time} WIB)
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-medium">
          <span className="w-2 h-0.5 bg-amber-500 inline-block"></span>
          <span>Batas Aman: {metricConfig.threshold} {metricConfig.unit}</span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = height - paddingY - ratio * chartHeight;
            const val = metricConfig.min + ratio * (metricConfig.max - metricConfig.min);
            return (
              <g key={ratio}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <text
                  x={paddingX - 8}
                  y={y + 4}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="end"
                >
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Threshold alert line */}
          <line
            x1={paddingX}
            y1={thresholdY}
            x2={width - paddingX}
            y2={thresholdY}
            stroke="#f59e0b"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />

          {/* Area fill */}
          <path
            d={`${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`}
            fill={metricConfig.color}
            fillOpacity="0.08"
          />

          {/* Main Line */}
          <path
            d={pathD}
            fill="none"
            stroke={metricConfig.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {points.map((pt, idx) => {
            const isHovered = hoveredPoint?.time === pt.data.time;
            const isOverThreshold = pt.value >= metricConfig.threshold;

            return (
              <g
                key={idx}
                className="cursor-pointer transition-transform"
                onMouseEnter={() => setHoveredPoint(pt.data)}
                onMouseLeave={() => setHoveredPoint(null)}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 4}
                  fill={isOverThreshold ? '#dc2626' : '#ffffff'}
                  stroke={isOverThreshold ? '#dc2626' : metricConfig.color}
                  strokeWidth="2.5"
                />
                {/* Time labels below */}
                <text
                  x={pt.x}
                  y={height - 10}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="middle"
                >
                  {pt.data.time}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 text-[11px] text-slate-500">
        <span>Keterangan: Titik merah menandakan parameter melampaui batas aman.</span>
      </div>
    </div>
  );
};
