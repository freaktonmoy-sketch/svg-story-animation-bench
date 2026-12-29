// The film's settings and timeline — ONE place every frame number lives.
// "Shita's Horizon" (শিতার দিগন্ত) — 65.0s (1950 frames @ 30fps) 16:9 Bangladeshi storybook film
// Voiced locally in Bangla with indic-tiny-tts-bengali (female) + explainroo warm music & SFX.

export const FPS = 30;
export const OFFSET = 15;

export const SHAPES = {
  "16:9": { width: 1920, height: 1080 },
  "9:16": { width: 1080, height: 1920 },
  "4:5": { width: 1080, height: 1350 },
  "1:1": { width: 1080, height: 1080 },
} as const;

const SHAPE = SHAPES["16:9"];

export const STORY = {
  title: "Shita's Horizon (Bangla)",
  fps: FPS,
  width: SHAPE.width,
  height: SHAPE.height,
  durationFrames: 1950, // exact 65.0 seconds @ 30 fps
  audio: "audio/mix.wav" as string | null,
};

// Subtitles matched exactly to indic-tiny-tts-bengali timings.json
export const SUBS: [number, number, string][] = [
  [15, 240, "ঢাকার ছোট্ট এক ঘরে, শ্যামলা সুন্দরী শিতা দেয়ালের বিশ্বমানচিত্রের দিকে তাকিয়ে স্বপ্ন দেখত পৃথিবী ঘোরার।"],
  [252, 388, "কিন্তু মাথায় ছিল অনেক দায়িত্ব, আর হাতে ছিল খুব কম টাকা।"],
  [399, 574, "তার স্বপ্ন ছিল স্বামী দেবার সাথে ঘুরে বেড়ানো, আর অসংখ্য সুন্দর স্মৃতি গড়া।"],
  [591, 782, "কিন্তু চশমা আর লবণ-মরিচ দাড়ির সুদর্শন দেবা ছিল ভীষণ দায়িত্বশীল এক গেম ডেভেলপার।"],
  [791, 918, "কাজের চাপে আর কোডের দুনিয়ায় সে চব্বিশ ঘণ্টাই ডুবে থাকত।"],
  [932, 1090, "শিতার ছোট্ট লাল ক্যামেরাটা তাই দিনের পর দিন বিলের পাশে চুপচাপ পড়ে থাকত।"],
  [1107, 1248, "অবশেষে এক সোনালি সকালে, শিতা নিল এক সাহসী সিদ্ধান্ত।"],
  [1256, 1418, "চাকরি ছেড়ে, হলুদ ব্যাকপ্যাক কাঁধে নিয়ে সে বেরিয়ে পড়ল নিজের স্বপ্নের পথে।"],
  [1433, 1590, "বাংলাদেশের কুয়াশাচ্ছন্ন সবুজ পাহাড়ে সে বানাল তার প্রথম ট্রাভেল ভ্লগ।"],
  [1602, 1670, "আপলোড করতেই এল দশ হাজার ভিউ!"],
  [1688, 1875, "আর এক বছর পর, শিতা হয়ে উঠল বাংলাদেশের এক প্রতিশ্রুতিশীল ট্রাভেল ভ্লগার।"],
];

// Story beats keyed directly to the spoken Bangla lines
export const CUES = {
  // Scene 1: Dream & World Map (Dhaka dusk room)
  s1Start: 0,
  billsFocus: 250,        // L1: responsibilities & limited money
  dreamStart: 396,        // L2: dream of travelling with Deba & creating memories
  dreamEnd: 576,

  // Scene 2: Deba the 24/7 Game Developer
  s2Start: 582,           // L3: Deba (handsome, salt-grey beard, spectacles)
  devClose: 788,          // L4: buried in code & game dev 24/7
  cameraShelf: 926,       // L5: little red camera untouched beside bills

  // Scene 3: The Courageous Decision (Sunrise & Quitting Job)
  s3Start: 1096,          // L6: golden morning, courageous decision
  quitJob: 1250,          // L7: resignation letter, office badge down, yellow backpack on!

  // Scene 4: First Travel Vlog in Bangladesh's Hills & 10K Views!
  s4Start: 1424,          // L8: misty green hills of Bangladesh, filming first vlog
  uploadPop: 1596,        // L9: hits upload -> 10,000 views!

  // Scene 5: One Year Later — Promising Travel Vlogger of Bangladesh
  s5Start: 1680,          // L10: golden sunset river, nouka boat, 1 year later badge + Deba smiling proudly
  end: 1950,
};

// Camera keyframes per scene (all within 1920x1080 local scene coordinates)
export const CAM_S1: [number, number, number, number][] = [
  [0, 960, 520, 1.0],
  [248, 920, 505, 1.05],
  [380, 1080, 580, 1.15], // push slightly toward bills & coin jar
  [582, 955, 510, 1.03],  // open up for dream bubble above
];

export const CAM_S2: [number, number, number, number][] = [
  [582, 960, 535, 1.0],
  [788, 1010, 525, 1.08],
  [922, 1090, 510, 1.16], // close on glowing dual monitors & 24/7 clock
  [1096, 600, 610, 1.24], // settle on untouched red camera beside bills
];

export const CAM_S3: [number, number, number, number][] = [
  [1096, 960, 530, 1.0],
  [1250, 940, 525, 1.08],
  [1424, 1030, 520, 1.02],
];

export const CAM_S4: [number, number, number, number][] = [
  [1424, 960, 540, 1.0],
  [1594, 920, 515, 1.07],
  [1680, 980, 505, 1.03],
];

export const CAM_S5: [number, number, number, number][] = [
  [1680, 960, 535, 1.05],
  [1850, 960, 525, 1.0],
  [1950, 960, 518, 0.98],
];
