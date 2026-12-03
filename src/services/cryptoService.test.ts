import { describe, it, expect, vi, afterEach } from 'vitest';
import { obtenerPrecios } from './cryptoService';

describe('Servicio de criptomonedas', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('debe devolver los precios cuando la respuesta es correcta', async () => {
    const datosSimulados = {
      bitcoin: { usd: 90000 },
      ethereum: { usd: 3000 },
      solana: { usd: 150 },
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => datosSimulados,
    } as Response);

    const resultado = await obtenerPrecios();

    expect(resultado).toEqual(datosSimulados);
  });

  it('debe generar un error cuando la respuesta HTTP falla', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: async () => ({}),
    } as Response);

    await expect(obtenerPrecios()).rejects.toThrow(
      'No se pudo obtener la información de las criptomonedas.'
    );
  });
});