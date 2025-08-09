import React, { useState } from 'react';
import { CryptoCard } from './components/CryptoCard';
import { DataInput } from './components/DataInput';
import type { CryptoData } from './types';

const App: React.FC = () => {
  const [data, setData] = useState<CryptoData[]>([]);

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans">
      <DataInput onDataUpdate={setData} />
      {data.length > 0 ? (
        <CryptoCard data={data} />
      ) : (
        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md border border-slate-700 text-center">
          <p className="text-slate-400">
            Нет данных для отображения. Вставьте данные в поле выше и нажмите "Визуализировать".
          </p>
        </div>
      )}
    </main>
  );
};

export default App;