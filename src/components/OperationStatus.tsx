interface OperationStatusProps {
  estado: string;
  cargando: boolean;
  error: boolean;
  onReintentar: () => void;
}

function OperationStatus({
  estado,
  cargando,
  error,
  onReintentar,
}: OperationStatusProps) {
  return (
    <div role="status" aria-live="polite">
      <p>{estado}</p>

      {cargando && <p>Consultando información...</p>}

      {error && !cargando && (
  <button type="button" onClick={onReintentar}>
    Reintentar
  </button>
)}
    </div>
  );
}

export default OperationStatus;