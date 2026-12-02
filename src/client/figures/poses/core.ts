import type { Illustration } from '../types'
import { arm, foot, footOn, hand, leg, side, toeOn } from './helpers'

/** Shared plank geometry: forearms down, body in one line, toes on the floor. */
const forearmPlank = {
  view: 'side' as const,
  pelvis: { x: 94, y: 98 },
  lean: 88,
  nearLeg: foot(54, 110, -1),
  farLeg: foot(50, 110, -1),
  nearToe: toeOn(48, 116),
  farToe: toeOn(44, 116),
  nearArm: hand(142, 115, 1),
  farArm: hand(138, 115, 1),
}

/** High plank with straight arms. */
const highPlank = {
  view: 'side' as const,
  pelvis: { x: 98, y: 84 },
  lean: 81,
  nearLeg: foot(54, 108, -1),
  farLeg: foot(50, 108, -1),
  nearToe: toeOn(48, 115),
  farToe: toeOn(44, 115),
  nearArm: hand(132, 115, 1),
  farArm: hand(128, 115, 1),
}

export const CORE_ILLUSTRATIONS: Record<string, Illustration> = {
  plank: {
    still: true,
    note: 'Elbows under the shoulders, ribs down, glutes and legs tight.',
    frames: [forearmPlank],
  },

  'knee-plank': {
    still: true,
    note: 'Knees down, hips in line with the shoulders, no sagging.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 94, y: 94 },
        lean: 92,
        nearLeg: foot(74, 114, -1),
        farLeg: foot(70, 114, -1),
        nearArm: hand(142, 115, 1),
        farArm: hand(138, 115, 1),
      },
    ],
  },

  'plank-leg-lift': {
    period: 4.2,
    hold: 0.14,
    note: 'Both hips stay level as one leg lifts; no twisting.',
    frames: [
      { ...forearmPlank, farLeg: foot(50, 84, -1) },
      { ...forearmPlank, nearLeg: foot(54, 84, -1) },
    ],
  },

  'plank-shoulder-tap': {
    period: 3.8,
    hold: 0.12,
    note: 'Hips stay still; tap the opposite shoulder with control.',
    frames: [
      { ...highPlank, nearArm: hand(126, 98, 1) },
      { ...highPlank, farArm: hand(122, 98, 1) },
    ],
  },

  'one-arm-plank': {
    still: true,
    note: 'Weight over one hand, the other arm tucked to the chest, shoulders square.',
    frames: [
      {
        ...highPlank,
        nearArm: hand(132, 115, 1),
        farArm: hand(114, 98, 1),
      },
    ],
  },

  'side-plank': {
    still: true,
    note: 'Elbow under the shoulder, hips lifted, body in one line from ankles to head.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 100 },
        lean: 90,
        nearLeg: foot(50, 99, -1),
        farLeg: foot(52, 107, -1),
        nearArm: hand(132, 70, 1),
        farArm: hand(142, 114, 1),
      },
    ],
  },

  'knee-side-plank': {
    still: true,
    note: 'Knees bent to 90 degrees, elbow under the shoulder, hips lifted.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 94 },
        lean: 95,
        nearLeg: foot(72, 110, -1),
        farLeg: foot(74, 108, -1),
        nearArm: hand(132, 64, 1),
        farArm: hand(142, 114, 1),
      },
    ],
  },

  'side-plank-reach': {
    period: 5,
    hold: 0.16,
    note: 'Rotate the ribcage and thread the top arm under the body, then return it up.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 100 },
        lean: 90,
        nearLeg: foot(50, 99, -1),
        farLeg: foot(52, 107, -1),
        nearArm: hand(132, 70, 1),
        farArm: hand(142, 114, 1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 100 },
        lean: 104,
        nearLeg: foot(50, 99, -1),
        farLeg: foot(52, 107, -1),
        nearArm: hand(126, 112, 1),
        farArm: hand(142, 114, 1),
      },
    ],
  },

  'star-plank': {
    still: true,
    note: 'Side plank with feet split wide; top arm and top leg reach up and forward.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 100 },
        lean: 90,
        nearLeg: foot(48, 88, -1),
        farLeg: foot(52, 108, -1),
        nearArm: hand(134, 64, 1),
        farArm: hand(142, 114, 1),
      },
    ],
  },

  'hollow-hold': {
    still: true,
    zoom: { focus: { x: 112, y: 96 }, factor: 1.8 },
    note: 'Lower back pressed down, ribs down, legs and shoulders just off the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 110 },
        lean: 72,
        head: 20,
        nearLeg: foot(64, 84),
        farLeg: foot(66, 88),
        nearArm: hand(162, 80, -1),
        farArm: hand(156, 88, -1),
      },
    ],
  },

  'hollow-hold-knees': {
    still: true,
    zoom: { focus: { x: 112, y: 96 }, factor: 1.8 },
    note: 'Knees tucked in, lower back flat, shoulders off the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 110 },
        lean: 72,
        head: 20,
        nearLeg: { to: { x: 66, y: 104 }, kneeAt: { x: 84, y: 86 } },
        farLeg: { to: { x: 68, y: 100 }, kneeAt: { x: 86, y: 82 } },
        nearArm: hand(162, 80, -1),
        farArm: hand(156, 88, -1),
      },
    ],
  },

  'hollow-hold-extended': {
    still: true,
    zoom: { focus: { x: 112, y: 96 }, factor: 1.75 },
    note: 'Arms overhead lengthen the body; keep the lower back on the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 102, y: 110 },
        lean: 76,
        head: 16,
        nearLeg: foot(58, 86),
        farLeg: foot(60, 90),
        nearArm: hand(168, 80, -1),
        farArm: hand(162, 88, -1),
      },
    ],
  },

  'hollow-rocks': {
    period: 4,
    hold: 0.06,
    zoom: { focus: { x: 112, y: 96 }, factor: 1.8 },
    note: 'Rock from the shoulders, not the head or neck; back stays rounded.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 102, y: 110 },
        lean: 76,
        head: 16,
        nearLeg: foot(58, 86),
        farLeg: foot(60, 90),
        nearArm: hand(162, 74, -1),
        farArm: hand(156, 82, -1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 110 },
        lean: 64,
        head: 22,
        nearLeg: foot(64, 92),
        farLeg: foot(66, 96),
        nearArm: hand(156, 74, -1),
        farArm: hand(150, 82, -1),
      },
    ],
  },

  'lsit-prep': {
    still: true,
    note: 'Hands press down beside the hips; feet stay near the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 106, y: 110 },
        lean: 6,
        nearLeg: foot(132, 112, -1),
        farLeg: foot(136, 110, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
    ],
  },

  'tuck-lsit': {
    still: true,
    note: 'Knees tucked toward the chest, arms straight, shoulders down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 106, y: 110 },
        lean: 4,
        nearLeg: footOn(128, 100, -1),
        farLeg: footOn(132, 98, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
    ],
  },

  'one-leg-lsit': {
    still: true,
    note: 'One leg straight, the other tucked; keep pressing the hands down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 106, y: 110 },
        lean: 3,
        nearLeg: foot(152, 106, -1),
        farLeg: footOn(128, 102, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
    ],
  },

  lsit: {
    still: true,
    note: 'Legs straight and parallel to the floor, toes pointed, arms locked.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 106, y: 110 },
        lean: 2,
        nearLeg: foot(152, 108, -1),
        farLeg: foot(148, 112, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
    ],
  },

  'dead-bug': {
    period: 4.6,
    hold: 0.14,
    zoom: { focus: { x: 107, y: 96 }, factor: 1.7 },
    note: 'Opposite arm and leg lower together; keep the lower back flat.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 110 },
        lean: 90,
        head: 4,
        nearLeg: { to: { x: 78, y: 86 }, kneeAt: { x: 100, y: 80 } },
        farLeg: { to: { x: 76, y: 90 }, kneeAt: { x: 98, y: 84 } },
        nearArm: hand(132, 74, 1),
        farArm: hand(128, 72, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 110 },
        lean: 90,
        head: 4,
        nearLeg: { to: { x: 78, y: 86 }, kneeAt: { x: 100, y: 80 } },
        farLeg: foot(56, 112, 1),
        nearArm: hand(158, 94, -1),
        farArm: hand(128, 72, 1),
      },
    ],
  },

  'lying-leg-raise': {
    period: 4.4,
    hold: 0.14,
    note: 'Legs stay together and straight; press the lower back down as they lower.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 108 },
        lean: 86,
        nearLeg: foot(54, 112, -1),
        farLeg: foot(58, 108, -1),
        nearArm: hand(150, 114, 1),
        farArm: hand(146, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 108 },
        lean: 86,
        nearLeg: foot(84, 64, -1),
        farLeg: foot(88, 60, -1),
        nearArm: hand(150, 114, 1),
        farArm: hand(146, 114, 1),
      },
    ],
  },

  'reverse-crunch': {
    period: 4.2,
    hold: 0.14,
    note: 'Curl the pelvis toward the ribs; the movement is small and controlled.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 88,
        nearLeg: footOn(84, 94, -1),
        farLeg: footOn(88, 90, -1),
        nearArm: hand(148, 114, 1),
        farArm: hand(144, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 100 },
        lean: 84,
        nearLeg: footOn(78, 92, -1),
        farLeg: footOn(82, 88, -1),
        nearArm: hand(148, 114, 1),
        farArm: hand(144, 114, 1),
      },
    ],
  },

  'v-up': {
    period: 4.4,
    hold: 0.14,
    note: 'Reach hands toward the feet without pulling on the neck.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 108 },
        lean: 88,
        nearLeg: foot(54, 112, -1),
        farLeg: foot(58, 108, -1),
        nearArm: hand(156, 110, 1),
        farArm: hand(152, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 108 },
        lean: 55,
        nearLeg: foot(60, 88, -1),
        farLeg: foot(64, 84, -1),
        nearArm: hand(120, 76, 1),
        farArm: hand(116, 82, 1),
      },
    ],
  },

  'superman-hold': {
    still: true,
    note: 'Lift the chest and legs a little; the neck stays long.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -14,
        nearLeg: foot(58, 98, -1),
        farLeg: foot(62, 94, -1),
        nearArm: hand(164, 92, 1),
        farArm: hand(160, 98, 1),
      },
    ],
  },

  'superman-swimmer': {
    period: 4.4,
    hold: 0.1,
    note: 'Alternate opposite arm and leg in small, steady lifts.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -14,
        nearLeg: foot(58, 98, -1),
        farLeg: foot(62, 106, -1),
        nearArm: hand(164, 88, 1),
        farArm: hand(160, 100, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -14,
        nearLeg: foot(58, 106, -1),
        farLeg: foot(62, 96, -1),
        nearArm: hand(164, 100, 1),
        farArm: hand(160, 88, 1),
      },
    ],
  },

  'reverse-plank-hold': {
    still: true,
    note: 'Hands under the shoulders, hips high, head relaxed back.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 92 },
        lean: 120,
        head: 8,
        nearLeg: foot(142, 112, -1),
        farLeg: foot(138, 114, -1),
        nearArm: hand(100, 114, 1),
        farArm: hand(104, 114, 1),
      },
    ],
  },

  'reverse-plank-leg-lift': {
    period: 4.2,
    hold: 0.14,
    note: 'Squeeze the glute to lift one leg; hips stay high.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 92 },
        lean: 120,
        head: 8,
        nearLeg: foot(142, 112, -1),
        farLeg: foot(138, 88, -1),
        nearArm: hand(100, 114, 1),
        farArm: hand(104, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 92 },
        lean: 120,
        head: 8,
        nearLeg: foot(142, 88, -1),
        farLeg: foot(138, 112, -1),
        nearArm: hand(100, 114, 1),
        farArm: hand(104, 114, 1),
      },
    ],
  },
}
