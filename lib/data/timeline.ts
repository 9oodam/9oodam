export interface TimelineEvent {
  blockHeight: string;
  event: string;
  category: "development" | "hackathon" | "research" | "career";
}

export const timeline: TimelineEvent[] = [
  { blockHeight: "2024.Q1", event: "Started Web Development", category: "career" },
  { blockHeight: "2024.Q3", event: "Entered Web3 Ecosystem", category: "career" },
  { blockHeight: "2025.01", event: "First Solana Program", category: "development" },
  { blockHeight: "2025.02", event: "Started Solana Development", category: "development" },
  { blockHeight: "2025.03", event: "Built Password DApp", category: "development" },
  { blockHeight: "2025.04", event: "Hackathon: Airdrop AI Project", category: "hackathon" },
  { blockHeight: "2025.05", event: "NFT Mint Platform Launch", category: "development" },
  { blockHeight: "2025.06", event: "DeFi Dashboard Build", category: "development" },
  { blockHeight: "2025.07", event: "Built Sui Marketplace", category: "development" },
  { blockHeight: "2025.08", event: "Lead Dev in BASE DAO", category: "career" },
  { blockHeight: "2025.09", event: "Sui Builder House Hackathon", category: "hackathon" },
  { blockHeight: "2026.01", event: "zk-RISC-V Research Begins", category: "research" },
];
