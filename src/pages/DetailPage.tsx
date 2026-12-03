import { Link, useParams } from 'react-router-dom';
import type { CryptoResponse } from '../types/crypto';
import { useFavoritosStore } from '../store/favoritosStore';


interface DetailPageProps {
  criptomonedas: CryptoResponse;
}

function DetailPage({ criptomonedas }: DetailPageProps) {
  const { id } = useParams();

  const favorita = useFavoritosStore((state) =>
  state.favoritos.includes(id ?? '')
);

const alternarFavorito = useFavoritosStore(
  (state) => state.alternarFavorito
);

  const nombres: Record<string, string> = {
    bitcoin: 'Bitcoin',
    ethereum: 'Ethereum',
    solana: 'Solana',
  };

  if (!id || !(id in nombres)) {
    return (
      <main>
        <h1>Criptomoneda no encontrada</h1>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  const precio = criptomonedas[id as keyof CryptoResponse];

  return (
    <main>
      <h1>{nombres[id]}</h1>

      {precio ? (
        <p>
          Precio actual: {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(precio.usd)}
        </p>
      ) : (
        <p>No hay información disponible para esta criptomoneda.</p>
      )}

     <button
     type="button"
     onClick={() => alternarFavorito(id)}
     aria-pressed={favorita}
     >
        {favorita ? '★ Favorita' : '☆ Marcar como favorita'}
    </button>
  
      <Link to="/">Volver a los resultados</Link>
    </main>
  );
}

export default DetailPage;