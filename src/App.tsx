import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import type { CryptoResponse } from './types/crypto';
import { obtenerPrecios } from './services/cryptoService';

import ResultsPage from './pages/ResultsPage';
import DetailPage from './pages/DetailPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [criptomonedas, setCriptomonedas] = useState<CryptoResponse>({});
  const [estado, setEstado] = useState('Cargando información...');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);

  const [busqueda, setBusqueda] = useState('');
  const [monedaSeleccionada, setMonedaSeleccionada] = useState('todas');

  async function consultarPrecios() {
    setCargando(true);
    setError(false);
    setEstado('Consultando información de las criptomonedas...');

    try {
      const datos = await obtenerPrecios();

      setCriptomonedas(datos);

      if (Object.keys(datos).length === 0) {
        setEstado('No se encontraron resultados.');
      } else {
        setEstado('Precios actualizados correctamente.');
      }
    } catch {
      setError(true);
      setEstado('Ocurrió un error al consultar los precios.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    void consultarPrecios();
  }, []);

  function manejarBusqueda(texto: string, moneda: string) {
    setBusqueda(texto.toLowerCase());
    setMonedaSeleccionada(moneda);
  }

  const criptomonedasFiltradas = useMemo(() => {
    const nombres: Record<string, string> = {
      bitcoin: 'Bitcoin',
      ethereum: 'Ethereum',
      solana: 'Solana',
    };

    return Object.fromEntries(
      Object.entries(criptomonedas).filter(([id]) => {
        const coincideMoneda =
          monedaSeleccionada === 'todas' || id === monedaSeleccionada;

        const coincideBusqueda =
          id.includes(busqueda) ||
          nombres[id]?.toLowerCase().includes(busqueda);

        return coincideMoneda && coincideBusqueda;
      }),
    ) as CryptoResponse;
  }, [criptomonedas, busqueda, monedaSeleccionada]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ResultsPage
              criptomonedas={criptomonedasFiltradas}
              estado={estado}
              cargando={cargando}
              error={error}
              onBuscar={manejarBusqueda}
              onReintentar={consultarPrecios}
            />
          }
        />

        <Route
          path="/criptomonedas/:id"
          element={<DetailPage criptomonedas={criptomonedas} />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;