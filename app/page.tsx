'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const rankingData = [
  { date: '5/1', アドバンテスト: 1, フジクラ: 2, キオクシア: 5 },
  { date: '5/2', アドバンテスト: 2, フジクラ: 1, キオクシア: 4 },
  { date: '5/7', アドバンテスト: 3, フジクラ: 1, キオクシア: 2 },
  { date: '5/8', アドバンテスト: 1, フジクラ: 2, キオクシア: 3 },
];

export default function Home() {
  return (
    <main style={{ padding: 30 }}>
      <h1>売買代金ランキング推移</h1>

      <div style={{ width: '100%', height: 600 }}>
        <ResponsiveContainer>
          <LineChart data={rankingData}>
            <XAxis dataKey="date" />

            <YAxis domain={[20, 1]} />

            <Tooltip />

            <Line dataKey="アドバンテスト" stroke="#2563eb" />
            <Line dataKey="フジクラ" stroke="#dc2626" />
            <Line dataKey="キオクシア" stroke="#16a34a" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}