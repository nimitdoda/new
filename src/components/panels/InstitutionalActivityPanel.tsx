import React from 'react';

const InstitutionalActivityPanel = ({ symbol }: { symbol: string }) => {
  return (
    <div className="bg-panel-background p-4 rounded mt-4">
      <h2 className="text-lg font-bold mb-4">Institutional Activity for {symbol}</h2>
      <div className="space-y-2">
        <div>
          <p className="font-semibold">BlackRock Inc.</p>
          <p className="text-sm text-gray-400">Shares: {(Math.random() * 10 + 5).toFixed(2)}M</p>
        </div>
        <div>
          <p className="font-semibold">Vanguard Group, Inc.</p>
          <p className="text-sm text-gray-400">Shares: {(Math.random() * 8 + 4).toFixed(2)}M</p>
        </div>
        <div>
          <p className="font-semibold">State Street Corp.</p>
          <p className="text-sm text-gray-400">Shares: {(Math.random() * 5 + 2).toFixed(2)}M</p>
        </div>
      </div>
    </div>
  );
};

export default InstitutionalActivityPanel;