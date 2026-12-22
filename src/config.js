// Single source of truth for every tunable number. Geometry values are fractions of the table box S.
import { courses } from './data/courses';

export const N = courses.length;          // number of courses (6)
export const STEP = 360 / N;              // degrees between two courses

// Layout / geometry (must match src/styles/layout.css variables)
export const BREAKPOINT = 900;            // px, desktop >= 900
export const RING = 0.3186;               // ring radius / S
export const DISH = 0.297;                // drawn dish diameter / S
export const ACTIVE_ANGLE_DESKTOP = 180;  // 9 o'clock, facing the text on the left
export const ACTIVE_ANGLE_MOBILE = 90;    // bottom of the table

// Turntable engine
export const TAU = 0.16;                  // s, smoothing time constant (no overshoot)
export const DRAG_TAU = 0.05;             // s, follows the finger closely while dragging
export const INTRO_TAU = 0.5;             // s, slow settling at load
export const INTRO_MS = 1600;
export const INTRO_OFFSET = 40;           // deg, the table settles from theta0 + 40
export const WHEEL_GAIN = 0.12;           // deg per wheel unit
export const WHEEL_MAX = 40;              // deg max per wheel event
export const WHEEL_MIN_SWIPE = 8;         // deg needed to change course
export const SNAP_DELAY = 140;            // ms without input before snapping
export const WHEEL_COOLDOWN = 450;        // ms ignoring trackpad inertia after a snap
export const DRAG_THRESHOLD = 5;          // px before a press becomes a drag
export const FLING_S = 0.25;              // s of velocity projected on release
export const FLING_WINDOW_MS = 80;

// Automatic rotation (home table only)
export const AUTO_INTERVAL_MS = 5000;
export const AUTO_TAU = 0.45;              // s, softer glide than manual TAU
export const AUTO_SETTLE_MS = 1800;

// Background music
export const AUDIO_SRC = '/indila.mp3';
export const AUDIO_VOLUME = 0.6;
export const AUDIO_FADE_IN_MS = 1800;
export const AUDIO_FADE_OUT_MS = 700;

// Detail view
export const ZOOM = 1.4;
export const ZOOM_MS = 900;

// Customisation price deltas ($)
export const PRICE_DELTAS = { add: 18, remove: -10, swap: 8 };

export const THETA0 = (active) => active + 90; // table rotation showing course 0 in the active slot
