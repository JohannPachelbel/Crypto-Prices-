import React, { useRef, useState } from 'react';
import type { CryptoData } from '../types';
import { CryptoRow } from './CryptoRow';

// Satisfy TypeScript for the html-to-image library loaded from CDN
declare const htmlToImage: any;

interface CryptoCardProps {
  data: CryptoData[];
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ data }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCopied, setIsCopied] = useState(false);

  const today = new Date().toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handleCopy = async () => {
    if (!cardRef.current) return;

    try {
      // The library is available globally from the script tag in index.html
      const dataUrl = await htmlToImage.toPng(cardRef.current, { 
          backgroundColor: '#111827', // Match body background color
          quality: 1, 
          pixelRatio: 2 // Higher quality for retina displays
      });
      const blob = await (await fetch(dataUrl)).blob();

      // Use the Clipboard API to copy the image
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds

    } catch (err) {
      console.error('Ошибка при копировании изображения:', err);
      alert('Не удалось скопировать изображение. Попробуйте снова.');
    }
  };


  return (
    <div className="w-full max-w-md">
        <div ref={cardRef} className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-slate-700">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-700">
                <h1 className="text-2xl font-bold text-slate-100">Курсы криптовалют</h1>
                <span className="text-sm text-slate-400">{today}</span>
            </div>
            <div className="space-y-2">
                {data.map((crypto) => (
                <CryptoRow
                    key={crypto.name}
                    name={crypto.name}
                    symbol={crypto.symbol}
                    priceUSD={crypto.priceUSD}
                    change24h={crypto.change24h}
                />
                ))}
            </div>
            <div className="text-center mt-6 pt-4 border-t border-slate-700">
                <p className="text-xs text-slate-500">VAVILON. Надёжный обменник</p>
            </div>
        </div>
        <button
            onClick={handleCopy}
            className={`mt-6 w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-violet-500 text-white ${
                isCopied 
                ? 'bg-green-600' 
                : 'bg-violet-600 hover:bg-violet-700'
            }`}
        >
            {isCopied ? 'Скопировано!' : 'Копировать изображение'}
        </button>
    </div>
  );
};
