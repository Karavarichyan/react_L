// import { useEffect, useState } from 'react'

// const SearchBox = () => {
//   const [query, setQuery] = useState('')

//   useEffect(() => {
//     if (query) {
//       console.log(`search: ${query}`)
//     }
//   }, [query])

//   return (
//     <div className="flex flex-col items-center justify-center min-h-40 bg-gray-50 p-6 roundede-xl shadow-sm border border-gray-100">
//       <div className="w-full max-w-sm">
//         <input
//           className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300"
//           type="text"
//           placeholder="search"
//           value={query}
//           onChange={e => setQuery(e.target.value)}
//         />
//       </div>
//       <div>
//          <p>{query ? `you search: ${query}` : 'enter ...'}</p>
//       </div>

//     </div>
//   )
// }
// export default SearchBox


import React, { useState, useEffect } from 'react';

const SearchBox = () => {
  const [query, setQuery] = useState('');

useEffect(() => {
  if (!query) return;

  const controller = new AbortController();

  const fetchResults = async () => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users?q=${query}`,
        { signal: controller.signal }
      );
      const data = await res.json();
      console.log("Результаты:", data);
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log("Запрос отменён — это нормально");
        return;
      }
      console.log("Ошибка:", err.message);
    }
  };

  fetchResults();

  return () => controller.abort(); // cleanup — отменяем предыдущий запрос
}, [query]);
  return (
    <div className="flex flex-col items-center justify-center min-h-50 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="w-full max-w-sm">

        <input
          type="text"
          className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 shadow-inner"
          placeholder="]enter..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="mt-4 text-center">
          {query ? (
            <p className="text-lg font-medium text-gray-800 ">
              you search: <span className="text-blue-600 underline decoration-2 underline-offset-4">{query}</span>
            </p>
          ) : (
            <p className="text-sm italic text-gray-400">
              your output...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
