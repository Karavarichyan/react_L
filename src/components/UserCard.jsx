const UserCard = ({ name, age, city, isOnline = false }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-64">
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-500 text-sm mt-1">{age} age, {city}</p>
      <p className="mt-3 text-sm font-medium">
        {isOnline
          ? <span className="text-green-500">🟢 Online</span>
          : <span className="text-red-500">🔴 Offline</span>
        }
      </p>
    </div>
  );
};

export default UserCard;
