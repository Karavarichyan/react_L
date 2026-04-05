import { useRef } from 'react';

const FocusInput = () => {
  const inputRef = useRef(null);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center w-64">
      <input
        ref={inputRef}
        type="text"
        placeholder="Введи текст..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={() => inputRef.current.focus()}
        className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 font-bold"
      >
        Сфокусировать
      </button>
    </div>
  );
};

export default FocusInput;
