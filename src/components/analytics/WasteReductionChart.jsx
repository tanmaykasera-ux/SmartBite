import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { demandAccuracyData, mealAttendanceBreakdown } from '../../data/mockData';

export function WasteReductionAreaChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={demandAccuracyData} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTraditional" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="colorBhojanIq" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14532D" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#14532D" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#1F2937', fontSize: 12, fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #fde68a',
              boxShadow: '0 10px 25px -5px rgba(20, 83, 45, 0.1)',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Area
            type="monotone"
            dataKey="traditionalPreparedPlates"
            name="Unassisted Prep (plates)"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="4 4"
            fillOpacity={1}
            fill="url(#colorTraditional)"
          />
          <Area
            type="monotone"
            dataKey="bhojanIqPreparedPlates"
            name="Bhojan IQ Guided Prep (plates)"
            stroke="#14532D"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorBhojanIq)"
          />
          <Area
            type="monotone"
            dataKey="actualServedPlates"
            name="Actual Plates Served"
            stroke="#F59E0B"
            strokeWidth={2.5}
            fill="none"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MealDemandBarChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mealAttendanceBreakdown} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="meal"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#1F2937', fontSize: 12, fontWeight: 500 }}
          />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #fde68a',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Bar
            dataKey="attendingDefault"
            name="Attending (Default)"
            stackId="a"
            fill="#14532D"
            radius={[0, 0, 4, 4]}
          />
          <Bar
            dataKey="guestBuffer"
            name="Guest & Safety Buffer (plates)"
            stackId="a"
            fill="#F59E0B"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="markedNotComing"
            name="Marked Not Coming (Saved Plates)"
            fill="#DC2626"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
