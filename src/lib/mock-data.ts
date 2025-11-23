export const CURRENT_USER = {
  name: "Budi Traveler",
  email: "budi@lefa.xyz",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi",
  level: 5,
  xp: 2450,
  balance: 1250, // LEFA Tokens
  badges: [
    { id: 1, name: "Java Explorer", icon: "🌋", date: "2023-10-12" },
    { id: 2, name: "Culinary Master", icon: "🍜", date: "2023-11-05" },
    // { id: 3, name: "West Java", icon: "🐯", date: "2023-11-23" }, // To be claimed
  ],
};

export const QUESTS = [
  {
    id: 1,
    title: "Taste Garut Coffee",
    points: 500,
    location: "Warung Bu Siti, Garut",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
    type: "consumption",
  },
  {
    id: 2,
    title: "Visit Candi Cangkuang",
    description: "Take a selfie at the historic Candi Cangkuang.",
    points: 1000,
    location: "Cangkuang, Garut",
    image:
      "https://images.unsplash.com/photo-1627395380536-5374825f5766?auto=format&fit=crop&w=800&q=80",
    type: "visit",
  },
  {
    id: 3,
    title: "Buy Dodol Garut",
    description: "Purchase a box of Dodol Garut from any certified vendor.",
    points: 300,
    location: "Garut Center",
    image:
      "https://images.unsplash.com/photo-1599639668353-f3653e18f351?auto=format&fit=crop&w=800&q=80",
    type: "purchase",
  },
];

export const PROVINCE_PROGRESS = {
  current: "West Java",
  collected: 3,
  total: 27,
  nextReward: "Free Train Ticket to Bandung",
};

export const NEW_BADGE = {
  id: 3,
  name: "West Java",
  icon: "🐯",
  description:
    "Official Province Badge of West Java. Proof of visit verified by Lefa Ranger.",
  date: new Date().toISOString().split("T")[0],
};
