const Profile = ({ onLogout }) => {
  return (
    <div className="p-8 max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Профиль</h1>
        <p className="text-gray-500 mb-6">Ты авторизован!</p>
        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-600"
        >
          Выйти
        </button>
      </div>
    </div>
  );
};

export default Profile;
