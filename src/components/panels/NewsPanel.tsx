import React from 'react';

const NewsPanel = ({ symbol }: { symbol: string }) => {
  return (
    <div className="bg-panel-background p-4 rounded mt-4">
      <h2 className="text-lg font-bold mb-4">News for {symbol}</h2>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">{symbol} Hits All-Time High</h3>
          <p className="text-sm text-gray-400">Source: Reuters - 2 hours ago</p>
        </div>
        <div>
          <h3 className="font-semibold">{symbol} Announces New Product</h3>
          <p className="text-sm text-gray-400">Source: Bloomberg - 5 hours ago</p>
        </div>
        <div>
          <h3 className="font-semibold">Quarterly Earnings Report for {symbol} Released</h3>
          <p className="text-sm text-gray-400">Source: MarketWatch - 1 day ago</p>
        </div>
      </div>
    </div>
  );
};

export default NewsPanel;