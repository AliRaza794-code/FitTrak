import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
export default function ProgressChart({ type = 'bar', data, x, y, color = '#0F9D8A' }) {
  const Chart = type === 'line' ? LineChart : BarChart;
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <Chart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
          <XAxis dataKey={x} tick={{ fontSize: 12 }} stroke="#94a3b8" />
          <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" allowDecimals={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }} />
          {type === 'line'
            ? <Line type="monotone" dataKey={y} stroke={color} strokeWidth={3} dot={{ r: 4 }} />
            : <Bar dataKey={y} fill={color} radius={[8, 8, 0, 0]} />}
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
