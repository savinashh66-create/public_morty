import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useSearch } from '@tanstack/react-router';
import CharacterTable from '../Components/CharacterTable';
import { getCharacters } from '../API/rickymorty';


const CharacterListPage = () => {
  const navigate = useNavigate();
  const search = useSearch({ from: '/' });
  const [page, setPage] = useState<any>(Number(search) || 1);

  useEffect(() => {
    navigate({ to: '/', search: { page } });
  }, [page]);

  const { data, refetch, isFetching } = useQuery({
    queryKey: ['characters', page],
    queryFn: () => getCharacters(page),
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Rick & Morty Characters</h2>
      <button onClick={() => refetch()}>🔄 Refresh</button>

      <CharacterTable data={data?.results || []} onRowClick={(id) => navigate({ to: `/character/${id}` })} />

      <div style={{ marginTop: 10 }}>
        <button onClick={() => setPage((p: number) => Math.max(p - 1, 1))} disabled={page === 1}>Prev</button>
        <span style={{ margin: '0 10px' }}>Page {page}</span>
        <button onClick={() => setPage((p: any) => (data?.info?.next ? p + 1 : p))}>Next</button>
      </div>

      {isFetching && <p>Loading...</p>}
    </div>
  );
};

export default CharacterListPage;
