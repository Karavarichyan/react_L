const Login = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Вход</h1>
        <button
          onClick={onLogin}
          className="w-full bg-blue-500 text-white py-2 rounded-xl font-bold hover:bg-blue-600"
        >
          Войти
        </button>
      </div>
    </div>
  );
};

export default Login;
