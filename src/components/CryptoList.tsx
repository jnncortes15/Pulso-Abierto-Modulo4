import type { CryptoResponse } from '../types/crypto';
import CryptoCard from './CryptoCard';

interface CryptoListProps {
  criptomonedas: CryptoResponse;
}

function CryptoList({ criptomonedas }: CryptoListProps) {
  const monedas = [
    { id: 'bitcoin', nombre: 'Bitcoin' },
    { id: 'ethereum', nombre: 'Ethereum' },
    { id: 'solana', nombre: 'Solana' },
  ] as const;

  return (
    <section className="lista-criptomonedas">
      {monedas.map((moneda) => {
        const precio = criptomonedas[moneda.id];

        if (!precio) return null;

        return (
          <CryptoCard
            key={moneda.id}
            id={moneda.id}
            nombre={moneda.nombre}
            precio={precio}
          />
        );
      })}
    </section>
  );
}

export default CryptoList;