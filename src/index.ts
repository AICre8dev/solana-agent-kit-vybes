import type { Plugin, SolanaAgentKit } from "solana-agent-kit";

// Tools (programmatic API)
import { launchTokenOnVybes } from "./tools/launchToken";
import { generateVybesLogo } from "./tools/generateLogo";
import { createVybesPrediction } from "./tools/createPrediction";
import { getVybesEarnings } from "./tools/getEarnings";

// Actions (AI agent tools with schemas)
import vybesLaunchAction from "./actions/launchToken";
import vybesLogoAction from "./actions/generateLogo";
import vybesPredictionAction from "./actions/createPrediction";

export const VYBES_API_URL = "https://vybes.fun";

const VybesPlugin = {
  name: "vybes",

  methods: {
    launchTokenOnVybes,
    generateVybesLogo,
    createVybesPrediction,
    getVybesEarnings,
  },

  actions: [
    vybesLaunchAction,
    vybesLogoAction,
    vybesPredictionAction,
  ],

  initialize(this: typeof VybesPlugin, _agent: SolanaAgentKit): void {
    for (const [methodName, method] of Object.entries(this.methods)) {
      if (typeof method === "function") {
        (this.methods as any)[methodName] = method;
      }
    }
  },
} satisfies Plugin;

export default VybesPlugin;

// Re-export everything
export { launchTokenOnVybes } from "./tools/launchToken";
export { generateVybesLogo } from "./tools/generateLogo";
export { createVybesPrediction } from "./tools/createPrediction";
export { getVybesEarnings } from "./tools/getEarnings";
export { vybesLaunchAction } from "./actions/launchToken";
export { vybesLogoAction } from "./actions/generateLogo";
export { vybesPredictionAction } from "./actions/createPrediction";
