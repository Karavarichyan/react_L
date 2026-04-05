const LikeButton = ({ like, setLike }) => {
  return (
    <div className="rounded-2xl shadow-md p-6 text-center w-64 bg-white">
      <p
        className={`text-5xl font-bold mb-4 ${like > 0 ? 'text-red-500' : 'text-gray-400'}`}
      >
        {like}
      </p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => setLike(like + 1)}
          className="bg-red-100 text-red-500 font-bold px-4 py-2 rounded-xl hover:bg-red-200"
        >
          ❤️ Like
        </button>
        <button
          onClick={() => setLike(0)}
          className="bg-gray-100 text-gray-500 font-bold px-4 py-2 rounded-xl hover:bg-gray-200"
        >
          Reset
        </button>

      </div>
    </div>
  )
}

export default LikeButton
