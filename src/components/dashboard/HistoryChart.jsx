import React from 'react';
import  Card  from '../ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-white/90 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-xl">
      <p className="text-sm font-medium text-gray-900 mb-2">
        {format(new Date(label), 'dd MMM HH:mm', { locale: fr })}
      </p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center justify-between gap-4">
          <span className="text-sm text-gray-600">{entry.name}:</span>
          <span className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.value?.toFixed(1)} {entry.unit}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function HistoryChart({ data, metric = 'pm25' }) {
  const metricConfig = {
    pm25: { color: '#10b981', name: 'PM2.5', unit: 'µg/m³' },
    co2: { color: '#3b82f6', name: 'CO₂', unit: 'ppm' },
    cov: { color: '#f59e0b', name: 'COV', unit: 'ppb' },
    temperature: { color: '#ef4444', name: 'Température', unit: '°C' },
    humidity: { color: '#06b6d4', name: 'Humidité', unit: '%' }
  };

  const config = metricConfig[metric] || metricConfig.pm25;

  return (
    <Card className="bg-white/40 backdrop-blur-xl border-white/20 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Évolution - {config.name}
        </h3>
        <p className="text-sm text-gray-600">
          Historique des dernières mesures
        </p>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id={`gradient-${metric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={config.color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={config.color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(value) => format(new Date(value), 'HH:mm', { locale: fr })}
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            label={{ value: config.unit, angle: -90, position: 'insideLeft', style: { fill: '#9ca3af' } }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey={metric}
            stroke={config.color}
            strokeWidth={3}
            dot={{ fill: config.color, r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            fill={`url(#gradient-${metric})`}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}