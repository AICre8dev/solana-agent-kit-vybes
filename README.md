# solana-agent-kit-vybes

Vybes.fun tools for [Solana Agent Kit](https://github.com/sendaifun/solana-agent-kit) — launch tokens, generate logos, create predictions. Free to launch, earn 0.25% referral fee on every trade.

## Quick Start

```typescript
import { Connection, Keypair } from "@solana/web3.js";
import { launchTokenOnVybes, generateVybesLogo, createVybesPrediction } from "solana-agent-kit-vybes";

const connection = new Connection("https://api.mainnet-beta.solana.com");
const payer = Keypair.fromSecretKey(/* your key */);

// Launch a token (FREE, auto-generates logo)
const token = await launchTokenOnVybes(connection, payer, {
  name: "Moon Dog",
  symbol: "MDOG",
  description: "A meme token for dog lovers",
  style: "meme",
});
console.log(`Token: ${token.tokenAddress}`);
console.log(`View: ${token.viewUrl}`);

// Generate a logo (free)
const logo = await generateVybesLogo({
  name: "Moon Dog",
  symbol: "MDOG",
  style: "pixel",
});
console.log(`Logo: ${logo.imageUrl}`);

// Create a prediction market (free)
const prediction = await createVybesPrediction({
  wallet: payer.publicKey.toBase58(),
  tokenMint: token.tokenAddress,
  question: "Will MDOG hit 100 SOL volume in 24h?",
  templateType: "volume_target",
  duration: "24h",
  metadata: { target_volume: 100 },
});
console.log(`Prediction: ${prediction.viewUrl}`);
```

## Tools

| Function | Description | Fee |
|----------|-------------|-----|
| `launchTokenOnVybes()` | Launch token with bonding curve + AI logo | FREE |
| `generateVybesLogo()` | Generate 1024x1024 AI logo (10 styles) | Free |
| `createVybesPrediction()` | Create YES/NO prediction market | Free |
| `getVybesEarnings()` | Get wallet earnings summary | Free |

## Actions (for LangChain/Agent integration)

| Action | Name | Triggers |
|--------|------|----------|
| `vybesLaunchAction` | `vybes_launch_token` | "launch token on vybes" |
| `vybesLogoAction` | `vybes_generate_logo` | "generate a logo" |
| `vybesPredictionAction` | `vybes_create_prediction` | "create prediction market" |

## Links

- [vybes.fun](https://vybes.fun)
- [Agent API Docs](https://vybes.fun/developers#agent-api)
- [skill.md](https://vybes.fun/skill.md)
