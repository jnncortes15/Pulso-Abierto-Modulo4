import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import CryptoCard from './CryptoCard';
import { useFavoritosStore } from '../store/favoritosStore';

describe('CryptoCard', () => {
  beforeEach(() => {
    useFavoritosStore.setState({ favoritos: [] });
  });

  it('debe marcar y desmarcar una criptomoneda como favorita', async () => {
    const usuario = userEvent.setup();

    render(
      <MemoryRouter>
        <CryptoCard
          id="bitcoin"
          nombre="Bitcoin"
          precio={{ usd: 90000 }}
        />
      </MemoryRouter>
    );

    const boton = screen.getByRole('button', {
      name: '☆ Marcar como favorita',
    });

    await usuario.click(boton);

    expect(boton).toHaveTextContent('★ Favorita');
    expect(boton).toHaveAttribute('aria-pressed', 'true');

    await usuario.click(boton);

    expect(boton).toHaveTextContent('☆ Marcar como favorita');
    expect(boton).toHaveAttribute('aria-pressed', 'false');
  });
});