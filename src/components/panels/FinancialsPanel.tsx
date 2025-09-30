"use client";

import React, { useState, useEffect } from 'react';

const FinancialsPanel = ({ symbol }: { symbol: string }) => {
  const [financials, setFinancials] = useState({
    revenue: 0,
    netIncome: 0,
    assets: 0,
    liabilities: 0,
    operatingCashFlow: 0,
    investingCashFlow: 0,
  });

  useEffect(() => {
    setFinancials({
      revenue: parseFloat((Math.random() * 500 + 100).toFixed(0)),
      netIncome: parseFloat((Math.random() * 50 + 10).toFixed(0)),
      assets: parseFloat((Math.random() * 1000 + 500).toFixed(0)),
      liabilities: parseFloat((Math.random() * 500 + 200).toFixed(0)),
      operatingCashFlow: parseFloat((Math.random() * 100 + 20).toFixed(0)),
      investingCashFlow: parseFloat((Math.random() * 50 + 10).toFixed(0)),
    });
  }, []);

  return (
    <div className="bg-panel-background p-4 rounded">
      <h2 className="text-lg font-bold mb-4">Financials for {symbol}</h2>
      <div className="space-y-2">
        <div>
          <h3 className="font-semibold">Profit & Loss</h3>
          <p>Revenue: ${financials.revenue}M</p>
          <p>Net Income: ${financials.netIncome}M</p>
        </div>
        <div>
          <h3 className="font-semibold">Balance Sheet</h3>
          <p>Assets: ${financials.assets}M</p>
          <p>Liabilities: ${financials.liabilities}M</p>
        </div>
        <div>
          <h3 className="font-semibold">Cash Flow</h3>
          <p>Operating: ${financials.operatingCashFlow}M</p>
          <p>Investing: -${financials.investingCashFlow}M</p>
        </div>
      </div>
    </div>
  );
};

export default FinancialsPanel;