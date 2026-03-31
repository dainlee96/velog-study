import React from 'react';
import { useQuery, gql } from '@apollo/client';

const HELLO_QUERY = gql`
  query GetHello {
    hello
  }
`;

function App() {
  const { loading, error, data } = useQuery(HELLO_QUERY);

  if (loading) return <p>Loading GraphQL data...</p>;
  if (error) return <p>Error : {error.message}</p>;

  return (
    <div className="App">
      <h1>{data.hello}</h1>
      <h2>React + Apollo Client (프론트)</h2>
      <h2>Apollo Server + GraphQL (백엔드)</h2>
    </div>
  );
}

export default App;
