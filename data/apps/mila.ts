import type { App } from "./types";

export const mila: App = {
  slug: "mila",
  name: "Mila",
  tagline: "Find the lowest price, from every Sri Lankan store.",
  summary:
    "Mila searches Sri Lanka's biggest online stores at once and shows you which one sells your product for the least.",
  description:
    "Mila is a single search box for Sri Lankan online shopping. Search a product and Mila checks 49+ retailers live, matches the exact model, and ranks every price cheapest first.",
  icon: "/apps/mila/icon.png",
  theme: "ink",
  eyebrow: "THE LOWEST PRICE, FOUND FOR YOU",
  heroImage: "/apps/mila/header.png",
  features: [
    "Search 49+ Sri Lankan retailers at once, from Daraz and Abans to Laptop.lk and Kapruka.",
    "Browse 24 categories, from laptops and phones to fashion, shoes, beauty and sports gear.",
    "Exact model matching tells apart lookalike SKUs, not just a keyword search.",
    "Watch a live radar as Mila checks each store, instead of staring at a loading spinner.",
    "See how much you save when two stores sell the exact same confirmed model.",
    "Works in English, Sinhala and Tamil, with no account, ads or payment handling.",
  ],
  screenshots: [
    { file: "shot-01.png", description: "Home screen with categories and recent searches" },
    { file: "shot-02.png", description: "Live radar checking every store" },
    { file: "shot-03.png", description: "Ranked results with the lowest price highlighted" },
    { file: "shot-04.png", description: "A tip for getting an exact model match" },
    { file: "shot-05.png", description: "The home screen in Sinhala" },
  ],
  notes:
    "Mila never sells anything or takes payment. It links out to the retailer's own page so you buy directly from them.",
  questions: [
    {
      question: "Why can't Mila find my product?",
      answer:
        "Type the exact model name rather than a general description, for example \"Samsung Galaxy A16\" instead of just \"phone\". Mila matches the exact model so a precise name gives the best results.",
    },
    {
      question: "A price looks out of date.",
      answer:
        "Mila checks store pages live each time you search. If a live search fails, Mila shows your last cached results with a clear notice that they may be outdated. Pull to refresh to check again.",
    },
    {
      question: "Which languages does Mila support?",
      answer: "The full app, including search and results, works in English, Sinhala and Tamil.",
    },
    {
      question: "Does Mila sell products or handle payment?",
      answer:
        "No. Mila only compares prices. Tap a result to open that store's own page and complete your purchase there.",
    },
    {
      question: "I think a listed price or store is wrong.",
      answer:
        "Email us with the product searched and the store shown, and we'll look into it. Store pages can change layout or stock at any time.",
    },
  ],
  privacyDate: "8 December 2026",
  privacyIntro:
    'Mila ("the app") is a price comparison app for Sri Lankan online stores, made by Ada Creations ("we"). This policy explains what information the app handles.',
  privacySections: [
    {
      heading: "Information we collect",
      paragraphs: [
        "Mila has no accounts, sign-up, chat or contact forms. You do not need to provide any personal information to search or compare prices.",
      ],
    },
    {
      heading: "Searches and price checks",
      paragraphs: [
        "When you search, Mila sends your search term to our server, which checks participating retailer websites and returns matched products and prices. We process this to run the search and are not able to identify you personally from it.",
      ],
    },
    {
      heading: "Information stored on your device",
      paragraphs: [
        "Mila saves a few things on your device only: your recent searches, chosen language, and the last results shown for a search, so they can be displayed again if a later search fails. This stays on your device and is deleted when you uninstall the app.",
      ],
    },
    {
      heading: "Retailer links",
      paragraphs: [
        "Mila links out to each retailer's own website so you can view and buy the product there. Mila never takes payment or a cut, and does not see or handle your purchase. Each retailer's own privacy policy applies once you leave Mila.",
      ],
    },
    {
      heading: "Support emails",
      paragraphs: [
        "If you email us for support, we receive your email address and the information you include in your message, and use it only to respond to your request.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If we change this policy we will update this page and the effective date above.",
      ],
    },
  ],
};
