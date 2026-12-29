// Native 9:16 portrait social media reel — ONE place every frame number lives.
// "Shita's Horizon" (শিতার দিগন্ত) — 65.0s (1950 frames @ 30fps) 1080x1920 Bangla reel
// Voiced locally in Bangla with indic-tiny-tts-bengali (female) + explainroo warm music & SFX.

export const FPS = 30;
export const OFFSET = 15;

export const SHAPES = {
  "16:9": { width: 1920, height: 1080 },
  "9:16": { width: 1080, height: 1920 },
  "4:5": { width: 1080, height: 1350 },
  "1:1": { width: 1080, height: 1080 },
} as const;

const SHAPE = SHAPES["9:16"];

export const STORY = {
  title: "Shita's Horizon Reel (Bangla 9:16)",
  fps: FPS,
  width: SHAPE.width,
  height: SHAPE.height,
  durationFrames: 1950, // exact 65.0 seconds @ 30 fps
  audio: "audio/mix.wav" as string | null,
};

// Subtitles matched exactly to indic-tiny-tts-bengali timings.json (using "লো" past-tense endings)
export const SUBS: [number, number, string][] = [
  [15, 237, "ঢাকার ছোট্ট এক ঘরে, শ্যামলা সুন্দরী শিতা দেয়ালের বিশ্বমানচিত্রের দিকে তাকিয়ে স্বপ্ন দেখত পৃথিবী ঘোরার।"],
  [252, 385, "কিন্তু মাথায় ছিলো অনেক দায়িত্ব, আর হাতে ছিলো খুব কম টাকা।"],
  [399, 570, "তার স্বপ্ন ছিলো স্বামী দেবার সাথে ঘুরে বেড়ানো, আর অসংখ্য সুন্দর স্মৃতি গড়া।"],
  [591, 777, "কিন্তু চশমা আর লবণ-মরিচ দাড়ির সুদর্শন দেবা ছিলো ভীষণ দায়িত্বশীল এক গেম ডেভেলপার।"],
  [791, 914, "কাজের চাপে আর কোডের দুনিয়ায় সে চব্বিশ ঘণ্টাই ডুবে থাকত।"],
  [932, 1086, "শিতার ছোট্ট লাল ক্যামেরাটা তাই দিনের পর দিন বিলের পাশে চুপচাপ পড়ে থাকত।"],
  [1107, 1244, "অবশেষে এক সোনালি সকালে, শিতা নিলো এক সাহসী সিদ্ধান্ত।"],
  [1256, 1416, "চাকরি ছেড়ে, হলুদ ব্যাকপ্যাক কাঁধে নিয়ে সে বেরিয়ে পড়লো নিজের স্বপ্নের পথে।"],
  [1433, 1586, "বাংলাদেশের কুয়াশাচ্ছন্ন সবুজ পাহাড়ে সে বানালো তার প্রথম ট্রাভেল ভ্লগ।"],
  [1602, 1665, "আপলোড করতেই এলো দশ হাজার ভিউ!"],
  [1688, 1861, "আর এক বছর পর, শিতা হয়ে উঠলো বাংলাদেশের এক প্রতিশ্রুতিশীল ট্রাভেল ভ্লগার।"],
];

// Story beats keyed directly to the spoken Bangla lines
export const CUES = {
  s1Start: 0,
  billsFocus: 248,
  dreamStart: 396,
  dreamEnd: 576,

  s2Start: 582,
  devClose: 788,
  cameraShelf: 926,

  s3Start: 1096,
  quitJob: 1250,

  s4Start: 1424,
  uploadPop: 1596,

  s5Start: 1680,
  end: 1950,
};

// Native 1080x1920 portrait camera keyframes (gentle zooms, never cropping characters!)
export const CAM_S1: [number, number, number, number][] = [
  [0, 540, 960, 1.0],
  [248, 535, 935, 1.04],
  [380, 620, 1065, 1.12], // subtle push toward bills, coin jar & red camera
  [582, 540, 920, 1.01],  // open tall frame for dream cloud bubble
];

export const CAM_S2: [number, number, number, number][] = [
  [582, 540, 960, 1.0],
  [788, 575, 950, 1.06],
  [922, 600, 930, 1.11],  // push gently toward dual monitors & 24/7 clock
  [1096, 485, 815, 1.18], // settle toward untouched red camera beside bills on upper shelf
];

export const CAM_S3: [number, number, number, number][] = [
  [1096, 540, 960, 1.0],
  [1250, 520, 985, 1.06], // highlight resignation envelope + ID badge + Shita
  [1424, 575, 950, 1.02], // follow Shita stepping into golden sunrise doorway
];

export const CAM_S4: [number, number, number, number][] = [
  [1424, 540, 960, 1.0],
  [1594, 530, 930, 1.05],
  [1680, 545, 910, 1.02], // showcase misty hills + Shita + 10K views card
];

export const CAM_S5: [number, number, number, number][] = [
  [1680, 540, 960, 1.04],
  [1840, 540, 950, 1.0],
  [1950, 540, 945, 0.99],
];
