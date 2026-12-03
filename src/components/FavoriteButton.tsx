import { useFavoritosStore } from '../store/favoritosStore';

interface FavoriteButtonProps {
  id: string;
}

function FavoriteButton({ id }: FavoriteButtonProps) {
  const favorita = useFavoritosStore((state) =>
    state.favoritos.includes(id)
  );

  const alternarFavorito = useFavoritosStore(
    (state) => state.alternarFavorito
  );

  return (
    <button
      type="button"
      onClick={() => alternarFavorito(id)}
      aria-pressed={favorita}
    >
      {favorita ? '★ Favorita' : '☆ Marcar como favorita'}
    </button>
  );
}

export default FavoriteButton;