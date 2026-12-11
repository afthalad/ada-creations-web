import type { App } from "./types";

export const threadline: App = {
  slug: "threadline",
  name: "Threadline",
  tagline: "One line. Every cell.",
  summary:
    "Draw one line through the numbered dots in order and fill every cell of the grid. Quick, calm logic puzzles with a new daily challenge every day.",
  description:
    "Threadline is a one-line logic puzzle game for iPhone. Connect the numbers in order, fill every cell, beat your best time and keep your daily streak alive.",
  icon: "/apps/threadline/icon.png",
  eyebrow: "A CALM PUZZLE, ANYTIME",
  theme: "playful",
  features: [
    "Draw a single line that connects every number in order and passes through every cell.",
    "200 levels that grow from gentle 5×5 grids to tricky 8×8 grids, with walls that block your path.",
    "A fresh Daily Challenge every day, with a streak to keep going.",
    "Earn up to three stars on each level and chase your best time.",
    "Undo, restart and hints for the tough ones.",
    "Light and dark themes, soft sounds, music and haptics, all adjustable.",
    "Optional daily reminders, only if you turn them on. No sign-up, no accounts.",
  ],
  screenshots: [
    { file: "shot-01.png", description: "Home screen with the Daily Challenge" },
    { file: "shot-02.png", description: "Drawing one line through the numbers" },
    { file: "shot-03.png", description: "Three stars for a perfect solve" },
    { file: "shot-04.png", description: "Today's daily puzzle" },
    { file: "shot-05.png", description: "Choosing a level" },
    { file: "shot-06.png", description: "The shop: Threadline Plus, remove ads and hints" },
    { file: "shot-07.png", description: "Dark theme home screen" },
    { file: "shot-08.png", description: "A puzzle in the dark theme" },
  ],
  notes:
    "Threadline is free to play with optional ads. You can remove ads with a one-time purchase, buy hint packs, or subscribe to Threadline Plus for unlimited hints and no ads. There are no accounts and your progress stays on your device.",
  questions: [
    {
      question: "How do I play?",
      answer:
        "Start on 1 and drag your finger to draw a line through 2, 3 and so on, in order. The line can't cross itself or pass through a wall, and the puzzle is solved when the line has filled every cell.",
    },
    {
      question: "How do I get more hints?",
      answer:
        "You start with 3 free hints. You can watch a short video for a free hint, buy a pack of 10 or 50 hints in the Shop, or subscribe to Threadline Plus for unlimited hints.",
    },
    {
      question: "How do I restore my purchases on a new device?",
      answer:
        "Open the Shop and tap Restore purchases, signed in with the same Apple ID you used to buy. Remove ads and Threadline Plus are restored. Hint packs are used up as you play and are saved on the device, so they can't be restored after the app is deleted.",
    },
    {
      question: "How do I cancel Threadline Plus?",
      answer:
        "Threadline Plus renews monthly until you cancel. Open the Settings app on your iPhone, tap your name, then Subscriptions, choose Threadline and tap Cancel Subscription. Cancel at least 24 hours before the renewal date to avoid being charged for the next month.",
    },
    {
      question: "How do I ask for a refund?",
      answer:
        "Purchases are processed by Apple, so refunds are handled by Apple. Visit reportaproblem.apple.com and sign in with your Apple ID to request one.",
    },
    {
      question: "My progress or streak disappeared.",
      answer:
        "Levels, stars, best times and your streak are saved only on your device. Deleting the app or its data resets them.",
    },
    {
      question: "How do I turn reminders, sounds or haptics on or off?",
      answer:
        "Tap the gear button to open Settings. You can switch reminders, sound effects, drawing sounds, music, haptics and the light or dark theme there.",
    },
  ],
  privacyDate: "11 December 2026",
  privacyIntro:
    'Threadline ("the app") is a puzzle game for iPhone and iPad, made by Ada Creations ("we", "us"). This policy explains what information the app handles, why, and the choices you have.',
  privacySections: [
    {
      heading: "Summary",
      paragraphs: [
        "We do not ask for your name, email, phone number or any account. The app does not use your camera, microphone, contacts, photos or location. Your game progress is stored on your device. To show ads and process purchases, the app uses two third-party services, Google AdMob and RevenueCat, which handle limited device and usage information as described below.",
      ],
    },
    {
      heading: "Information stored on your device",
      paragraphs: [
        "The app saves your game data locally on your device: unlocked levels, stars and best times, your daily challenge streak, the number of hints you have, whether you own Remove ads or Threadline Plus, and your settings (theme, sound, music, haptics and reminders). We cannot see this information. It is deleted when you delete the app.",
      ],
    },
    {
      heading: "Advertising (Google AdMob)",
      paragraphs: [
        "The free version of the app shows ads through Google AdMob: an occasional full-screen ad between levels, and an optional short video you can choose to watch for a free hint. Ads are not shown to players who buy Remove ads or subscribe to Threadline Plus, although you can still choose to watch a video for a free hint.",
        "To deliver and measure ads and to prevent fraud, Google may collect and process information such as your IP address, device model, operating system version, app activity related to ads, coarse location derived from your IP address, and an advertising identifier.",
        "On iOS, the app may ask your permission to track your activity across other companies' apps and websites (App Tracking Transparency). Only if you choose Allow may Google use your device's advertising identifier (IDFA) to show more relevant ads. If you choose Ask App Not to Track, the IDFA is not shared and you may still see ads that are less personalised. You can change this at any time in Settings > Privacy & Security > Tracking.",
        "If you are in the European Economic Area, the United Kingdom or Switzerland, or another region where consent is required, the app shows Google's consent form before personalised ads are requested. You can change your choice later from the Privacy options button in the app's Settings, when it is shown.",
        "Learn more in Google's Privacy Policy (https://policies.google.com/privacy) and How Google uses information from apps that use its services (https://policies.google.com/technologies/partner-sites).",
      ],
    },
    {
      heading: "In-app purchases (Apple and RevenueCat)",
      paragraphs: [
        "All payments are processed by Apple through your Apple ID. We never receive your name, card or payment details.",
        "We use RevenueCat to check and restore your purchases. RevenueCat receives an anonymous app user ID it creates, your purchase and subscription history for this app (product, price, currency, dates and transaction identifiers from Apple), and basic device information such as device model, operating system version, app version, country or region, and IP address. This is used only to unlock what you bought, restore it on another device and keep subscriptions working. See RevenueCat's Privacy Policy (https://www.revenuecat.com/privacy).",
      ],
    },
    {
      heading: "Notifications",
      paragraphs: [
        "Daily reminders are off until you turn them on, and iOS asks your permission first. Reminders are scheduled on your device only. We do not run a notification server and do not collect a push token. You can turn reminders off in the app's Settings or in your iPhone's Settings at any time.",
      ],
    },
    {
      heading: "What we do not do",
      paragraphs: [
        "We do not use analytics or crash-reporting services of our own, we do not sell your personal information, and we do not build profiles about you. We only see aggregated, anonymous reports from Apple, Google and RevenueCat, such as total downloads, ad revenue and number of purchases.",
      ],
    },
    {
      heading: "Legal bases (EEA and UK)",
      paragraphs: [
        "Where data protection laws such as the GDPR apply, personalised advertising is based on your consent, which you can withdraw at any time. Non-personalised ads and fraud prevention are based on our legitimate interest in offering the app for free. Purchase processing is necessary to provide what you bought.",
      ],
    },
    {
      heading: "Data retention and your rights",
      paragraphs: [
        "Game data on your device stays until you delete the app. Information held by Google and RevenueCat is kept according to their own policies. Depending on where you live, you may have the right to access, correct or delete personal information, to object to or restrict its use, and to withdraw consent. Because we do not hold an account for you, the quickest way to delete the data we can control is to delete the app. To ask us to delete purchase records held by RevenueCat for your anonymous ID, email us and we will help.",
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: [
        "Threadline is a general-audience puzzle game and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the app, contact us and we will delete it.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If we change this policy we will update this page and the effective date above. If a change is significant we will also mention it in the app update notes.",
      ],
    },
  ],
  termsDate: "11 December 2026",
  termsIntro:
    'These Terms of Use ("Terms") apply to Threadline ("the app"), made by Ada Creations ("we", "us"). By downloading or using the app you agree to these Terms and to Apple\'s Licensed Application End User License Agreement (https://www.apple.com/legal/internet-services/itunes/dev/stdeula/). If you do not agree, please do not use the app.',
  termsSections: [
    {
      heading: "Licence",
      paragraphs: [
        "We grant you a personal, non-exclusive, non-transferable, revocable licence to use the app on Apple devices that you own or control, as permitted by the App Store's Usage Rules. You may not copy, modify, reverse engineer, resell or distribute the app or its content, or use it for any unlawful purpose.",
      ],
    },
    {
      heading: "Threadline Plus subscription",
      paragraphs: [
        "Threadline Plus is an auto-renewing monthly subscription that gives you unlimited hints and removes ads. The price is shown in the app before you buy and may vary by country.",
        "Payment is charged to your Apple ID account when you confirm the purchase. The subscription renews automatically each month at the same price unless it is cancelled at least 24 hours before the end of the current period. Your account will be charged for renewal within 24 hours before the end of the current period.",
        "You can manage or cancel your subscription in your Apple ID account settings (Settings > your name > Subscriptions). Cancelling stops future renewals; you keep Threadline Plus until the end of the period you have already paid for. Deleting the app does not cancel a subscription.",
        "If we offer a free trial or introductory price, it will be shown in the app before you buy, and any unused part of a trial is forfeited when you purchase a subscription.",
      ],
    },
    {
      heading: "Other in-app purchases",
      paragraphs: [
        "Remove ads is a one-time purchase that permanently removes the ads shown between levels on devices that use your Apple ID. You can restore it with Restore purchases in the Shop.",
        "Hint packs (10 hints and 50 hints) are consumable. Hints are used up as you play, are stored on your device, have no cash value, cannot be transferred or exchanged, and cannot be restored if you delete the app or move to a new device.",
        "Free hints earned by watching an optional video ad are a reward within the game and have no monetary value.",
      ],
    },
    {
      heading: "Payments and refunds",
      paragraphs: [
        "All purchases are processed by Apple and are subject to Apple's terms. We do not handle payments and cannot issue refunds ourselves. To request a refund, visit https://reportaproblem.apple.com. Prices may change; any change to a subscription price will be communicated by Apple as required.",
      ],
    },
    {
      heading: "Advertising",
      paragraphs: [
        "The free version of the app shows ads provided by Google AdMob. Ads are provided by third parties and we are not responsible for their content or for any products or services they offer. How ads use information is explained in our Privacy Policy.",
      ],
    },
    {
      heading: "Game content and progress",
      paragraphs: [
        "Your progress is stored only on your device and may be lost if you delete the app, reset your device or change devices. We may add, change or remove levels, features or content in updates. We are not liable for lost progress, hints or streaks.",
      ],
    },
    {
      heading: "Intellectual property",
      paragraphs: [
        "The app, including its puzzles, design, artwork, sounds, text and code, is owned by Ada Creations or its licensors and is protected by copyright and other laws. These Terms do not give you any ownership rights.",
      ],
    },
    {
      heading: "Disclaimer and limitation of liability",
      paragraphs: [
        'The app is provided "as is" and "as available", without warranties of any kind, to the fullest extent permitted by law. We do not promise that the app will always be available, uninterrupted or free of errors.',
        "To the fullest extent permitted by law, Ada Creations will not be liable for any indirect, incidental, special or consequential damages, or for loss of data or progress, arising from your use of the app. Our total liability for any claim relating to the app is limited to the amount you paid us for the app in the 12 months before the claim. Nothing in these Terms limits any rights you have under consumer protection laws that cannot be excluded.",
      ],
    },
    {
      heading: "Apple",
      paragraphs: [
        "These Terms are between you and Ada Creations, not Apple. Apple is not responsible for the app or its content, has no obligation to provide maintenance or support, and is not responsible for any claims relating to the app. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.",
      ],
    },
    {
      heading: "Termination",
      paragraphs: [
        "Your licence ends automatically if you break these Terms. You can stop using the app at any time by deleting it; remember to cancel any active subscription in your Apple ID settings.",
      ],
    },
    {
      heading: "Changes to these Terms",
      paragraphs: [
        "We may update these Terms from time to time. We will post the new version on this page and update the effective date above. Continuing to use the app after a change means you accept the updated Terms.",
      ],
    },
  ],
};
