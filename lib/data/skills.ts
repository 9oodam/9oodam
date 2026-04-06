export interface Skill {
  token: string;
  symbol: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  percentage: number;
  category: "chain" | "language" | "framework" | "tool";
}

export const skills: Skill[] = [
  { token: "Solana", symbol: "SOL", level: "Advanced", percentage: 85, category: "chain" },
  { token: "Ethereum", symbol: "ETH", level: "Advanced", percentage: 88, category: "chain" },
  { token: "Sui", symbol: "SUI", level: "Intermediate", percentage: 65, category: "chain" },
  { token: "Base", symbol: "BASE", level: "Intermediate", percentage: 60, category: "chain" },
  { token: "Rootstock", symbol: "RSK", level: "Intermediate", percentage: 55, category: "chain" },
  { token: "Rust", symbol: "RUST", level: "Intermediate", percentage: 70, category: "language" },
  { token: "TypeScript", symbol: "TS", level: "Advanced", percentage: 92, category: "language" },
  { token: "Solidity", symbol: "SOL", level: "Advanced", percentage: 82, category: "language" },
  { token: "Move", symbol: "MOVE", level: "Intermediate", percentage: 58, category: "language" },
  { token: "Python", symbol: "PY", level: "Intermediate", percentage: 65, category: "language" },
  { token: "React", symbol: "REACT", level: "Advanced", percentage: 90, category: "framework" },
  { token: "Next.js", symbol: "NEXT", level: "Advanced", percentage: 88, category: "framework" },
  { token: "Anchor", symbol: "ANCHOR", level: "Intermediate", percentage: 62, category: "framework" },
  { token: "Hardhat", symbol: "HH", level: "Advanced", percentage: 78, category: "tool" },
  { token: "Git", symbol: "GIT", level: "Advanced", percentage: 90, category: "tool" },
  { token: "Docker", symbol: "DOCK", level: "Intermediate", percentage: 60, category: "tool" },
];
