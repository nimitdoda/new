'use client';

import React, { useState } from 'react';

interface CommandBarProps {
  onCommand: (command: string) => void;
}

const CommandBar = ({ onCommand }: CommandBarProps) => {
  const [command, setCommand] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommand(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onCommand(command);
      setCommand('');
    }
  };

  return (
    <div className="p-4 border-b border-border-color">
      <input
        type="text"
        placeholder="Enter command or stock symbol..."
        value={command}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        className="w-full p-2 bg-background text-foreground border border-border-color rounded"
      />
    </div>
  );
};

export default CommandBar;