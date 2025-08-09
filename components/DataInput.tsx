import React, { useState } from 'react';
import type { CryptoData } from '../types';

interface DataInputProps {
  onDataUpdate: (data: CryptoData[]) => void;
}

export const DataInput: React.FC<DataInputProps> = ({ onDataUpdate }) => {
  const [text, setText] = useState('');

  const parseData = () => {
    if (!text.trim()) {
      onDataUpdate([]);
      return;
    }

    const lines = text.trim().split('\n');
    const headerPattern = /НАЗВАНИЕ/i;

    // Skip the first line if it looks like a header
    const dataLines = headerPattern.test(lines[0]) ? lines.slice(1) : lines;

    const parsedData: CryptoData[] = dataLines
      .map(line => {
        const parts = line.split('\t');
        if (parts.length < 3) return null;

        const [name, priceStr, changeStr] = parts;
        
        // Replace comma with dot for decimal conversion and remove non-numeric chars except dot
        const priceUSD = parseFloat(priceStr.replace(',', '.').replace(/[^\d.-]/g, ''));
        const change24h = parseFloat(changeStr.replace(',', '.').replace(/[^\d.-]/g, ''));

        if (!name || isNaN(priceUSD) || isNaN(change24h)) {
          return null;
        }

        return { name: name.trim(), priceUSD, change24h };
      })
      .filter((item): item is CryptoData => item !== null);

    onDataUpdate(parsedData);
  };

  return (
    <div className="w-full max-w-md mb-8">
      <label htmlFor="data-input" className="block text-xl font-bold text-slate-200 mb-3">
        Вставьте данные из таблицы
      </label>
      <textarea
        id="data-input"
        className="w-full h-40 p-3 bg-slate-800/60 border border-slate-600 rounded-lg text-gray-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all duration-200"
        placeholder="НАЗВАНИЕ	СТОИМОСТЬ (USD)	ИЗМЕНЕНИЕ ЗА ДЕНЬ (%)\nBitcoin	115022.1	0.78..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Поле для ввода данных таблицы"
      />
      <button
        onClick={parseData}
        className="mt-4 w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-violet-500"
      >
        Визуализировать
      </button>
    </div>
  );
};