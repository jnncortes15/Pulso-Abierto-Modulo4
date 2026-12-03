import { useState } from 'react';
import { z } from 'zod';

const esquemaBusqueda = z.object({
  busqueda: z.string().trim().refine(
    (valor) => valor === '' || valor.length >= 2,
    'Escribe al menos 2 caracteres.'
  ),
  moneda: z.enum(['todas', 'bitcoin', 'ethereum', 'solana'], {
    error: 'Selecciona una opción válida.',
  }),
});

interface QueryControlsProps {
  onBuscar: (busqueda: string, moneda: string) => void;
}

interface ErroresFormulario {
  busqueda?: string;
  moneda?: string;
}

function QueryControls({ onBuscar }: QueryControlsProps) {
  const [busqueda, setBusqueda] = useState('');
  const [moneda, setMoneda] = useState('todas');
  const [errores, setErrores] = useState<ErroresFormulario>({});

  function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const resultado = esquemaBusqueda.safeParse({
      busqueda,
      moneda,
    });

    if (!resultado.success) {
      const nuevosErrores: ErroresFormulario = {};

      resultado.error.issues.forEach((error) => {
        const campo = error.path[0];

        if (campo === 'busqueda' || campo === 'moneda') {
          nuevosErrores[campo] = error.message;
        }
      });

      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    onBuscar(resultado.data.busqueda, resultado.data.moneda);
  }

  return (
    <form onSubmit={manejarEnvio}>
      <div>
        <label htmlFor="busqueda">Buscar criptomoneda:</label>

        <input
          id="busqueda"
          type="text"
          value={busqueda}
          onChange={(evento) => {
            setBusqueda(evento.target.value);
            setErrores((anterior) => ({
              ...anterior,
              busqueda: undefined,
            }));
          }}
          aria-invalid={Boolean(errores.busqueda)}
          aria-describedby={errores.busqueda ? 'error-busqueda' : undefined}
        />

        {errores.busqueda && (
          <p id="error-busqueda" role="alert">
            {errores.busqueda}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="moneda">Filtrar por criptomoneda:</label>

        <select
          id="moneda"
          value={moneda}
          onChange={(evento) => {
            setMoneda(evento.target.value);
            setErrores((anterior) => ({
              ...anterior,
              moneda: undefined,
            }));
          }}
          aria-invalid={Boolean(errores.moneda)}
          aria-describedby={errores.moneda ? 'error-moneda' : undefined}
        >
          <option value="todas">Todas</option>
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>

        {errores.moneda && (
          <p id="error-moneda" role="alert">
            {errores.moneda}
          </p>
        )}
      </div>

      <button type="submit">Buscar</button>
    </form>
  );
}

export default QueryControls;