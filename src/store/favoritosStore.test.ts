import { describe, it, expect, beforeEach } from 'vitest';
import { useFavoritosStore } from './favoritosStore';

describe('Store de favoritos', () => {
  beforeEach(() => {
    useFavoritosStore.setState({ favoritos: [] });
  });

  it('debe agregar una criptomoneda a favoritos', () => {
    useFavoritosStore.getState().alternarFavorito('bitcoin');

    expect(useFavoritosStore.getState().favoritos).toContain('bitcoin');
  });

  it('debe eliminar una criptomoneda de favoritos', () => {
    useFavoritosStore.setState({ favoritos: ['bitcoin'] });

    useFavoritosStore.getState().alternarFavorito('bitcoin');

    expect(useFavoritosStore.getState().favoritos).not.toContain('bitcoin');
  });
});