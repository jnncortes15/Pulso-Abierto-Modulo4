export interface CryptoPrice {
    usd: number;
}

export interface CryptoResponse {
    bitcoin?: CryptoPrice;
    ethereum?: CryptoPrice;
    solana?: CryptoPrice;
}