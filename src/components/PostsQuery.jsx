import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import api from '../api/axiosInstance'

const PostsQuery = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data } = await api.get('/posts')
      return data
    },
  })

  if (isLoading)
    return <div className="text-center text-gray-500 py-8">Загрузка...</div>

  if (isError)
    return (
      <div className="text-center text-red-500 py-8">
        Ошибка: {error.message}
      </div>
    )

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Посты через React Query
      </h2>
      <div className="flex flex-col gap-3">
        {data?.slice(0, 5).map(post => (
          // <div key={post.id} className="bg-white rounded-2xl shadow-sm p-4">
          //   <h3 className="font-bold text-gray-800 mb-1">{post.title}</h3>
          //   <p className="text-gray-500 text-sm">{post.body}</p>
          // </div>

          <Link to={`/posts/${post.id}`}>
            <h3 className="font-bold text-blue-600 hover:text-blue-800 mb-1 cursor-pointer">
              {post.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default PostsQuery
