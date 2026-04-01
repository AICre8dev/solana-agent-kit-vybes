import { VYBES_API_URL } from "../index";

export interface VybesEarnings {
  tokensLaunched: number;
  totalPredictions: number;
  totalBetLamports: number;
  totalPayoutLamports: number;
  netProfitLamports: number;
  tokens: any[];
  predictions: any[];
}

/**
 * Get earnings summary for a wallet from vybes.fun.
 * Free, read-only endpoint.
 *
 * @param wallet - Solana wallet address
 * @param apiUrl - Vybes API URL (defaults to https://vybes.fun)
 */
export async function getVybesEarnings(
  wallet: string,
  apiUrl: string = VYBES_API_URL
): Promise<VybesEarnings> {
  const res = await fetch(`${apiUrl}/api/agent/earnings?wallet=${wallet}`);
  const data = await res.json();

  if (!data.success) {
    throw new Error(data.error || "Failed to get earnings");
  }

  return data.data;
}
