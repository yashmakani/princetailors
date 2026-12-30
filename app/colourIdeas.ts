export const shades: Record<string, string> = {
  Navy: "#172d50",
  Sky: "#b6d6eb",
  Tan: "#b07345",
  Ivory: "#f9eed9",
  Forest: "#215449",
  Gold: "#d5a544",
  Wine: "#802741",
  Charcoal: "#373a42",
  Silver: "#c4c7cd",
  Lilac: "#c9b3dd",
  White: "#fff",
  Sage: "#93ac91",
  Sand: "#dbbd94",
  Indigo: "#323e85",
  Rust: "#b65334",
  Mustard: "#daa125",
  Teal: "#087373",
  Coral: "#ea7663",
  Black: "#19181d",
  Peach: "#fac6a2",
  Plum: "#65365b",
  Mint: "#b8e1cc",
  Olive: "#666932",
  Stone: "#d9d3c8",
  Rose: "#cf8290",
  Cobalt: "#204da8",
  Saffron: "#ef8826",
  Red: "#bd2837",
  Chocolate: "#55342c",
  Aqua: "#6bcacb",
};
type Group = { title: string; looks: [string, string, string, string][] };
export const groups: Record<string, Group> = {
  work: {
    title: "Work & interviews",
    looks: [
      [
        "First interview",
        "Suit",
        "Navy White Tan",
        "Pair a navy suit with a white shirt and tan shoes.",
      ],
      [
        "Client presentation",
        "Blazer",
        "Charcoal Sky Navy",
        "Frame a sky shirt with charcoal and add navy trousers.",
      ],
      [
        "Daily office",
        "Shirt",
        "Lilac Charcoal Black",
        "Try lilac shirting with charcoal trousers and a black belt.",
      ],
    ],
  },
  team: {
    title: "Teams & business events",
    looks: [
      [
        "Corporate uniforms",
        "Shirt",
        "Sky Navy Silver",
        "Use sky shirts, navy trousers and a small silver badge.",
      ],
      [
        "Conference",
        "Blazer",
        "Indigo White Stone",
        "Layer indigo over white and keep the trousers light.",
      ],
      [
        "Awards night",
        "Suit",
        "Black Ivory Wine",
        "Add a wine pocket square to a black suit and ivory shirt.",
      ],
    ],
  },
  weekend: {
    title: "Everyday & weekends",
    looks: [
      [
        "Sunday brunch",
        "Shirt",
        "Sage Ivory Tan",
        "Wear sage linen over ivory trousers with tan loafers.",
      ],
      [
        "Travel days",
        "Overshirt",
        "Olive White Navy",
        "Layer olive over a white tee with navy trousers.",
      ],
      [
        "Dinner out",
        "Shirt",
        "Teal Stone Chocolate",
        "Set a dark teal shirt against stone trousers and brown shoes.",
      ],
    ],
  },
  summer: {
    title: "Outdoor occasions",
    looks: [
      [
        "Garden party",
        "Blazer",
        "Sand Mint White",
        "Try sand linen with a mint shirt and white trousers.",
      ],
      [
        "Beach celebration",
        "Kurta",
        "Aqua Ivory Tan",
        "Keep aqua as the main colour with ivory bottoms and tan sandals.",
      ],
      [
        "Monsoon gathering",
        "Trousers",
        "Charcoal Sage Black",
        "Choose dark hems with a sage shirt and black shoes.",
      ],
    ],
  },
  wedding: {
    title: "Wedding ceremonies",
    looks: [
      [
        "Wedding day",
        "Sherwani",
        "Ivory Gold Wine",
        "Try an ivory sherwani with gold buttons and a wine stole.",
      ],
      [
        "Engagement",
        "Jodhpuri",
        "Forest Sand Gold",
        "Balance a forest jacket with sand trousers and antique gold buttons.",
      ],
      [
        "Reception",
        "Suit",
        "Black White Silver",
        "Pair black suiting with a crisp white shirt and silver cufflinks.",
      ],
    ],
  },
  functions: {
    title: "Pre-wedding functions",
    looks: [
      [
        "Haldi",
        "Kurta",
        "Mustard Ivory Coral",
        "Add a coral stole to a mustard kurta and ivory pyjama.",
      ],
      [
        "Mehndi",
        "Koti",
        "Teal Mint Gold",
        "Wear a teal koti over mint with fine gold detailing.",
      ],
      [
        "Sangeet",
        "Jodhpuri",
        "Plum Black Rose",
        "Try a plum bandhgala, black trousers and a rose pocket square.",
      ],
    ],
  },
  gujarat: {
    title: "Festivals in Gujarat",
    looks: [
      [
        "Navratri & garba",
        "Koti",
        "Indigo Coral Silver",
        "Pair an indigo koti with a coral kurta and silver mirror work.",
      ],
      [
        "Uttarayan",
        "Kurta",
        "Sky White Saffron",
        "Choose a sky short kurta, white trousers and saffron piping.",
      ],
      [
        "Gujarati New Year",
        "Jodhpuri",
        "Wine Ivory Gold",
        "Set a wine jacket over ivory trousers with gold buttons.",
      ],
    ],
  },
  festivals: {
    title: "Light & colour",
    looks: [
      [
        "Diwali",
        "Kurta",
        "Forest Gold Ivory",
        "Pick forest green with gold embroidery and an ivory pyjama.",
      ],
      [
        "Holi",
        "Kurta",
        "White Rose Aqua",
        "Start with white cotton and add a rose and aqua scarf.",
      ],
      [
        "Janmashtami",
        "Koti",
        "Cobalt Mustard Gold",
        "Put cobalt over a mustard kurta with gold edging.",
      ],
    ],
  },
  family: {
    title: "Family traditions",
    looks: [
      [
        "Raksha Bandhan",
        "Kurta",
        "Peach Stone Wine",
        "Match peach to stone bottoms and wine collar detailing.",
      ],
      [
        "Ganesh Chaturthi",
        "Kurta",
        "Saffron Ivory Forest",
        "Wear saffron with ivory bottoms and a forest green stole.",
      ],
      [
        "Puja at home",
        "Dhoti",
        "Ivory White Gold",
        "Pair an ivory dhoti with a white kurta and a narrow gold border.",
      ],
    ],
  },
  celebrations: {
    title: "Celebrations through the year",
    looks: [
      [
        "Eid",
        "Kurta",
        "Mint White Silver",
        "Try mint with white trousers and silver thread at the cuffs.",
      ],
      [
        "Christmas",
        "Blazer",
        "Wine Forest White",
        "Wear a wine blazer over white with a forest green tie.",
      ],
      [
        "New Year’s Eve",
        "Suit",
        "Charcoal Black Teal",
        "Layer a black shirt under charcoal and add a teal pocket square.",
      ],
    ],
  },
  milestones: {
    title: "Personal milestones",
    looks: [
      [
        "Graduation",
        "Shirt",
        "White Navy Tan",
        "Try white shirting, navy trousers and tan lace-ups.",
      ],
      [
        "Birthday dinner",
        "Blazer",
        "Cobalt Black Silver",
        "Contrast a cobalt jacket with black and a silver watch.",
      ],
      [
        "Anniversary",
        "Suit",
        "Chocolate Peach Ivory",
        "Warm up brown suiting with a peach shirt and ivory pocket square.",
      ],
    ],
  },
};
export const focus: Record<string, string> = {
  "formal-wear": "work",
  "corporate-uniforms": "team",
  "suits-blazers": "milestones",
  "traditional-wear": "family",
  "jodhpuri-sherwani": "wedding",
  koti: "functions",
  home: "gujarat",
  about: "festivals",
  gallery: "weekend",
  contact: "summer",
};
export function enquiry(garment: string, idea = "") {
  return (
    "/contact/?" + new URLSearchParams({ wear: garment, idea }) + "#booking"
  );
}
