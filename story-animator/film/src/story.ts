// The film's settings and timeline. This is the ONE place every frame number lives.
// 15-second (450 frames @ 30fps) 16:9 Bangladeshi monsoon story: "The Hilsa Heist"
// Note: ElevenLabs voiceover skipped because story-animator requires a paid API / credit-based connector.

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
  title: "The Hilsa Heist",
  fps: FPS,
  width: SHAPE.width,
  height: SHAPE.height,
  durationFrames: 450, // exact 15.0 seconds at 30 fps
  // Local Kokoro-82M narration + ducked explainroo music + procedural SFX mixed to -14 LUFS.
  audio: "audio/mix.wav" as string | null,
};

// Subtitles: [startFrame, endFrame, text]. Storybook captions synced to the visual beats.
export const SUBS: [number, number, string][] = [
  [12, 98, "Monsoon afternoon. Mitu serves steaming fried hilsa beside Dadu."],
  [100, 174, "The moment she turns—Bhutu vaults in and snatches the fish!"],
  [176, 256, "Spoon rattling, the clever cat bolts into the rain-damp goli."],
  [258, 344, "Rafi lunges to block him—and skids on a rainwater puddle!"],
  [346, 434, "Safe atop the brick wall, Bhutu feasts while everyone laughs."],
];

// Story beats by frame. Film.tsx reads these instead of hard-coding numbers.
export const CUES = {
  placePlate: 40,     // Mitu sets the hilsa plate down
  mituTurn: 88,       // Mitu turns to hand Dadu the cloth napkin
  catCrouch: 96,      // Bhutu coils on the wooden-grilled window sill
  catVault: 118,      // Bhutu vaults onto the dining table
  snatchFish: 138,    // Bhutu snatches a piece of fried hilsa
  spoonRattle: 142,   // Steel spoon spins & rattles across the table
  boltOut: 170,       // Bhutu bolts out through the open doorway
  rafiSpot: 230,      // Rafi spots the fleeing cat in the brick goli
  dropUmbrella: 260,  // Rafi drops the umbrella to his side
  rafiLunge: 274,     // Rafi lunges forward to block Bhutu
  rafiSkid: 296,      // Rafi skids slightly on the rainwater puddle
  catWallHop: 304,    // Bhutu hops effortlessly onto the red-brick wall
  catLandWall: 342,   // Bhutu lands proudly on the wall with the fish
  endingLaugh: 366,   // Mitu & Dadu step onto doorway threshold laughing
  end: 450,
};

// Continuous side-by-side world coordinates:
// Interior room: x = 0..1920, y = 0..1080
// Open doorway transition: x = 1800..2100
// Exterior rain-damp brick alleyway (goli): x = 1920..3840, y = 0..1080
export const CAM: [number, number, number, number][] = [
  [0, 930, 520, 1.0],       // Wide interior establishing shot
  [82, 990, 505, 1.08],     // Slight push in as Mitu turns & Bhutu prepares
  [142, 950, 525, 1.16],    // Tight on table heist & rattling spoon
  [175, 1260, 535, 1.08],   // Follow Bhutu bolting toward open doorway
  [225, 2560, 540, 1.04],   // Whip-pan smoothly into the exterior brick goli
  [292, 2860, 555, 1.12],   // Push in on Rafi lunging & skidding at the puddle
  [345, 2940, 530, 1.06],   // Bhutu hops up onto the low red-brick wall
  [450, 2880, 535, 0.99],   // Gentle pull back revealing Mitu, Dadu, Rafi, Bhutu & rickshaw hood
];
