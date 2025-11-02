'use client';

import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea,
} from 'recharts';

interface EnhancedChartProps {
  dataFile: string;
  title: string;
  xKey: string;
  yKeys: string[];
  colors?: string[];
  referenceLines?: Array<{ y: number; label: string; color: string }>;
  optimalZone?: { yMin: number; yMax: number; label: string };
}

export default function EnhancedFermentationChart({
  dataFile,
  title,
  xKey,
  yKeys,
  colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'],
  referenceLines = [],
  optimalZone,
}: EnhancedChartProps) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    fetch(`/data/${dataFile}`)
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          complete: (results) => {
            const parsedData = results.data;
            setData(parsedData);
            calculateStats(parsedData);
            setLoading(false);
          },
        });
      });
  }, [dataFile]);

  const calculateStats = (chartData: any[]) => {
    const calculated: any = {};

    yKeys.forEach((key) => {
      const values = chartData
        .map((d) => d[key])
        .filter((v) => v != null && !isNaN(v));

      if (values.length > 0) {
        calculated[key] = {
          min: Math.min(...values).toFixed(2),
          max: Math.max(...values).toFixed(2),
          avg: (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2),
          final: values[values.length - 1].toFixed(2),
        };
      }
    });

    setStats(calculated);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isFullscreen]);

  if (loading) {
    return (
      <div className="w-full h-96 flex items-center justify-center bg-white rounded-lg shadow-md">
        <p className="text-gray-500">Loading chart data...</p>
      </div>
    );
  }

  const chartContent = (
    <>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          <div className="text-xs text-gray-500 mt-1 flex gap-4">
            {Object.entries(stats).slice(0, 2).map(([key, value]: [string, any]) => (
              <span key={key}>
                {key}: <strong>{value.final}</strong> (Avg: {value.avg})
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm transition-colors flex items-center gap-2"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {isFullscreen ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Exit
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              Fullscreen
            </>
          )}
        </button>
      </div>
      <ResponsiveContainer width="100%" height={isFullscreen ? 800 : 400}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} label={{ value: 'Time (Hours)', position: 'insideBottom', offset: -5 }} />
          <YAxis />
          <Tooltip />
          <Legend />

          {/* Optimal Zone */}
          {optimalZone && (
            <ReferenceArea
              y1={optimalZone.yMin}
              y2={optimalZone.yMax}
              fill="#10b981"
              fillOpacity={0.1}
              label={optimalZone.label}
            />
          )}

          {/* Reference Lines */}
          {referenceLines.map((line, idx) => (
            <ReferenceLine
              key={idx}
              y={line.y}
              stroke={line.color}
              strokeDasharray="3 3"
              label={{ value: line.label, position: 'right' }}
            />
          ))}

          {yKeys.map((key, index) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={colors[index % colors.length]}
              activeDot={{ r: 8 }}
              connectNulls
              strokeWidth={2}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </>
  );

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-white p-8 overflow-auto">
        {chartContent}
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-6">
      {chartContent}
    </div>
  );
}
