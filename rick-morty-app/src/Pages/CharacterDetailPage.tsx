import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from '@tanstack/react-router';
import { getCharacterById } from '../API/rickymorty';


const CharacterDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams({ from: '/character/$id' });

  const { data, isLoading } = useQuery({
    queryKey: ['character', id],
    queryFn: () => getCharacterById(id),
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate({ to: '/' })}>⬅ Back</button>
      <h2>{data.name}</h2>
      <img src={data.image} alt={data.name} />
      <p>Status: {data.status}</p>
      <p>Species: {data.species}</p>
      <p>Gender: {data.gender}</p>
      <p>Origin: {data.origin.name}</p>
    </div>
  );
};

export default CharacterDetailPage;