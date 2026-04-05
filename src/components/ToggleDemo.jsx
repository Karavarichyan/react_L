import useToggle from '../hooks/useToggle';

const ToggleDemo = () => {
  const [isOn, toggle] = useToggle(false);
  const [isVisible, toggleVisible] = useToggle(true);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-64">
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-700 font-medium">Свет</span>
        <button
          onClick={toggle}
          className={`px-4 py-1 rounded-full text-sm font-bold ${isOn ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-200 text-gray-500'}`}
        >
          {isOn ? 'Вкл' : 'Выкл'}
        </button>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium">Текст</span>
        <button
          onClick={toggleVisible}
          className="px-4 py-1 rounded-full text-sm font-bold bg-blue-100 text-blue-700"
        >
          {isVisible ? 'Скрыть' : 'Показать'}
        </button>
      </div>
      {isVisible && (
        <p className="mt-4 text-gray-500 text-sm">Этот текст можно скрыть</p>
      )}
    </div>
  );
};

export default ToggleDemo;
