import { useState, useEffect } from 'react';
// import { useFetch } from '../hooks/useFetch';
import useFetch from '../hooks/useFetch'; // Без фигурных скобок!
// const UserList = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const controller = new AbortController();
//     const fetchUsers = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch('https://jsonplaceholder.typicode.com/users',{
//           signal: controller.signal
//         });
//         if (!response.ok) throw new Error("Ошибка сервера");
//         const data = await response.json();
//         setUsers(data);
//       } catch (err) {
//         if (err.name === 'AbortError') {
//           console.log('Запрос отменен');
//         } else {
//           setError("Что-то пошло не так");
//         }

//       } finally {
//         setLoading(false);
//       }
//       return () => {
//       controller.abort();
//     };
//     };

//     fetchUsers();
//   }, []);

//   if (loading) return <p className="text-center text-gray-500">Загрузка...</p>;
//   if (error)   return <p className="text-center text-red-500">{error}</p>;

//   return (
//     <div className="bg-white rounded-2xl shadow-md p-6 w-80">
//       <h2 className="text-xl font-bold text-gray-800 mb-4">Пользователи</h2>
//       <ul className="flex flex-col gap-2">
//         {users.map(user => (
//           <li key={user.id} className="p-3 bg-gray-50 rounded-xl text-gray-700">
//             {user.name}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };


const UserList = () => {
  // Вызываем хук и получаем готовые переменные
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  if (loading) return <p className="text-center text-gray-500 italic">Загрузка...</p>;
  if (error)   return <p className="text-center text-red-500 font-bold">{error}</p>;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-80">
      <h2 className="text-xl font-bold text-gray-800 mb-4 italic">Пользователи</h2>
      <ul className="flex flex-col gap-2">
        {/* Обрати внимание: теперь данные лежат в users (мы переименовали data при деструктуризации) */}
        {users && users.map(user => (
          <li key={user.id} className="p-3 bg-gray-50 rounded-xl text-gray-700 border-l-4 border-blue-400">
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
