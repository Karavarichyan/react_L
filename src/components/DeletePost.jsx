import { useState } from 'react';
import api from '../api/axiosInstance';

const DeletePost = () => {
  const [postId, setPostId] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const handleSubmit = async () => {
    if (!postId) return;

    try {
      setLoading(true);
      setIsDeleted(false);

      await api.delete(`/posts/${postId}`);

      setIsDeleted(true);
      setPostId('');
    } catch (err) {
      console.error("Ошибка при удалении:", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md mx-auto mt-5">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">Удалить пост</h2>
      <input
        type="number"
        value={postId}
        onChange={e => setPostId(e.target.value)}
        placeholder="Введите ID поста..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-red-500"
      />

      <button
        onClick={handleSubmit}
        disabled={loading || !postId}
        className="w-full bg-red-500 text-white py-2 rounded-xl font-bold hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Удаляем...' : 'Удалить пост'}
      </button>

      {isDeleted && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
          <p className="text-green-700 text-sm font-medium text-center">
            ✅ Пост успешно удалён!
          </p>
        </div>
      )}
    </div>
  );
};

export default DeletePost;
