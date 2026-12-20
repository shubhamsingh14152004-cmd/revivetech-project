export const brandRepairGuides = {
  "google-pixel": {
    name: "Google Pixel",
    detail: "For Pixel display issues, note whether touch and fingerprint recognition still work. If the camera bar is cracked, describe whether the camera image is affected too.",
    question: "What should I check before a Pixel screen assessment?",
    answer: "Note whether the display shows lines, whether touch works and whether fingerprint recognition works. Share the exact Pixel model because display and sensor parts vary.",
  },
  "oneplus": {
    name: "OnePlus",
    detail: "If a OnePlus display shows a green line, record whether it appears across apps and during startup. For fast-charging issues, mention the charger and cable used.",
    question: "What should I report about a green line on my OnePlus?",
    answer: "Describe when the line appeared and whether it remains on the startup screen. A technician can assess the display before recommending a repair.",
  },
  "oppo": {
    name: "Oppo",
    detail: "Oppo phones can have different charging systems across models. Keep the model number and charger details handy when asking about a charging fault.",
    question: "Why does my Oppo model number matter?",
    answer: "Screen, battery and charging components can differ between models. Find the model in Settings if the phone starts, or check the original box.",
  },
  "motorola": {
    name: "Motorola",
    detail: "Motorola model names can include a generation or variant. Share the full model name when asking about a display or battery so the team can check compatible options.",
    question: "How can I identify my Motorola model for repair?",
    answer: "Check Settings and About phone if the device starts. If it does not, look for the model on the original packaging and share the symptoms.",
  },
} as const;

export type BrandRepairKey = keyof typeof brandRepairGuides;
