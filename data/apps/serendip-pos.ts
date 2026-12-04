import type { App } from "./types";

export const serendipPos: App = {
  slug: "serendip-pos",
  name: "Serendip POS",
  tagline: "Your shop, running smoothly.",
  summary: "A simple point of sale for small shops in Sri Lanka. Sell, print receipts, track stock and see your day at a glance — even offline.",
  description: "Serendip POS is an offline point of sale app for small Sri Lankan businesses. Make sales, manage products and stock, print receipts and review your daily totals.",
  icon: "/apps/serendip-pos/icon.svg",
  theme: "ink",
  eyebrow: "MADE FOR THE EVERYDAY SHOP",
  heroImage: "/apps/serendip-pos/header.jpg",
  features: [
    "Set up your shop with suggested products and photos, or add your own products and prices.",
    "Tap products to sell quickly, or find them by name and barcode.",
    "Sell by item, kilogram, gram or litre, with discounts and delivery charges when needed.",
    "Take cash, card or other payments and print or share a receipt.",
    "Keep an eye on stock, past sales and how much you sold today.",
    "Use it without an account, subscription or internet connection.",
  ],
  screenshots: [
    { file: "shot-02.jpg", description: "Sell quickly from a visual product catalogue" },
    { file: "shot-03.jpg", description: "Review items and totals before completing a sale" },
    { file: "shot-04.jpg", description: "Choose a payment method at checkout" },
    { file: "shot-05.jpg", description: "Print or share a receipt" },
    { file: "shot-06.jpg", description: "Manage your shop's products" },
    { file: "shot-07.jpg", description: "Review sales and daily totals" },
  ],
  notes: "Designed for small shops in Sri Lanka. Your shop information and sales are kept on your device for offline use.",
  questions: [
    { question: "Do I need an account or an internet connection?", answer: "No. You can set up and use Serendip POS offline without creating an account." },
    { question: "How do I change a suggested price?", answer: "Open the product in your catalogue and edit its price to match your shop." },
    { question: "Can I scan a barcode?", answer: "Yes. Use the Scan tab and allow camera access when your phone asks for it." },
    { question: "How do I get help with receipts or a printer?", answer: "Email us with your phone model, printer model and a brief description of what happened. Please avoid sending customer details." },
    { question: "What happens if I remove the app?", answer: "Your shop records are stored on your device. Removing the app or clearing its data may remove those records. Keep copies of any receipts or exports you need." },
  ],
  privacyDate: "4 December 2026",
  privacyIntro: "Serendip POS is an offline point of sale app made by Ada Creations. This policy explains how information used by the app is handled.",
  privacySections: [
    { heading: "Shop and sales information", paragraphs: [
      "The information you enter, such as shop details, products, prices, stock and sales, is stored on your device so the app can work offline. You can use the app without creating an account.",
      "We do not receive your shop records or sales through an account or an app-operated cloud service. If you choose to share or export a receipt or other information, the destination you choose may process it under its own privacy terms.",
    ] },
    { heading: "Device access", paragraphs: [
      "The app may ask for camera access when you scan a barcode. Printing and sharing a receipt may involve a printer or another app you choose. You control these actions through your device and can change permissions in device settings.",
    ] },
    { heading: "Support emails", paragraphs: [
      "If you email us for support, we receive your email address and the information you include in your message. We use it to respond to your request. Please do not send payment card details or sensitive customer information.",
    ] },
    { heading: "Your data and deletion", paragraphs: [
      "You can edit or remove records in the app where those controls are available. Removing the app or clearing its data may erase locally stored records. Keep a copy of business records you need before doing so.",
    ] },
    { heading: "Changes", paragraphs: [
      "We may update this policy as the app changes. The effective date at the top of this page will show when it was last updated.",
    ] },
  ],
};
