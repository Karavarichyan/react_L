import { useState } from 'react';
import api from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';


const CreatePost = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    if (!title || !body) return;

    try {
      setLoading(true);
      const { data } = await api.post('/posts', {
        title,
        body,
        userId: 1,
      });
      setResult(data);
      setTitle('');
      setBody('');
      setTimeout(() => {
        navigate('/posts');
      }, 1500); 
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Создать пост</h2>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Заголовок..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <textarea
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="Текст поста..."
        rows={3}
        className="w-full px-4 py-2 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      />
      <button
        onClick={handleSubmit}
        disabled={loading || !title || !body}
        className="w-full bg-blue-500 text-white py-2 rounded-xl font-bold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Отправляем...' : 'Создать пост'}
      </button>
      {result && (
        <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-200">
          <p className="text-green-700 text-sm font-medium">Пост создан! ID: {result.id}</p>
          <p className="text-green-600 text-sm">{result.title}</p>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
