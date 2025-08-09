import React from 'react';
import { TrendUpIcon, TrendDownIcon } from '../constants';

interface CryptoRowProps {
  name: string;
  symbol?: string;
  priceUSD: number;
  change24h: number;
}

export const CryptoRow: React.FC<CryptoRowProps> = ({ name, symbol, priceUSD, change24h }) => {
  const isPositive = change24h >= 0;
  
  const priceFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: priceUSD < 10 ? 4 : 2,
  });

  return (
    <div className="flex items-center justify-between p-3 bg-slate-500/10 rounded-lg hover:bg-slate-500/20 transition-colors duration-200">
      <div className="flex items-center">
        <div>
          <p className="font-bold text-lg text-slate-200">{name}</p>
          {symbol && <p className="text-sm text-slate-400">{symbol}</p>}
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold text-lg text-slate-200">{priceFormatter.format(priceUSD)}</p>
        <div className={`flex items-center justify-end text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <TrendUpIcon /> : <TrendDownIcon />}
          <span>{isPositive ? '+' : ''}{change24h.toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
};