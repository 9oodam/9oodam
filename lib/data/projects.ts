export interface Project {
  txHash: string;
  method: string;
  project: string;
  chain: string;
  status: "Success" | "Pending" | "Failed";
  description: string;
  techStack: string[];
  role: string;
  links: { github?: string; demo?: string };
  timestamp: string;
}

export const projects: Project[] = [
  {
    txHash: "0x4fa8b3...c9d1",
    method: "Deploy",
    project: "Sui Marketplace",
    chain: "Sui",
    status: "Success",
    description:
      "A decentralized marketplace built on the Sui blockchain for trading digital assets with low gas fees and instant finality.",
    techStack: ["Move", "TypeScript", "React", "Sui SDK"],
    role: "Lead Developer",
    links: { github: "https://github.com" },
    timestamp: "2025-07-15",
  },
  {
    txHash: "0xa21e7f...b4e2",
    method: "Build",
    project: "NFT Mint Platform",
    chain: "Ethereum",
    status: "Success",
    description:
      "Full-stack NFT minting platform with customizable collections, metadata management, and gas-optimized smart contracts.",
    techStack: ["Solidity", "Next.js", "Ethers.js", "IPFS"],
    role: "Full Stack Developer",
    links: { github: "https://github.com", demo: "https://demo.com" },
    timestamp: "2025-05-20",
  },
  {
    txHash: "0x77b3d2...a8f5",
    method: "Hackathon",
    project: "Airdrop AI",
    chain: "Rootstock",
    status: "Success",
    description:
      "AI-powered airdrop eligibility checker and distribution tool built during ETHGlobal hackathon.",
    techStack: ["Solidity", "Python", "React", "OpenAI API"],
    role: "Solo Builder",
    links: { github: "https://github.com" },
    timestamp: "2025-04-10",
  },
  {
    txHash: "0x83d5a1...e7c3",
    method: "Research",
    project: "zk-RISC-V",
    chain: "Academic",
    status: "Success",
    description:
      "Research project exploring zero-knowledge proofs on RISC-V architecture for verifiable computation.",
    techStack: ["Rust", "ZK-SNARKs", "RISC-V", "Circom"],
    role: "Researcher",
    links: { github: "https://github.com" },
    timestamp: "2026-01-05",
  },
  {
    txHash: "0xf19c8e...d2a7",
    method: "Deploy",
    project: "Password DApp",
    chain: "Solana",
    status: "Success",
    description:
      "Decentralized password manager storing encrypted credentials on Solana with client-side encryption.",
    techStack: ["Rust", "Anchor", "React", "Solana Web3.js"],
    role: "Lead Developer",
    links: { github: "https://github.com", demo: "https://demo.com" },
    timestamp: "2025-03-22",
  },
  {
    txHash: "0xb27a6d...f1e9",
    method: "Build",
    project: "DAO Voting System",
    chain: "Base",
    status: "Success",
    description:
      "On-chain governance and voting system for BASE DAO with delegation and quadratic voting support.",
    techStack: ["Solidity", "TypeScript", "The Graph", "Next.js"],
    role: "Lead Developer",
    links: { github: "https://github.com" },
    timestamp: "2025-08-30",
  },
  {
    txHash: "0xc54d9b...a3f8",
    method: "Build",
    project: "DeFi Dashboard",
    chain: "Ethereum",
    status: "Success",
    description:
      "Multi-chain DeFi portfolio dashboard aggregating positions across protocols.",
    techStack: ["TypeScript", "Next.js", "Wagmi", "Viem"],
    role: "Frontend Developer",
    links: { demo: "https://demo.com" },
    timestamp: "2025-06-18",
  },
  {
    txHash: "0xe82f1a...c6d4",
    method: "Hackathon",
    project: "Game Marketplace",
    chain: "Sui",
    status: "Pending",
    description:
      "Gaming asset marketplace with on-chain game item trading built during Sui Builder House.",
    techStack: ["Move", "React", "Sui SDK", "WebSocket"],
    role: "Solo Builder",
    links: { github: "https://github.com" },
    timestamp: "2025-09-12",
  },
  {
    txHash: "0x31ab7c...e5f2",
    method: "Deploy",
    project: "Cross-chain Bridge UI",
    chain: "Ethereum",
    status: "Success",
    description:
      "Frontend interface for a cross-chain bridge protocol supporting EVM and non-EVM chains.",
    techStack: ["TypeScript", "React", "Wagmi", "Socket API"],
    role: "Frontend Developer",
    links: { demo: "https://demo.com" },
    timestamp: "2025-02-14",
  },
];
