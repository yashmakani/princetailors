export type Advice = {
  topic: string;
  title: string;
  text: string;
  photo: string;
  alt: string;
  link: [string, string];
  checklist: string;
  tips: [string, string][];
};

export const advice: Record<string, Advice> = {
  "suits-blazers": {
    topic: "Suit fitting",
    title: "How should a jacket sit?",
    text: "Start at the shoulder. The seam should follow the end of your shoulder, and the collar should rest against your shirt. Fasten the jacket and look for pulling around the button. Then sit down and check how the trousers feel at the waist.",
    photo: "suits-blazers/suit-grey-tweed-3-piece",
    alt: "Grey tweed suit with matching waistcoat",
    link: ["Choose a formal shirt", "/formal-wear/"],
    checklist: "One jacket, three ways to dress",
    tips: [
      [
        "For an interview",
        "A navy two-piece with a pale shirt keeps attention on your face. Try the shirt and jacket together to check how much cuff shows.",
      ],
      [
        "For a reception",
        "A waistcoat adds a layer of colour or texture. Check that it meets the trouser waistband without exposing a strip of shirt.",
      ],
      [
        "For dinner",
        "A blazer with contrasting trousers feels less formal. Repeat a colour from a subtle jacket check in your shirt or trousers.",
      ],
    ],
  },
  "jodhpuri-sherwani": {
    topic: "Occasion wear",
    title: "Jodhpuri or sherwani for a wedding?",
    text: "Look at the length first. A Jodhpuri jacket ends around the hip and frames tailored trousers. A sherwani creates a longer line. If the ceremony involves sitting on the floor or climbing steps, consider how the front opening and side slits will move.",
    photo: "jodhpuri-sherwani/jodhpuri-suit-maroon-velvet",
    alt: "Maroon velvet Jodhpuri with a standing collar",
    link: ["Explore traditional wear", "/traditional-wear/"],
    checklist: "What to check at your fitting",
    tips: [
      [
        "The collar",
        "Fasten the top button and turn your head both ways. The collar should sit neatly without pressing into your neck.",
      ],
      [
        "The front",
        "Check how the buttons line up when you stand naturally. A smooth front lets the buttons and fabric take centre stage.",
      ],
      [
        "The hem",
        "Bring the footwear you plan to wear. The height of the shoe changes where the trouser hem falls.",
      ],
    ],
  },
  koti: {
    topic: "Layering",
    title: "How to match a koti with a kurta",
    text: "Lay the two fabrics together in daylight. A plain kurta gives a patterned koti room to stand out. For a quieter combination, choose two shades of the same colour and vary the texture. Take the kurta along when you compare fabrics in Naranpura.",
    photo: "koti/koti-ivory",
    alt: "Ivory koti showing the front fastening",
    link: ["Browse kurta styles", "/traditional-wear/"],
    checklist: "Three details that change the fit",
    tips: [
      [
        "Armholes",
        "Try the koti over the layer you intend to wear. A loose kurta sleeve needs more room at the armhole than a fitted shirt.",
      ],
      [
        "Length",
        "Check the hem against the pockets of your kurta. For a waistcoat over trousers, check the overlap at the waistband.",
      ],
      [
        "Pockets",
        "Think about where you carry your phone. A heavy item in a narrow pocket can change how the front hangs.",
      ],
    ],
  },
  "traditional-wear": {
    topic: "Kurta stitching",
    title: "Choose the lower garment first",
    text: "A straight trouser, a fuller lengha and a draped dhoti each change the silhouette of a kurta. Bring the lower garment or a photo of the full outfit so you can discuss the kurta length, side openings and width together.",
    photo: "traditional-wear/kurta-navy-with-stole",
    alt: "Navy kurta paired with a stole",
    link: ["Pair it with a koti", "/koti/"],
    checklist: "Planning a kurta for the occasion",
    tips: [
      [
        "Everyday wear",
        "Consider a breathable weave and a sleeve that rolls up easily. Check pocket access while seated.",
      ],
      [
        "Festive gatherings",
        "If the fabric has embroidery at the neck, decide how much should remain visible under a jacket.",
      ],
      [
        "Traditional ceremonies",
        "Try sitting cross-legged in a garment of similar length. Use that as a reference for the room you need at the knee.",
      ],
    ],
  },
  "formal-wear": {
    topic: "Office wear",
    title: "Build a working week around two trousers",
    text: "Start with one dark pair and one lighter neutral. Compare a white shirt, a pale blue and a fine check against both. If each shirt works with both trousers, those five pieces give you six combinations for the office.",
    photo: "formal-wear/shirt-white-brown-trousers",
    alt: "White shirt paired with brown formal trousers",
    link: ["Add a suit or blazer", "/suits-blazers/"],
    checklist: "A desk-day fit check",
    tips: [
      [
        "Reach forward",
        "Extend your arms as if typing. Notice whether the shirt pulls across your back or the cuffs ride up.",
      ],
      [
        "Sit down",
        "Check the trouser rise and waistband in a chair. The pockets should lie flat and the shirt should stay tucked.",
      ],
      [
        "Walk a few steps",
        "Wear your usual office shoes to judge the trouser break. Compare a clean hem with a slight fold above the shoe.",
      ],
    ],
  },
  "corporate-uniforms": {
    topic: "Team clothing",
    title: "Plan uniforms around a typical shift",
    text: "A front desk team may spend most of the day seated, while serving staff reach and bend throughout a shift. List the movements and pocket needs of each role before choosing a common fabric and colour for the group.",
    photo: "formal-wear/formal-shirt-blue-check",
    alt: "Blue checked shirt as a uniform fabric reference",
    link: ["Compare formal wear", "/formal-wear/"],
    checklist: "What to include in a bulk enquiry",
    tips: [
      [
        "Garment count",
        "List quantities by role and garment. For example, count shirts and trousers separately if each person needs more than one shirt.",
      ],
      [
        "Colour reference",
        "Bring an existing uniform or fabric swatch if you have one. Screens can make two different shades look alike.",
      ],
      [
        "Key dates",
        "Share the date the team needs to wear the uniforms and when staff are available for measurements.",
      ],
    ],
  },
  about: {
    topic: "Inside the shop",
    title: "From the shelf to the cutting table",
    text: "At our Naranpura shop, choosing cloth is part of the fitting conversation. A fabric folded on a shelf can look different when it hangs. Ask to see a wider length, feel its weight and compare the weave with a shirt or jacket you already enjoy wearing.",
    photo: "fabrics/fabric-collection-04",
    alt: "A selection of fabrics for custom tailoring",
    link: ["Explore formal wear", "/formal-wear/"],
    checklist: "What to tell your tailor",
    tips: [
      [
        "Your routine",
        "Tell us whether you spend your day at a desk, on the move or meeting customers. It helps explain where you need extra room.",
      ],
      [
        "Your favourite garment",
        "Show us what feels right about a familiar garment. It might be the way the collar sits or how the trousers fall.",
      ],
      [
        "Your occasion",
        "Mention what you will wear with the new piece. A shirt under a suit needs to work with the jacket sleeve and collar.",
      ],
    ],
  },
  gallery: {
    topic: "Reading a design",
    title: "How to use a photo as a tailoring reference",
    text: "Save one full-length image for proportion and a second close-up for details. A picture can show a lapel or a pocket clearly, but the weight and feel of the cloth are easier to judge in person.",
    photo: "suits-blazers/blazer-grey-check",
    alt: "Grey checked blazer showing lapels and pattern placement",
    link: ["See suit and blazer options", "/suits-blazers/"],
    checklist: "What to look for as you browse",
    tips: [
      [
        "Shape",
        "Compare the shoulder, waist and hem. Note which part of the outline you want to keep.",
      ],
      [
        "Pattern",
        "Look at the scale of a check or stripe alongside the buttons. A large pattern reads differently from across a room.",
      ],
      [
        "Colour",
        "Save a second shade you like. Lighting and screen settings can change the colour you see in a photograph.",
      ],
    ],
  },
  contact: {
    topic: "Your first visit",
    title: "Bring your everyday shoes and layers",
    text: "For trousers, the shoes you wear most often are the best guide to hem length. For a jacket or koti, bring the shirt or kurta that will sit underneath. These small choices help you judge the fit in the shop.",
    photo: "shop/a-prince-tailors-shop-front",
    alt: "A. Prince Tailors entrance at Hariomnagar on Sola Road",
    link: ["Meet A. Prince Tailors", "/about/"],
    checklist: "What to send on WhatsApp",
    tips: [
      [
        "The garment",
        "Mention whether you need a shirt, suit, kurta or another garment. For a group, include the approximate quantity.",
      ],
      [
        "A design reference",
        "Attach a photo and point out the part you like, such as a collar, pocket or sleeve.",
      ],
      [
        "Your date",
        "Share the date you need the garment, including any travel before the occasion. Ask about timing before making plans.",
      ],
    ],
  },
  home: {
    topic: "Men’s tailoring in Ahmedabad",
    title: "Start with the occasion",
    text: "For a first office wardrobe, choose shirts and trousers you can mix across the week. For a family celebration, compare the length of a Jodhpuri jacket with a kurta and koti. Bring your shortlist to our shop on Sola Road to compare fabrics in person.",
    photo: "suits-blazers/suit-light-beige-linen",
    alt: "Light beige linen suit with a relaxed drape",
    link: ["Explore occasion wear", "/jodhpuri-sherwani/"],
    checklist: "",
    tips: [],
  },
};
export const questions = {
  home: [
    [
      "Where can I choose fabric in Ahmedabad?",
      "Visit A. Prince Tailors at 2/30 Hariomnagar, Sola Road, Naranpura. You can compare fabrics for shirts, trousers, suits and traditional wear in the shop.",
    ],
    [
      "How early should I visit for a function?",
      "Most garments are ready in 5-7 working days. Detailed occasion wear may take longer. Bring your event date so we can discuss timing for your outfit.",
    ],
    [
      "Can I order clothing for a team?",
      "Yes. Share the garments, quantity and required date so we can discuss measurements and a delivery schedule.",
    ],
  ],
  contact: [
    [
      "Is the shop open on Saturday?",
      "Yes. Our hours are 9 AM to 9 PM, Monday to Saturday.",
    ],
    [
      "Who can I contact about stitching?",
      "You can call or WhatsApp Alpesh or Ketan. Both numbers are listed above.",
    ],
    [
      "What does formal wear stitching start at?",
      "Formal wear stitching starts from ₹1,999. Tell us which garment you have in mind when you enquire.",
    ],
  ],
  gallery: [
    [
      "Can I combine details from two photos?",
      "Bring both references and tell us which details you like. We can discuss how the cut and fabric would work together.",
    ],
    [
      "Will the finished garment look exactly like the photo?",
      "The final look can vary with the fabric, measurements and details you choose. Compare the cloth in person before deciding.",
    ],
    [
      "What if I cannot find my style here?",
      "Share your own reference photo or sketch on WhatsApp, or bring it to the shop in Naranpura.",
    ],
  ],
};
