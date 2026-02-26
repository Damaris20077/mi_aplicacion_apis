import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, fetchPosts } from '../store/dataSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { users, posts } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Panel de Datos</h1>

      <h2>Usuarios</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>

      <h2>Publicaciones</h2>
      <ul>
        {posts.slice(0, 10).map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;