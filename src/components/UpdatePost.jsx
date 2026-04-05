import { useState } from 'react';
import api from '../api/axiosInstance';

const UpdatePost = () => {
  const [postId, setPostId] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [updatedData, setUpdatedData] = useState(null);

  const handleUpdate = async () => {
    if (!postId || !newTitle) return;

    try {
      setLoading(true);
      setUpdatedData(null);

      const { data } = await api.patch(`/posts/${postId}`, {
        title: newTitle,
      });

      setUpdatedData(data);
      setPostId('');
      setNewTitle('');
    } catch (err) {
      console.error("Ошибка обновления:", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 w-full max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Обновить заголовок
      </h2>

      <div className="space-y-3">
        <input
          type="number"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
          placeholder="ID поста (напр. 1)"
          className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 dark:bg-slate-700 dark:border-slate-600"
        />

        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Новый заголовок..."
          className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 dark:bg-slate-700 dark:border-slate-600"
        />

        <button
          onClick={handleUpdate}
          disabled={loading || !postId || !newTitle}
          className="w-full bg-amber-500 text-white py-2 rounded-xl font-bold hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {loading ? 'Обновляем...' : 'Обновить заголовок'}
        </button>
      </div>

      {updatedData && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-amber-800 text-xs font-bold uppercase tracking-wider mb-1">
            Результат сервера (ID: {updatedData.id}):
          </p>
          <p className="text-amber-900 font-medium">
            {updatedData.title}
          </p>
        </div>
      )}
    </div>
  );
};

export default UpdatePost;
