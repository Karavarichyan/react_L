import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axiosInstance';

const PostDetail = () => {
  const { id } = useParams();

  const { data: post, isLoading, isError } = useQuery({
    queryKey: ['post', id],
    queryFn: async () => {
      const { data } = await api.get(`/posts/${id}`);
      return data;
    },
  });

  if (isLoading) return (
    <div className="text-center text-gray-500 py-8">Загрузка...</div>
  );

  if (isError) return (
    <div className="text-center text-red-500 py-8">Пост не найден</div>
  );

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link
        to="/posts"
        className="text-blue-500 hover:text-blue-700 font-medium mb-6 inline-block"
      >
        ← Назад к постам
      </Link>
      <div className="bg-white rounded-2xl shadow-md p-6">
        <p className="text-sm text-gray-400 mb-2">Пост #{post.id}</p>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{post.title}</h1>
        <p className="text-gray-600 leading-relaxed">{post.body}</p>
      </div>
    </div>
  );
};

export default PostDetail;
