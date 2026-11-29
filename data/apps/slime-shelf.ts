import type { App } from "./types";

export const slimeShelf: App = {
  slug: "slime-shelf",
  name: "Slime Shelf",
  tagline: "A squishy slime toy game",
  summary:
    "Pick a jar of slime and play. Poke it, stretch it, cut it and roll it flat.",
  description:
    "Slime Shelf is a squishy slime toy game. Pick a jar, then poke, stretch, cut and roll glossy, fluffy and sparkly slime.",
  icon: "/apps/slime-shelf/icon.png",
  features: [
    "Choose from a wooden shelf of 20 decorated jars in 5 kinds of slime.",
    "Feel glossy, jelly, fluffy, crunchy and sparkly slimes react differently.",
    "Cut with toy scissors and a knife, and roll flat with a rolling pin.",
    "Earn coins by playing to unlock new jars.",
    "Soft, satisfying sounds for every touch.",
    "Works on phones and tablets. No sign-up, no accounts.",
  ],
  screenshots: [
    { file: "shot-01.png", description: "The shelf of slime jars" },
    { file: "shot-02.png", description: "Twenty slimes to collect" },
    { file: "shot-03.png", description: "Wobbly, glossy jelly" },
    { file: "shot-04.png", description: "Cutting slime with toy scissors" },
    { file: "shot-05.png", description: "Crunchy, fluffy and sparkly slime" },
    { file: "shot-06.png", description: "Rolling slime flat with a rolling pin" },
  ],
  notes:
    "Slime Shelf is free to play and shows ads. It has no in-app purchases and collects no personal information.",
  questions: [
    {
      question: "How do I unlock a new jar?",
      answer:
        "Earn coins by playing with the slime. When you have enough coins, tap a locked jar to unlock it. If you are short on coins you can watch one short video to try a locked jar once.",
    },
    {
      question: "My coins or jars disappeared.",
      answer:
        "Progress is saved only on your device. Uninstalling the app or clearing its data resets it.",
    },
    {
      question: "The app is slow or the screen looks odd.",
      answer:
        "Please update to the latest version and restart the app. If it continues, email us with your device model and system version.",
    },
    {
      question: "Can I turn the sound off?",
      answer: "Yes. Use the sound button in the app, or lower the device volume.",
    },
  ],
  privacyDate: "[date you publish]",
  privacyIntro:
    'Slime Shelf ("the app") is a slime toy game, made by Ada Creations ("we"). This policy explains what information the app handles. We wrote it for players and for parents and guardians.',
  privacySections: [
    {
      heading: "Information we collect",
      paragraphs: [
        "We do not collect any personal information. The app has no accounts, sign-up, chat, contact forms, camera, microphone or location access, and children cannot share anything with other people.",
      ],
    },
    {
      heading: "Information stored on the device",
      paragraphs: [
        "The app saves a few game settings on the device only: the number of coins, which jars are unlocked or have been tried, and whether sound is on. This information never leaves the device and is deleted when the app is uninstalled.",
      ],
    },
    {
      heading: "Advertising",
      paragraphs: [
        "The app shows ads through Google AdMob: a banner at the bottom of the screen, and an optional short video a child can choose to watch to try a locked jar once. We tell Google that the app is directed to children, and we request ads that are suitable for all ages (content rating G).",
        "Because of this, Google does not show personalised (interest-based) ads in the app and does not use the advertising ID. To deliver ads, measure them and prevent fraud, Google may process limited technical information such as IP address, device type, operating system version and app activity related to the ads. Learn more in Google's Privacy Policy (https://policies.google.com/privacy) and How Google uses information from apps that use its services (https://policies.google.com/technologies/partner-sites).",
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: [
        "The app is designed to follow the Google Play Families Policy, Apple's App Store Review Guidelines and children's privacy laws such as COPPA (United States) and GDPR-K (European Union). We do not knowingly collect personal information from children. If you believe information about your child has been collected, contact us and we will delete it.",
      ],
    },
    {
      heading: "In-app purchases",
      paragraphs: [
        "The app has no in-app purchases. Coins are earned only by playing and have no real-money value.",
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
