// import useFetch from '../hooks/useFetch';

// const PostList = () => {
//   const { data, loading, error } = useFetch('/posts');

//   if (loading) return (
//     <div className="text-center text-gray-500 py-8">Загрузка...</div>
//   );

//   if (error) return (
//     <div className="text-center text-red-500 py-8">Ошибка: {error}</div>
//   );

//   return (
//     <div className="w-full max-w-2xl mx-auto">
//       <h2 className="text-2xl font-bold text-gray-800 mb-4">Посты</h2>
//       <div className="flex flex-col gap-3">
//         {data?.slice(0, 5).map(post => (
//           <div key={post.id} className="bg-white rounded-2xl shadow-sm p-4">
//             <h3 className="font-bold text-gray-800 mb-1">{post.title}</h3>
//             <p className="text-gray-500 text-sm">{post.body}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PostList;

import { useState } from 'react';
import useFetch from '../hooks/useFetch';

const PostList = () => {
  const { data, loading, error } = useFetch('/posts');
  const [query, setQuery] = useState('');

  if (loading) return (
    <div className="text-center text-gray-500 py-8">Загрузка...</div>
  );

  if (error) return (
    <div className="text-center text-red-500 py-8">Ошибка: {error}</div>
  );

  const filtered = data?.filter(post =>
    post.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Посты</h2>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Поиск по заголовку..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex flex-col gap-3">
        {filtered?.slice(0, 10).map(post => (
          <div key={post.id} className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-bold text-gray-800 mb-1">{post.title}</h3>
            <p className="text-gray-500 text-sm">{post.body}</p>
          </div>
        ))}
      </div>
      <p className="text-gray-400 text-sm mt-4 text-center">
        Найдено: {filtered?.length} постов
      </p>
    </div>
  );
};

export default PostList;
