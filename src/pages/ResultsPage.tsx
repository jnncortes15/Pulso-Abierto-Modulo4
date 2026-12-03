import type { CryptoResponse } from '../types/crypto';
import QueryControls from '../components/QueryControls';
import OperationStatus from '../components/OperationStatus';
import CryptoList from '../components/CryptoList';
import { useFavoritosStore } from '../store/favoritosStore';


interface ResultsPageProps {
  criptomonedas: CryptoResponse;
  estado: string;
  cargando: boolean;
  error: boolean;
  onBuscar: (busqueda: string, moneda: string) => void;
  onReintentar: () => void;
}

function ResultsPage({
  criptomonedas,
  estado,
  cargando,
  error,
  onBuscar,
  onReintentar,
}: ResultsPageProps) {
  const cantidadResultados = Object.keys(criptomonedas).length;

  const cantidadFavoritos = useFavoritosStore(
  (state) => state.favoritos.length
);
  return (
    <main>
      <h1>Pulso Abierto</h1>
      <p>Información del mercado de criptomonedas.</p>

      <QueryControls onBuscar={onBuscar} />

      <OperationStatus
        estado={estado}
        cargando={cargando}
        error={error}
        onReintentar={onReintentar}
      />
      {!cargando && !error && (
  <>
    <p>
      Resultados encontrados: {cantidadResultados}
    </p>

    <p>
      Favoritos guardados: {cantidadFavoritos}
    </p>
  </>
)}

  {!cargando && !error && estado !== 'Preparando aplicación...' && (
  Object.keys(criptomonedas).length > 0 ? (
    <CryptoList criptomonedas={criptomonedas} />
  ) : (
    <p role="status">
      No se encontraron criptomonedas que coincidan con tu búsqueda.
    </p>
  )
)}
    </main>
  );
}

export default ResultsPage;