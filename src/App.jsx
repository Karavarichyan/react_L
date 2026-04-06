// import { useEffect, useState } from 'react'
// import FocusInput from './components/FocusInput'
// import LikeButton from './components/LikeButton'
// import RenderCounter from './components/RenderCounter'
// import SearchBox from './components/SearchBox'
// import Timer from './components/Timer'
// import Toggle from './components/Toggle'
// import UserCard from './components/UserCard'
// import UserList from './components/UserList'
// import { useTheme } from './context/ThemeContext'
// import ToggleDemo from './components/ToggleDemo'
// import PostList from './components/PostList'
// import CreatePost from './components/CreatePost'
// import DeletePost from './components/DeletePost'
// import UpdatePost from './components/UpdatePost'
// import PostsQuery from './components/PostsQuery'
// const Counter = () => {
//   const [count, setCount] = useState(0)

//   return (
//     <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center w-full transition-all">
//       <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-1">Counter</p>
//       <p className="text-5xl font-black text-gray-800 dark:text-white mb-4">{count}</p>
//       <div className="flex gap-3 justify-center">
//         <button onClick={() => setCount(count - 1)} className="bg-red-100 text-red-600 font-bold text-xl w-12 h-12 rounded-xl hover:bg-red-200 transition-colors">−</button>
//         <button onClick={() => setCount(0)} className="bg-gray-100 text-gray-600 font-bold text-sm px-4 h-12 rounded-xl hover:bg-gray-200 transition-colors">Reset</button>
//         <button onClick={() => setCount(count + 1)} className="bg-green-100 text-green-600 font-bold text-xl w-12 h-12 rounded-xl hover:bg-green-200 transition-colors">+</button>
//       </div>
//     </div>
//   )
// }

// const App = () => {
//   const [like, setLike] = useState(0)
//   const { isDark, toggleTheme } = useTheme()

//   useEffect(() => {
//     document.title = `Лайков: ${like}`
//   }, [like])

//   return (
//     // Применяем тему ко всему контейнеру через динамический класс
//     <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} p-4 md:p-8`}>
//       <div className="max-w-6xl mx-auto">

//         {/* Хедер с переключателем темы */}
//         <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
//           <h1 className="text-4xl font-black tracking-tight">My React App</h1>
//           <button
//             onClick={toggleTheme}
//             className={`px-6 py-3 rounded-2xl font-bold shadow-lg transition-all active:scale-95 ${
//               isDark ? 'bg-white text-slate-900' : 'bg-slate-800 text-white'
//             }`}
//           >
//             {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
//           </button>
//         </header>

//         {/* Секция пользователей */}
//         <section className="mb-16">
//           <h2 className="text-xl font-bold mb-6 opacity-70 border-l-4 border-blue-500 pl-4">Team Members</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             <UserCard name="Narek" age={25} city="Yerevan" isOnline={true} />
//             <UserCard name="Anna" age={30} city="Moscow" />
//             <UserCard name="John" age={22} city="Berlin" isOnline={true} />
//           </div>
//         </section>

//         {/* Основной функционал */}
//         <section className="mb-16">
//           <h2 className="text-xl font-bold mb-6 opacity-70 border-l-4 border-purple-500 pl-4">Interactive Widgets</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
//             <Counter />
//             <Toggle />
//             <Timer />
//             <RenderCounter />
//             <FocusInput />
//             <ToggleDemo />
//           </div>
//         </section>

//         {/* Работа с API */}
//         <section className="mb-16">
//           <h2 className="text-xl font-bold mb-6 opacity-70 border-l-4 border-green-500 pl-4">API Management</h2>
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <div className="space-y-8">
//               <CreatePost />
//               <DeletePost />
//               <UpdatePost/>
//               <PostsQuery/>

//             </div>
//             <div className="bg-white dark:bg-slate-800 rounded-3xl p-2 shadow-inner overflow-hidden">
//                 <UserList />
//                 <PostList />
//             </div>
//           </div>
//         </section>

