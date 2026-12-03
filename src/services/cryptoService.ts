import type { CryptoResponse } from '../types/crypto';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

export async function obtenerPrecios(): Promise<CryptoResponse> {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener la información de las criptomonedas.');
  }

  const datos: CryptoResponse = await respuesta.json();

  return datos;
}