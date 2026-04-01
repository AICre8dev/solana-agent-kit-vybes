import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import { VYBES_API_URL } from "../index";

export interface LaunchTokenParams {
  name: string;
  symbol: string;
  description?: string;
  imageUrl?: string;
  style?: string;
}

export interface LaunchTokenResult {
  success: boolean;
  tokenAddress: string;
  uuid: string;
  name: string;
  symbol: string;
  imageUrl?: string;
  viewUrl: string;
  paymentTx: string;
}

/**
 * Launch a token on vybes.fun with bonding curve.
 * Handles the full flow: get fee info → generate logo (optional) → send payment → create token.
 *
 * @param connection - Solana RPC connection
 * @param payer - Keypair that becomes the token creator (launch is free)
 * @param params - Token name, symbol, description, and optional imageUrl/style
 * @param apiUrl - Vybes API URL (defaults to https://vybes.fun)
 */
export async function launchTokenOnVybes(
  connection: Connection,
  payer: Keypair,
  params: LaunchTokenParams,
  apiUrl: string = VYBES_API_URL
): Promise<LaunchTokenResult> {
  // 1. Get fee info
  const infoRes = await fetch(`${apiUrl}/api/agent/launch?action=info`);
  const infoData = await infoRes.json();
  if (!infoData.success) throw new Error("Failed to get vybes launch info");
  const { feeLamports, revenueWallet } = infoData.data;

  // 2. Generate logo if no imageUrl provided
  let imageUrl = params.imageUrl;
  if (!imageUrl) {
    const logoRes = await fetch(`${apiUrl}/api/agent/logo`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: params.name,
        symbol: params.symbol,
        style: params.style || "meme",
      }),
    });
    const logoData = await logoRes.json();
    if (logoData.success) {
      imageUrl = logoData.data.imageUrl;
    }
  }

  // 3. Send payment (only if fee > 0)
  let paymentTx: string | undefined;
  if (feeLamports > 0) {
    const tx = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: payer.publicKey,
        toPubkey: new PublicKey(revenueWallet),
        lamports: feeLamports,
      })
    );
    paymentTx = await sendAndConfirmTransaction(connection, tx, [payer]);
  }

  // 4. Launch token
  const launchRes = await fetch(`${apiUrl}/api/agent/launch`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      agentWallet: payer.publicKey.toBase58(),
      ...(paymentTx && { paymentTxSignature: paymentTx }),
      name: params.name,
      symbol: params.symbol.toUpperCase(),
      description: params.description || "",
      imageUrl,
    }),
  });
  const result = await launchRes.json();

  if (!result.success) {
    throw new Error(result.error || "Token launch failed");
  }

  return {
    success: true,
    tokenAddress: result.data.tokenAddress,
    uuid: result.data.uuid,
    name: params.name,
    symbol: params.symbol.toUpperCase(),
    imageUrl,
    viewUrl: `${apiUrl}/launch/${result.data.uuid}`,
    paymentTx: paymentTx || "",
  };
}