//         {/* Футер */}
//         <footer className="mt-20 border-t border-slate-200 dark:border-slate-700 pt-12 pb-8 text-center">
//           <div className="flex flex-col items-center gap-8">
//             <LikeButton like={like} setLike={setLike} />
//             <div className="w-full max-w-md">
//               <SearchBox />
//             </div>
//           </div>
//         </footer>
//       </div>
//     </div>
//   )
// }

// export default App



// import { useState } from 'react'; // Добавь это
// import { Routes, Route, Link } from 'react-router-dom';
// import { useTheme } from './context/ThemeContext';
// import Home from './pages/Home';
// import Posts from './pages/Posts';
// import NotFound from './pages/NotFound';
// import PostDetail from './pages/PostDetail';
// import Login from './pages/Login';
// import Profile from './pages/Profile';
// import ProtectedRoute from './components/ProtectedRoute';

// const App = () => {
//   const { isDark, toggleTheme } = useTheme();
//   const [isAuth, setIsAuth] = useState(false);

//   return (
//     <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>

//       {/* Навигация */}
//       <nav className="bg-white shadow-sm px-8 py-4 flex gap-6 items-center">
//         <Link to="/" className="font-bold text-blue-600 hover:text-blue-800">
//           Главная
//         </Link>
//         <Link to="/posts" className="font-bold text-blue-600 hover:text-blue-800">
//           Посты
//         </Link>
//         <button
//           onClick={toggleTheme}
//           className="ml-auto px-4 py-1 rounded-xl bg-gray-100 text-gray-700 text-sm"
//         >
//           {isDark ? '☀️ Светлая' : '🌙 Тёмная'}
//         </button>
//       </nav>

//       {/* Страницы */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/posts" element={<Posts />} />
//         <Route path="*" element={<NotFound />} />
//         <Route path="/posts/:id" element={<PostDetail />} />
//         <Route path="/login" element={<Login onLogin={() => setIsAuth(true)} />} />
//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute isAuth={isAuth}>
//               <Profile onLogout={() => setIsAuth(false)} />
//             </ProtectedRoute>
//           }
//         />

//       </Routes>

//     </div>
//   );
// };

// export default App;


import { useState } from 'react'; // ИСПРАВЛЕНО: Добавили импорт useState
import { Routes, Route, Link, Navigate } from 'react-router-dom'; // ИСПРАВЛЕНО: Добавили Navigate
import { useTheme } from './context/ThemeContext';

// Импорт твоих страниц (убедись, что пути к файлам верны)
import Home from './pages/Home';
import Posts from './pages/Posts';
import NotFound from './pages/NotFound';
import PostDetail from './pages/PostDetail';
import Login from './pages/Login';
import Profile from './pages/Profile';

// Компонент-обертка для защиты роутов
// Если пользователь не авторизован (isAuth === false), его перекинет на /login
const ProtectedRoute = ({ isAuth, children }) => {
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => {
  const { isDark, toggleTheme } = useTheme();

  // Состояние авторизации
  const [isAuth, setIsAuth] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>

      {/* Навигационная панель */}
      <nav className={`shadow-md px-8 py-4 flex gap-6 items-center ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
        <Link to="/" className="font-bold text-blue-500 hover:text-blue-700 transition-colors">
          Главная
        </Link>
        <Link to="/posts" className="font-bold text-blue-500 hover:text-blue-700 transition-colors">
          Посты
        </Link>

        {/* Ссылка на профиль (покажется только если залогинен, для примера) */}
        {isAuth && (
          <Link to="/profile" className="font-bold text-green-500 hover:text-green-700">
            Профиль
          </Link>
        )}

        <button
          onClick={toggleTheme}
          className={`ml-auto px-4 py-1 rounded-xl transition-all ${
            isDark ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-700'
          }`}
        >
          {isDark ? '☀️ Светлая' : '🌙 Тёмная'}
        </button>
      </nav>

      {/* Контент страниц */}
      <main className="p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostDetail />} />

          {/* Страница логина передает функцию для изменения стейта */}
          <Route path="/login" element={<Login onLogin={() => setIsAuth(true)} />} />

          {/* Защищенный роут */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Profile onLogout={() => setIsAuth(false)} />
              </ProtectedRoute>
            }
          />

          {/* 404 - должна быть последней */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

    </div>
  );
};

export default App;
