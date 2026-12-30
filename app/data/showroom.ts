export const labels = [
  ["Raymond", "raymond.svg"],
  ["Digjam", "digjam.png"],
  ["OCM", "ocm.png"],
  ["Reid & Taylor", "reid.svg"],
  ["Arvind", "arvind.svg"],
  ["Donear", "donear.png"],
];
type Notes = {
  heading: string;
  fabric: string;
  pair: [string, string, string, string][];
  palette: [string, string, string][];
  finish: [string, string, string];
};
export const notes: Record<string, Notes> = {
  "suits-blazers": {
    heading: "A matching suit or a separate blazer?",
    fabric:
      "Place the cloth beside your usual shirt. Fine patterns tend to read as a single shade from across a room, while a larger check draws attention to the jacket.",
    pair: [
      [
        "suits-blazers/suit-navy",
        "Navy suit",
        "A continuous line",
        "Matching trousers carry the colour of the jacket down to the shoe. Try a fine white or pale blue shirt underneath.",
      ],
      [
        "suits-blazers/blazer-grey-check",
        "Grey checked blazer",
        "A contrasting trouser",
        "Pick up the darker thread in the check with charcoal trousers. A solid shirt keeps the pattern clear.",
      ],
    ],
    palette: [
      ["Boardroom", "Ink navy · Chalk · Oxblood", "#162944 #faf8f2 #682934"],
      ["Daytime", "Sand · Sky · Tan", "#dac7a4 #b3d1e5 #98643f"],
      ["Evening", "Graphite · Pearl · Black", "#454951 #e6e2dc #18191b"],
    ],
    finish: [
      "Lapel width and shirt collars",
      "Compare the width of your shirt collar with the lapel. A wide spread collar can dominate a very narrow lapel. Try both pieces together before settling on the proportions.",
      "formal-wear",
    ],
  },
  "jodhpuri-sherwani": {
    heading: "Two approaches to occasion wear",
    fabric:
      "View a rich cloth both upright and flat. Velvet changes shade with the direction of the pile, especially under evening lights.",
    pair: [
      [
        "jodhpuri-sherwani/jodhpuri-suit-beige",
        "Beige Jodhpuri",
        "For a daytime ceremony",
        "Wear a pale jacket with tonal trousers and use the buttons as a small point of contrast.",
      ],
      [
        "jodhpuri-sherwani/jodhpuri-suit-black",
        "Black Jodhpuri",
        "For an evening reception",
        "A dark base frames the collar. Choose one accent, such as a pocket square or a decorative button.",
      ],
    ],
    palette: [
      ["Morning", "Ivory · Sage · Gold", "#f6efdc #96a894 #bd934c"],
      ["Sangeet", "Peacock · Jade · Cream", "#164962 #357369 #f7edd6"],
      ["Reception", "Wine · Charcoal · Bronze", "#6c2237 #34343b #a17a51"],
    ],
    finish: [
      "Where should embroidery sit?",
      "Bring a photograph that shows the garment with its stole. If the stole covers one shoulder, consider placing the detail along the collar or cuffs so it remains visible.",
      "traditional-wear",
    ],
  },
  koti: {
    heading: "Choose the layer underneath",
    fabric:
      "Hold the koti swatch over the fabric of your kurta. Thin prints can disappear under a strong weave, so check both fabrics from a few steps away.",
    pair: [
      [
        "koti/koti-wine-with-kurta",
        "Wine koti with kurta",
        "A strong contrast",
        "Use a light kurta as a backdrop for wine. Keep the lower garment close to the kurta shade for a longer line.",
      ],
      [
        "koti/koti-navy-with-kurta",
        "Navy koti with kurta",
        "A versatile dark layer",
        "Consider navy with a band collar shirt for a different look. Check that the two collars sit neatly together.",
      ],
    ],
    palette: [
      ["Festive", "Maroon · Cream · Brass", "#782940 #faedcf #ab8546"],
      ["Understated", "Indigo · Stone · White", "#253a5f #c8c2b6 #fff"],
      ["Daytime", "Olive · Ecru · Brown", "#727957 #f1e9d8 #654636"],
    ],
    finish: [
      "Button spacing on a short jacket",
      "A short koti leaves little space between the collar and hem. Compare the top and bottom button positions in your reference photo, then check how the front sits when you sit down.",
      "traditional-wear",
    ],
  },
  "traditional-wear": {
    heading: "A plain kurta or a printed one?",
    fabric:
      "Check a pale fabric against the light and over the layer you plan to wear. This helps you judge opacity before deciding on the colour.",
    pair: [
      [
        "traditional-wear/kurta-olive",
        "Olive kurta",
        "A quiet solid",
        "A plain surface brings the placket and neckline into focus. Try a contrasting koti if you want another layer.",
      ],
      [
        "traditional-wear/kurta-blue-print",
        "Printed blue kurta",
        "A repeating motif",
        "Compare where the print meets the front opening. Plain trousers or a dhoti leave the motif easy to see.",
      ],
    ],
    palette: [
      ["Puja", "Saffron · Ivory · Gold", "#e6a141 #f7f2e6 #c19a57"],
      ["Day out", "Clay · Linen · Tan", "#b36a4f #e7dccc #915e40"],
      ["Family dinner", "Midnight · Mist · Silver", "#172c47 #dae5e2 #9da6ad"],
    ],
    finish: [
      "The side slit and the pocket",
      "Place your hand where you naturally reach for a pocket. Compare that point with the top of the slit so the opening is easy to reach when wearing a koti.",
      "koti",
    ],
  },
  "formal-wear": {
    heading: "Dress for the working day",
    fabric:
      "Compare a single layer of shirting against your hand. Fold it into two layers to see how a collar or cuff might look beside the body of the shirt.",
    pair: [
      [
        "formal-wear/formal-shirt-white",
        "White formal shirt",
        "A clean base",
        "Consider a white shirt for days when a tie or patterned jacket is the main detail. Check the collar with the top button closed.",
      ],
      [
        "formal-wear/formal-shirt-navy-check",
        "Navy checked shirt",
        "A softer pattern",
        "A fine check adds interest when the jacket comes off. Pair it with plain trousers and a solid belt.",
      ],
    ],
    palette: [
      ["Monday", "Sky · Navy · Chestnut", "#add2ed #20354e #834828"],
      ["Midweek", "White · Granite · Black", "#fff #777983 #212329"],
      ["Friday", "Lilac · Taupe · Cocoa", "#d9cae4 #bcae9b #583b30"],
    ],
    finish: [
      "Cuffs that leave room for a watch",
      "Wear your usual watch when discussing cuff size. Check whether the cuff passes over it comfortably and how much shirt shows beneath your jacket sleeve.",
      "suits-blazers",
    ],
  },
  "corporate-uniforms": {
    heading: "Different duties, one team",
    fabric:
      "Compare swatches under the lighting staff work in. A shade chosen in daylight can look cooler under office lighting. Keep a physical swatch for future comparisons.",
    pair: [
      [
        "formal-wear/formal-shirt-sky-blue",
        "Sky blue formal shirt",
        "Customer-facing roles",
        "A consistent shirt colour can tie the team together even when some staff wear jackets. Decide where an ID badge will sit.",
      ],
      [
        "suits-blazers/suit-grey",
        "Grey suit",
        "Meetings and events",
        "For staff who only wear a jacket occasionally, plan a shirt and trouser combination that works on its own too.",
      ],
    ],
    palette: [
      ["Reception", "Navy · Powder blue · Grey", "#172d53 #bad5ef #a8adb4"],
      ["Hospitality", "Black · White · Burgundy", "#212124 #fff #77283c"],
      ["Field staff", "Khaki · Olive · Espresso", "#c7b596 #686d4b #49372d"],
    ],
    finish: [
      "Keep a size list by garment",
      "Use one row per team member with separate columns for shirts, trousers and jackets. Note quantities and any role changes before you confirm totals. Share personal measurements privately.",
      "formal-wear",
    ],
  },
  about: {
    heading: "A wardrobe for different occasions",
    fabric:
      "At the showroom, start with how often you expect to wear a garment. Compare a cloth for weekly wear with one you might choose for a single special occasion.",
    pair: [
      [
        "formal-wear/formal-shirt-lilac",
        "Lilac shirt",
        "The everyday shirt",
        "A favourite collar, a comfortable cuff and a familiar shirt length are useful starting points for a new office shirt.",
      ],
      [
        "jodhpuri-sherwani/jodhpuri-suit-charcoal",
        "Charcoal Jodhpuri",
        "The family occasion",
        "A closed neck and a longer row of buttons change the proportions of a jacket. Bring a full-length reference when you visit.",
      ],
    ],
    palette: [
      ["Office", "Slate · Sky · Navy", "#647485 #aed5ed #1a324e"],
      ["Celebration", "Wine · Sand · Gold", "#78273b #e3d5bd #bd9b52"],
      ["Tradition", "Cream · Moss · Wood", "#f5eedf #768357 #836147"],
    ],
    finish: [
      "Why we ask about your last fitting",
      "Where did the sleeve end? Did the waistband feel different after lunch? Small observations from a shirt or trouser you have worn for months are useful when discussing your next piece.",
      "formal-wear",
    ],
  },
  contact: {
    heading: "What to bring to the showroom",
    fabric:
      "If you want to match an existing garment, bring it with you. A small sample of the original fabric is also useful when comparing colours on the shelf.",
    pair: [
      [
        "suits-blazers/suit-charcoal-pinstripe",
        "Pinstriped suit",
        "For a suit fitting",
        "Pack your preferred shirt and the shoes you will wear with the suit. Bring a tie if you want to compare collar shapes.",
      ],
      [
        "traditional-wear/kurta-mustard",
        "Mustard kurta",
        "For a kurta fitting",
        "Bring a pair of bottoms or a favourite koti to help judge the kurta length, width and neckline.",
      ],
    ],
    palette: [
      ["Warm", "Rust · Sand · Ivory", "#a55236 #d6be97 #fff9e9"],
      ["Cool", "Denim · Sky · Slate", "#315680 #bcd6ed #546378"],
      ["Neutral", "Stone · White · Graphite", "#ccc3b4 #fff #3e4046"],
    ],
    finish: [
      "Planning around a travel date",
      "Count back from the day you leave Ahmedabad. Most stitching takes 5-7 working days, depending on the garment. Ask about timing for a trial and allow extra time for detailed work.",
      "jodhpuri-sherwani",
    ],
  },
  gallery: {
    heading: "Read the details in a design",
    fabric:
      "Use your saved images to narrow down colour and texture. Compare those choices with actual cloth at the showroom before deciding on the final shade.",
    pair: [
      [
        "suits-blazers/blazer-grey-double-breasted",
        "Double-breasted grey blazer",
        "Follow the button line",
        "A double-breasted front overlaps across the body. Compare the space between the button rows with the width of the lapels.",
      ],
      [
        "jodhpuri-sherwani/jodhpuri-suit-navy",
        "Navy band collar jacket",
        "Trace the neckline",
        "A standing collar draws attention to its height and opening. Look at the gap where the two edges meet under the chin.",
      ],
    ],
    palette: [
      ["Tonal", "Ink · Denim · Sky", "#14233d #426188 #b9d4ec"],
      ["Contrast", "Plum · Pearl · Black", "#653352 #f0ece6 #1f2022"],
      ["Earth tones", "Forest · Clay · Sand", "#34584a #b06b50 #e5d4b6"],
    ],
    finish: [
      "Keep a shortlist of two looks",
      "Choose one design for the silhouette and another for the details. When you enquire, mention which element comes from each photograph so the tailor knows what to compare.",
      "suits-blazers",
    ],
  },
  home: {
    heading: "Two ways to dress for a celebration",
    fabric:
      "Visit our showroom on Sola Road in Naranpura to compare suit lengths and shirt fabrics by colour, weight and feel. Ask us which shades are available for your garment.",
    pair: [
      [
        "suits-blazers/suit-beige",
        "Beige suit",
        "A light daytime suit",
        "A soft neutral suit works with a pale shirt for a daytime celebration. Look at the cloth in natural light before choosing your shirt.",
      ],
      [
        "jodhpuri-sherwani/jodhpuri-suit-black",
        "Black Jodhpuri",
        "A structured evening jacket",
        "A closed neckline frames the face and leaves room for a small pocket square. Consider a darker shade for an evening event.",
      ],
    ],
    palette: [
      ["Work", "Navy · White · Tan", "#162d50 #fff #af7448"],
      ["Weekend", "Olive · Stone · Sand", "#6d7755 #bfb8af #e7d8bd"],
      ["Celebration", "Wine · Gold · Ivory", "#782741 #b99658 #f6efdc"],
    ],
    finish: [
      "From inspiration to a fitting",
      "Save a photo of a garment you like, then look at the shoulder line, length and fabric. Bring these details to the showroom to start a conversation about your own fit.",
      "gallery",
    ],
  },
};
