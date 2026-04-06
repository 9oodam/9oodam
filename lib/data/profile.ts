export const profile = {
  address: "0x9oodam",
  type: "Developer",
  role: "Builder",
  experience: "2+ years",
  specialties: ["Web3 Infrastructure", "Smart Contracts", "DApp Development"],
  chains: ["Ethereum (EVM ecosystem)", "Sui"],
  description:
    "Freelance developer building across Web2 and Web3. Enjoys hackathons, experimental projects, and exploring new blockchain ecosystems.",
  companions: [
    {
      name: "Cat #1",
      emoji: "🐱",
      images: ["/assets/1.jpeg", "/assets/2.jpeg", "/assets/3.jpeg"],
      tokenId: "#0001",
      collection: "9oodam Companions",
      owner: "0x9oodam",
      traits: [
        { trait: "Personality", value: "Silly" },
        { trait: "Color", value: "White" },
        { trait: "Superpower", value: "Keyboard Warmer" },
        { trait: "Rarity", value: "Legendary" },
      ],
    },
    {
      name: "Cat #2",
      emoji: "🐱",
      images: ["/assets/4.jpeg", "/assets/5.jpeg", "/assets/6.jpeg"],
      tokenId: "#0002",
      collection: "9oodam Companions",
      owner: "0x9oodam",
      traits: [
        { trait: "Personality", value: "Curious, Foodie" },
        { trait: "Color", value: "Mackerel Tabby" },
        { trait: "Superpower", value: "Human Lover" },
        { trait: "Rarity", value: "Legendary" },
      ],
    },
  ],
} as const
