'use client';

import React, { useState, useEffect } from 'react';
import Chart from './Chart';

const generateDummyData = (symbol: string) => {
  const data = [];
  let lastClose = Math.random() * 100 + 100;
  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (50 - i));
    const open = lastClose;
    const close = open + (Math.random() - 0.5) * 10;
    const high = Math.max(open, close) + Math.random() * 5;
    const low = Math.min(open, close) - Math.random() * 5;
    data.push({
      time: date.toISOString().split('T')[0],
      open,
      high,
      low,
      close,
    });
    lastClose = close;
  }
  return data;
};

const ChartContainer = ({ symbol }: { symbol: string }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulate fetching data for the new symbol
    setData(generateDummyData(symbol));
  }, [symbol]);

  return <Chart data={data} />;
};

export default ChartContainer;