'use client';

import { useState, ChangeEvent } from 'react';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';

const sampleData = [
  {
    date: '5/1',
    アドバンテスト: 1,
    フジクラ: 2,
    キオクシア: 5,
    レーザーテック: 8,
  },
  {
    date: '5/2',
    アドバンテスト: 2,
    フジクラ: 1,
    キオクシア: 4,
    レーザーテック: 8,
  },
  {
    date: '5/7',
    アドバンテスト: 3,
    フジクラ: 1,
    キオクシア: 2,
    レーザーテック: 8,
  },
  {
    date: '5/8',
    アドバンテスト: 5,
    フジクラ: 1,
    キオクシア: 3,
    レーザーテック: 2,
    東京エレクトロン: 6,
  },
];

export default function Home() {
  const [rankingData, setRankingData] = useState(sampleData);

  const [fileName, setFileName] = useState('');

  const latestData = rankingData[rankingData.length - 1];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFileName(file.name);

    // Ver0.4ではここでCSVを読み込みます
  };

  return (
    <main style={{ padding: 30 }}>
      <h1>売買代金ランキング推移</h1>

      <div style={{ margin: '20px 0' }}>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
        />
      </div>

      <p>
        <strong>選択したファイル：</strong>
        {fileName || 'まだ選択されていません'}
      </p>

      <div style={{ width: '100%', height: 600 }}>
        <ResponsiveContainer>
          <LineChart data={rankingData}>
            <XAxis dataKey="date" />

            <YAxis reversed domain={[1, 20]} />

            <Tooltip />

            <Legend />

            <Line
              dataKey="アドバンテスト"
              stroke="#2563eb"
            />

            <Line
              dataKey="フジクラ"
              stroke="#dc2626"
            />

            <Line
              dataKey="キオクシア"
              stroke="#16a34a"
            />

            <Line
              dataKey="レーザーテック"
              stroke="#9333ea"
            />

            <Line
              dataKey="東京エレクトロン"
              stroke="#ea580c"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h2>現在順位</h2>

      <table
        style={{
          borderCollapse: 'collapse',
          marginTop: '10px',
          minWidth: '300px',
        }}
      >
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>
              順位
            </th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>
              銘柄
            </th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(latestData)
            .filter(([key]) => key !== 'date')
            .sort((a, b) => Number(a[1]) - Number(b[1]))
            .map(([name, rank]) => (
              <tr key={name}>
                <td
                  style={{
                    border: '1px solid #ccc',
                    padding: '8px',
                  }}
                >
                  {rank}位
                </td>

                <td
                  style={{
                    border: '1px solid #ccc',
                    padding: '8px',
                  }}
                >
                  {name}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </main>
  );
}