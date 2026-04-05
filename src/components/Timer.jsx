import { useState, useEffect } from 'react';

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return; // если не запущен — ничего не делаем

    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup — убиваем таймер
  }, [isRunning]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center w-64">
      <p className="text-5xl font-bold text-gray-800 mb-4">{seconds}s</p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`px-4 py-2 rounded-xl font-bold text-white ${isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
        >
          {isRunning ? 'Стоп' : 'Старт'}
        </button>
        <button
          onClick={() => { setIsRunning(false); setSeconds(0); }}
          className="px-4 py-2 rounded-xl font-bold bg-gray-100 text-gray-600 hover:bg-gray-200"
        >
          Сброс
        </button>
      </div>
    </div>
  );
};

export default Timer;
