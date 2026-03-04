import { useParams, useNavigate } from 'react-router-dom';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // In a real application, you would fetch user details from an API using the ID
  return (
    <div>
      <h2>User Details</h2>
      <p>Viewing profile for User ID: <strong>{id}</strong></p>
      <button onClick={() => navigate('/users')}>Go Back</button>
    </div>
  );
};