export const analyticsStats = {
  totalProjects: 23,
  chainsExplored: 7,
  hackathonsJoined: 11,
  contractsWritten: 35,
};

export const projectsPerChain = [
  { chain: "Ethereum", count: 8, color: "#4F7A65" },
  { chain: "Solana", count: 6, color: "#A3B18A" },
  { chain: "Sui", count: 4, color: "#C8A27C" },
  { chain: "Base", count: 3, color: "#7BA08B" },
  { chain: "Rootstock", count: 2, color: "#8B7355" },
];

export const techStackUsage = [
  { tech: "TypeScript", usage: 42 },
  { tech: "Solidity", usage: 25 },
  { tech: "Rust", usage: 18 },
  { tech: "Move", usage: 10 },
  { tech: "Python", usage: 5 },
];

export const gasPrice = {
  level: "Medium" as const,
  coffee: 2,
};

export const networkStatus = {
  brain: "Syncing",
  sleep: "Low",
  motivation: "High",
};
