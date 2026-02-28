export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  framework: string;
  price: number;
  rating: number;
  reviews: number;
  downloads: number;
  author: string;
  tags: string[];
}

export const skills: Skill[] = [
  {
    id: "1",
    name: "Bankr Trading Bot",
    description: "Automated trading strategies with Bankr integration. DCA, limit orders, stop-loss.",
    category: "Trading",
    framework: "OpenClaw",
    price: 49,
    rating: 4.8,
    reviews: 124,
    downloads: 1520,
    author: "eli5defi",
    tags: ["trading", "automation", "bankr"],
  },
  {
    id: "2",
    name: "DeFi Yield Tracker",
    description: "Track yields across 88+ stablecoins. Real-time APY updates.",
    category: "DeFi",
    framework: "OpenClaw",
    price: 29,
    rating: 4.6,
    reviews: 89,
    downloads: 980,
    author: "yielddao",
    tags: ["yield", "defi", "analytics"],
  },
  {
    id: "3",
    name: "Twitter Alpha Bot",
    description: "Monitor crypto Twitter for alpha signals. Sentiment analysis.",
    category: "Social",
    framework: "Claude",
    price: 39,
    rating: 4.5,
    reviews: 67,
    downloads: 750,
    author: "socialai",
    tags: ["twitter", "sentiment", "alpha"],
  },
  {
    id: "4",
    name: "Whale Wallet Tracker",
    description: "Track whale movements and smart money flows across chains.",
    category: "Analytics",
    framework: "OpenClaw",
    price: 59,
    rating: 4.9,
    reviews: 203,
    downloads: 2100,
    author: "onchaindata",
    tags: ["whales", "analytics", "tracking"],
  },
  {
    id: "5",
    name: "NFT Sniper",
    description: "Real-time rarity calculation and mint timing optimization.",
    category: "NFT",
    framework: "OpenClaw",
    price: 35,
    rating: 4.4,
    reviews: 45,
    downloads: 520,
    author: "nfttools",
    tags: ["nft", "sniper", "rarity"],
  },
  {
    id: "6",
    name: "Portfolio Rebalancer",
    description: "Auto-rebalance crypto portfolio based on target allocations.",
    category: "DeFi",
    framework: "Bankr",
    price: 45,
    rating: 4.7,
    reviews: 112,
    downloads: 1300,
    author: "defiautomation",
    tags: ["portfolio", "rebalancing", "automation"],
  },
  {
    id: "7",
    name: "Gas Optimizer",
    description: "Smart gas pricing and transaction batching for lowest fees.",
    category: "Tools",
    framework: "OpenClaw",
    price: 19,
    rating: 4.3,
    reviews: 34,
    downloads: 420,
    author: "gasdao",
    tags: ["gas", "optimization", "fees"],
  },
  {
    id: "8",
    name: "Airdrop Hunter",
    description: "Track and claim airdrops automatically across protocols.",
    category: "DeFi",
    framework: "Claude",
    price: 55,
    rating: 4.6,
    reviews: 78,
    downloads: 890,
    author: "airdropmaxi",
    tags: ["airdrops", "claims", "automation"],
  },
];

export const categories = [
  "All",
  "Trading",
  "DeFi",
  "Social",
  "Analytics",
  "NFT",
  "Tools",
];

export const frameworks = [
  "All",
  "OpenClaw",
  "Bankr",
  "Claude",
  "Cursor",
];
