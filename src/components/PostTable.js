function PostTable({ posts }) {

  return (
    <table className="w-full text-left border-collapse">

      <thead>
        <tr className="bg-gray-100">
          <th className="p-3">ID</th>
          <th className="p-3">Title</th>
          <th className="p-3">Body</th>
        </tr>
      </thead>

      <tbody>
        {posts.map((post) => (
          <tr key={post.id} className="border-b">
            <td className="p-3">{post.id}</td>
            <td className="p-3">{post.title}</td>
            <td className="p-3">{post.body}</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default PostTable;