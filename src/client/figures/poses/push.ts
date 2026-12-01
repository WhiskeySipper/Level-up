import type { Illustration } from '../types'
import { arm, foot, footOn, hand, side, toeOn } from './helpers'

/**
 * Pressing patterns. Hands stay on their wall or floor contact for the whole
 * cycle, so the elbows bend while the feet and hips hold position.
 */
export const PUSH_ILLUSTRATIONS: Record<string, Illustration> = {
  'wall-pushup': {
    period: 4.2,
    hold: 0.1,
    note: 'Hands on the wall at shoulder height, feet back, one straight line from heels to head.',
    props: [{ kind: 'wall', x: 152, top: 24 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 94, y: 84 },
        lean: 42,
        nearLeg: foot(64, 115, -1),
        farLeg: foot(60, 115, -1),
        nearArm: hand(149, 56, 1),
        farArm: hand(147, 62, 1),
      },
      {
        view: 'side',
        pelvis: { x: 102, y: 88 },
        lean: 40,
        nearLeg: foot(64, 115, -1),
        farLeg: foot(60, 115, -1),
        nearArm: hand(149, 56, 1),
        farArm: hand(147, 62, 1),
      },
    ],
  },

  'incline-wall-pushup': {
    period: 4.2,
    hold: 0.1,
    note: 'Walk the feet further back until the body is one straight line, then lower the chest to the wall.',
    props: [{ kind: 'wall', x: 152, top: 24 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 92, y: 88 },
        lean: 45,
        nearLeg: foot(54, 115, -1),
        farLeg: foot(50, 115, -1),
        nearArm: hand(149, 66, 1),
        farArm: hand(147, 72, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 91 },
        lean: 43,
        nearLeg: foot(54, 115, -1),
        farLeg: foot(50, 115, -1),
        nearArm: hand(149, 66, 1),
        farArm: hand(147, 72, 1),
      },
    ],
  },

  'knee-pushup': {
    period: 4.2,
    hold: 0.1,
    note: 'Knees on the floor, hips in line with the shoulders, ribs down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 105, y: 96 },
        lean: 55,
        nearLeg: foot(82, 113, -1),
        farLeg: foot(78, 113, -1),
        nearArm: hand(133, 115, 1),
        farArm: hand(133, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 105, y: 96 },
        lean: 80,
        nearLeg: foot(82, 113, -1),
        farLeg: foot(78, 113, -1),
        nearArm: hand(133, 115, 1),
        farArm: hand(133, 115, 1),
      },
    ],
  },

  'standard-pushup': {
    period: 4.2,
    hold: 0.1,
    note: 'Hands under the shoulders, body in one line, chest between the hands.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 84 },
        lean: 81,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 97 },
        lean: 88,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'tempo-pushup': {
    period: 7,
    hold: 0.05,
    note: 'Three seconds down, three seconds up, no sagging at the hips.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 84 },
        lean: 81,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 96 },
        lean: 87,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'pause-pushup': {
    period: 5.4,
    hold: 0.26,
    note: 'Pause just above the floor for two seconds before pressing up.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 84 },
        lean: 81,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 98 },
        lean: 89,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'diamond-pushup': {
    period: 4.4,
    hold: 0.1,
    note: 'Hands close together, elbows close to the ribs, chest to the hands.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 84 },
        lean: 81,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(130, 115, 1),
        farArm: hand(130, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 97 },
        lean: 88,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(130, 115, 1),
        farArm: hand(130, 115, 1),
      },
    ],
  },

  'decline-pushup': {
    period: 4.4,
    hold: 0.1,
    note: 'Feet elevated on the step; hips stay stacked, no arching.',
    props: [{ kind: 'step', x: 44, y: 88, width: 26 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 86 },
        lean: 74,
        nearLeg: foot(62, 88, -1),
        farLeg: foot(58, 88, -1),
        nearArm: hand(132, 115, 1),
        farArm: hand(132, 115, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 93 },
        lean: 96,
        nearLeg: foot(62, 88, -1),
        farLeg: foot(58, 88, -1),
        nearArm: hand(132, 115, 1),
        farArm: hand(132, 115, 1),
      },
    ],
  },

  'archer-pushup': {
    period: 4.8,
    hold: 0.1,
    note: 'Wide hands: lower toward the bent arm while the other arm stays long and straight.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 108, y: 84 },
        lean: 82,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(163, 112, 1),
        farArm: hand(136, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 98, y: 90 },
        lean: 86,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(163, 112, 1),
        farArm: hand(136, 114, 1),
      },
    ],
  },

  'halfway-hold-pushup': {
    still: true,
    note: 'Hold halfway down with the ribs down and elbows at 45 degrees.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 90 },
        lean: 84,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'bottom-hold-pushup': {
    still: true,
    note: 'Hold just above the floor without resting on the joints.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 98 },
        lean: 89,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'low-hold-pushup': {
    still: true,
    note: 'Lowest pain-free hold. Stop the set if the lower back sags.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 100 },
        lean: 91,
        nearLeg: foot(62, 108, -1),
        farLeg: foot(58, 108, -1),
        nearToe: toeOn(58, 116),
        farToe: toeOn(54, 116),
        nearArm: hand(134, 115, 1),
        farArm: hand(134, 115, 1),
      },
    ],
  },

  'pike-hold': {
    still: true,
    note: 'Hips high, straight arms, head between the arms, heels reaching down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 103, y: 70 },
        lean: 105,
        head: 34,
        nearLeg: foot(90, 114, -1),
        farLeg: foot(86, 114, -1),
        nearArm: hand(133, 114, 1),
        farArm: hand(130, 114, 1),
      },
    ],
  },

  'pike-pushup-knees': {
    period: 4.4,
    hold: 0.1,
    note: 'Knees down, hips high, crown of the head toward the hands.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 92 },
        lean: 62,
        head: 80,
        nearLeg: foot(80, 114, -1),
        farLeg: foot(76, 114, -1),
        nearArm: hand(127, 114, 1),
        farArm: hand(127, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 92 },
        lean: 85,
        head: 60,
        nearLeg: foot(80, 114, -1),
        farLeg: foot(76, 114, -1),
        nearArm: hand(127, 114, 1),
        farArm: hand(127, 114, 1),
      },
    ],
  },

  'pike-pushup': {
    period: 4.6,
    hold: 0.1,
    note: 'Hips stay high; the elbows bend and the head travels toward the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 103, y: 70 },
        lean: 105,
        head: 34,
        nearLeg: foot(90, 114, -1),
        farLeg: foot(86, 114, -1),
        nearArm: hand(133, 114, 1),
        farArm: hand(130, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 103, y: 70 },
        lean: 128,
        head: 30,
        nearLeg: foot(90, 114, -1),
        farLeg: foot(86, 114, -1),
        nearArm: hand(133, 114, 1),
        farArm: hand(130, 114, 1),
      },
    ],
  },

  'elevated-pike-pushup': {
    period: 4.6,
    hold: 0.1,
    note: 'Feet on the step make the pike steeper and the press harder.',
    props: [{ kind: 'step', x: 34, y: 88, width: 26 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 70 },
        lean: 104,
        head: 34,
        nearLeg: footOn(66, 88, -1),
        farLeg: footOn(62, 88, -1),
        nearArm: hand(133, 114, 1),
        farArm: hand(130, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 70 },
        lean: 126,
        head: 30,
        nearLeg: footOn(66, 88, -1),
        farLeg: footOn(62, 88, -1),
        nearArm: hand(133, 114, 1),
        farArm: hand(130, 114, 1),
      },
    ],
  },

  'pike-pushup-deficit': {
    period: 4.6,
    hold: 0.1,
    note: 'Hands on the low step increase the range. Keep the hips high.',
    props: [{ kind: 'step', x: 116, y: 108, width: 28 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 76 },
        lean: 106,
        head: 34,
        nearLeg: foot(74, 114, -1),
        farLeg: foot(72, 114, -1),
        nearArm: hand(132, 108, 1),
        farArm: hand(129, 108, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 76 },
        lean: 126,
        head: 30,
        nearLeg: foot(74, 114, -1),
        farLeg: foot(72, 114, -1),
        nearArm: hand(132, 108, 1),
        farArm: hand(129, 108, 1),
      },
    ],
  },

  'wall-plank-hold': {
    still: true,
    note: 'Hands on the floor, feet on the wall, body close to parallel with the floor.',
    props: [{ kind: 'wall', x: 64, top: 14 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 110, y: 78 },
        lean: 88,
        nearLeg: footOn(68, 80, 1),
        farLeg: footOn(66, 76, 1),
        nearToe: toeOn(63, 82),
        farToe: toeOn(62, 78),
        nearArm: hand(140, 114, 1),
        farArm: hand(136, 114, 1),
      },
    ],
  },

  'wall-handstand-hold': {
    still: true,
    note: 'Stack the shoulders over the hands; heels rest lightly on the wall.',
    props: [{ kind: 'wall', x: 144, top: 18 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 118, y: 48 },
        lean: 175,
        nearLeg: foot(136, 22, 1),
        farLeg: foot(132, 26, 1),
        nearToe: toeOn(141, 18),
        farToe: toeOn(137, 22),
        nearArm: hand(120, 114, 1),
        farArm: hand(124, 114, 1),
      },
    ],
  },

  'freestanding-handstand': {
    still: true,
    note: 'Balanced on the hands, body stacked in one line. Practise near a wall.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 120, y: 48 },
        lean: 180,
        nearLeg: foot(120, 2, 1),
        farLeg: foot(116, 6, 1),
        nearToe: toeOn(126, 2),
        farToe: toeOn(122, 6),
        nearArm: hand(120, 114, 1),
        farArm: hand(124, 114, 1),
      },
    ],
  },

  'wrist-prep': {
    period: 4.4,
    hold: 0.12,
    note: 'Palms on the floor in front of you; rock gently forward and back over the wrists.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 52,
        nearLeg: footOn(80, 114, -1),
        farLeg: footOn(76, 114, -1),
        nearArm: hand(130, 110, 1),
        farArm: hand(127, 110, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 66,
        head: 10,
        nearLeg: footOn(80, 114, -1),
        farLeg: footOn(76, 114, -1),
        nearArm: hand(130, 110, 1),
        farArm: hand(127, 110, 1),
      },
    ],
  },

  'chin-tuck': {
    still: true,
    note: 'Draw the chin straight back, long neck, eyes level.',
    frames: [
      side(100, { lean: -2, head: -10, nearArm: arm(2), farArm: arm(0) }),
    ],
  },

  'full-body-warmup': {
    period: 5.6,
    hold: 0.12,
    note: 'Reach tall, then flow through the shoulders and hips without forcing range.',
    frames: [
      side(100, { nearArm: arm(8), farArm: arm(6) }),
      side(100, {
        lean: -3,
        nearArm: arm(168, 6),
        farArm: arm(164, 8),
      }),
      side(100, {
        lean: 18,
        nearArm: arm(96, 10),
        farArm: arm(92, 12),
      }),
    ],
  },
}
