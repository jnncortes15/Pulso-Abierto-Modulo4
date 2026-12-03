import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import ResultsPage from './ResultsPage';

describe('ResultsPage', () => {
  it('debe mostrar las criptomonedas cuando recibe datos', () => {
    render(
      <MemoryRouter>
        <ResultsPage
          criptomonedas={{
            bitcoin: { usd: 90000 },
            ethereum: { usd: 3000 },
          }}
          estado="Precios actualizados correctamente."
          cargando={false}
          error={false}
          onBuscar={vi.fn()}
          onReintentar={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: 'Ethereum' })
    ).toBeInTheDocument();

    expect(screen.getByText('Resultados encontrados: 2'))
      .toBeInTheDocument();
  });

  it('debe informar cuando no hay resultados', () => {
    render(
      <MemoryRouter>
        <ResultsPage
          criptomonedas={{}}
          estado="No se encontraron resultados."
          cargando={false}
          error={false}
          onBuscar={vi.fn()}
          onReintentar={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByText(
        'No se encontraron criptomonedas que coincidan con tu búsqueda.'
      )
    ).toBeInTheDocument();
  });

  it('debe permitir reintentar cuando ocurre un error', async () => {
    const usuario = userEvent.setup();
    const onReintentar = vi.fn();

    render(
      <MemoryRouter>
        <ResultsPage
          criptomonedas={{}}
          estado="Ocurrió un error al consultar los precios."
          cargando={false}
          error={true}
          onBuscar={vi.fn()}
          onReintentar={onReintentar}
        />
      </MemoryRouter>
    );

    await usuario.click(
      screen.getByRole('button', { name: 'Reintentar' })
    );

    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  it('debe mostrar el estado de carga', () => {
    render(
      <MemoryRouter>
        <ResultsPage
          criptomonedas={{}}
          estado="Consultando información de las criptomonedas..."
          cargando={true}
          error={false}
          onBuscar={vi.fn()}
          onReintentar={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Consultando información...')
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Resultados encontrados: 0')
    ).not.toBeInTheDocument();
  });
});