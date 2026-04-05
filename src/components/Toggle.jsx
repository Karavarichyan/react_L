import { useState } from "react";

const Toggle = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className={`rounded-2xl shadow-md p-6 text-center w-64 ${isOn ? "bg-gray-800 text-white" : "bg-white text-gray-800"}`}>
      <p className="text-2xl font-bold mb-4">
        {isOn ? "dark" : "light"}
      </p>
      <button
        onClick={() => setIsOn(!isOn)}
        className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600"
      >
        change
      </button>
    </div>
  );
};

export default Toggle;
