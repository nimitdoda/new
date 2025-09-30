import React from 'react';

const FinancialsPanel = ({ symbol }: { symbol: string }) => {
  return (
    <div className="bg-panel-background p-4 rounded">
      <h2 className="text-lg font-bold mb-4">Financials for {symbol}</h2>
      <div className="space-y-2">
        <div>
          <h3 className="font-semibold">Profit & Loss</h3>
          <p>Revenue: ${(Math.random() * 500 + 100).toFixed(0)}M</p>
          <p>Net Income: ${(Math.random() * 50 + 10).toFixed(0)}M</p>
        </div>
        <div>
          <h3 className="font-semibold">Balance Sheet</h3>
          <p>Assets: ${(Math.random() * 1000 + 500).toFixed(0)}M</p>
          <p>Liabilities: ${(Math.random() * 500 + 200).toFixed(0)}M</p>
        </div>
        <div>
          <h3 className="font-semibold">Cash Flow</h3>
          <p>Operating: ${(Math.random() * 100 + 20).toFixed(0)}M</p>
          <p>Investing: -${(Math.random() * 50 + 10).toFixed(0)}M</p>
        </div>
      </div>
    </div>
  );
};

export default FinancialsPanel;