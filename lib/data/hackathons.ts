export interface Hackathon {
  event: string;
  project: string;
  result: "Winner" | "Finalist" | "Demo" | "Building" | "Submitted";
  date: string;
  chain: string;
  description: string;
}

export const hackathons: Hackathon[] = [
  {
    event: "ETHGlobal",
    project: "Airdrop AI",
    result: "Finalist",
    date: "2025-04",
    chain: "Rootstock",
    description:
      "AI-powered airdrop eligibility checker. Leveraged ML models to predict and optimize token distribution strategies.",
  },
  {
    event: "Solana Jam",
    project: "Password DApp",
    result: "Demo",
    date: "2025-03",
    chain: "Solana",
    description:
      "Decentralized password manager built in 48 hours. Encrypted credential storage on-chain with client-side decryption.",
  },
  {
    event: "Sui Builder House",
    project: "Game Marketplace",
    result: "Building",
    date: "2025-09",
    chain: "Sui",
    description:
      "Gaming asset marketplace with real-time trading. Built with Move smart contracts and WebSocket for live updates.",
  },
  {
    event: "Base Buildathon",
    project: "DAO Governance",
    result: "Submitted",
    date: "2025-08",
    chain: "Base",
    description:
      "Full governance system with quadratic voting and on-chain proposal execution with timelock.",
  },
  {
    event: "ETH Denver",
    project: "Cross-chain Bridge",
    result: "Demo",
    date: "2025-02",
    chain: "Ethereum",
    description:
      "Cross-chain bridge interface supporting both EVM and non-EVM chains with unified UX.",
  },
];
