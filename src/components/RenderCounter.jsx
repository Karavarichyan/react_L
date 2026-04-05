import { useState, useRef, useEffect } from 'react';

const RenderCounter = () => {
  const [text, setText] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {

    renderCount.current=renderCount.current+1

  });

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md mx-auto mt-10">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Тестируем useRef</h3>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Начни писать..."
        className="w-full px-4 py-2 border-2 border-blue-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors mb-6 text-slate-700"
      />

      <div className="space-y-2 text-center">
        <p className="text-slate-500 italic">
          Текст в стейте: <span className="text-blue-600 font-medium">{text || "пусто"}</span>
        </p>
        <button
  onClick={() => {
    renderCount.current += 1;
    console.log("нажал, current =", renderCount.current);
  }}
  className="bg-blue-500 text-white px-4 py-2 rounded-xl mb-4"
>
  Нажми меня
</button>

        <div className="bg-orange-100 text-orange-700 px-6 py-3 rounded-2xl inline-block">
          <p className="text-sm uppercase tracking-wider font-bold">Счётчик рендеров:</p>
          <span className="text-3xl font-black">
           {renderCount.current}

          </span>
        </div>
      </div>
    </div>
  );
};

export default RenderCounter;
