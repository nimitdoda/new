'use client';

import React, { useState } from 'react';
import CommandBar from "@/components/core/CommandBar";
import ChartContainer from "@/components/core/ChartContainer";
import FinancialsPanel from "@/components/panels/FinancialsPanel";
import NewsPanel from "@/components/panels/NewsPanel";
import InstitutionalActivityPanel from "@/components/panels/InstitutionalActivityPanel";

export default function Home() {
  const [symbol, setSymbol] = useState('AAPL');

  const handleCommand = (command: string) => {
    // For now, we'll just treat the command as a symbol
    setSymbol(command.toUpperCase());
  };

  return (
    <div className="flex h-[calc(100vh-65px)]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <CommandBar onCommand={handleCommand} />

        {/* Chart Area */}
        <div className="flex-1 p-4">
          <ChartContainer symbol={symbol} />
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 bg-panel-background border-l border-border-color p-4 overflow-y-auto">
        <FinancialsPanel symbol={symbol} />
        <NewsPanel symbol={symbol} />
        <InstitutionalActivityPanel symbol={symbol} />
      </div>
    </div>
  );
}