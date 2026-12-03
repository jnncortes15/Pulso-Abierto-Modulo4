import { useFavoritosStore } from '../store/favoritosStore';
import { Link } from 'react-router-dom';
import type { CryptoPrice } from '../types/crypto';

interface CryptoCardProps {
  id: string;
  nombre: string;
  precio: CryptoPrice;
}

function CryptoCard({ id, nombre, precio }: CryptoCardProps) {
  const favorita = useFavoritosStore((state) =>
  state.favoritos.includes(id)
);

const alternarFavorito = useFavoritosStore(
  (state) => state.alternarFavorito
);

  const precioFormateado = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(precio.usd);

  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p>{precioFormateado}</p>

      <Link to={`/criptomonedas/${id}`}>
        Ver detalles
      </Link>

      <button
        type="button"
        onClick={() => alternarFavorito(id)}
        aria-pressed={favorita}
      >
        {favorita ? '★ Favorita' : '☆ Marcar como favorita'}
      </button>
    </article>
  );
}

export default CryptoCard;