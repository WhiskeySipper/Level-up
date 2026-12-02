import type { Illustration } from '../types'
import { arm, foot, footOn, front, hand, leg, side, toeOn } from './helpers'

/**
 * Lower-body patterns: squats, lunges, calf and tibialis work, bridges and
 * balance. Feet stay planted at fixed coordinates for the whole cycle.
 */
export const LOWER_ILLUSTRATIONS: Record<string, Illustration> = {
  squat: {
    period: 4.4,
    hold: 0.08,
    note: 'Hips back and down, knees over the middle toes, heels down.',
    frames: [
      side(100, { lean: 6, nearArm: arm(14), farArm: arm(12) }),
      {
        view: 'side',
        pelvis: { x: 98, y: 84 },
        lean: 20,
        nearLeg: foot(103),
        farLeg: foot(96),
        nearArm: arm(38),
        farArm: arm(34),
      },
      {
        view: 'side',
        pelvis: { x: 95, y: 95 },
        lean: 30,
        nearLeg: foot(103),
        farLeg: foot(96),
        nearArm: arm(60),
        farArm: arm(56),
      },
    ],
  },

  'narrow-squat': {
    period: 4.4,
    hold: 0.08,
    note: 'Heels close together, knees track over the toes.',
    frames: [
      side(100, { lean: 5, nearLeg: foot(101), farLeg: foot(99), nearArm: arm(12), farArm: arm(10) }),
      {
        view: 'side',
        pelvis: { x: 98, y: 86 },
        lean: 22,
        nearLeg: foot(101),
        farLeg: foot(99),
        nearArm: arm(36),
        farArm: arm(33),
      },
      {
        view: 'side',
        pelvis: { x: 96, y: 96 },
        lean: 32,
        nearLeg: foot(101),
        farLeg: foot(99),
        nearArm: arm(58),
        farArm: arm(54),
      },
    ],
  },

  'tempo-squat': {
    period: 7.2,
    hold: 0.04,
    note: 'Slow down, pause, stand at the same speed.',
    frames: [
      side(100, { lean: 6, nearArm: arm(14), farArm: arm(12) }),
      {
        view: 'side',
        pelvis: { x: 96, y: 93 },
        lean: 28,
        nearLeg: foot(103),
        farLeg: foot(96),
        nearArm: arm(52),
        farArm: arm(48),
      },
    ],
  },

  'pause-squat': {
    period: 5.6,
    hold: 0.26,
    note: 'Hold the bottom for two seconds without bouncing.',
    frames: [
      side(100, { lean: 6, nearArm: arm(14), farArm: arm(12) }),
      {
        view: 'side',
        pelvis: { x: 95, y: 94 },
        lean: 30,
        nearLeg: foot(103),
        farLeg: foot(96),
        nearArm: arm(58),
        farArm: arm(54),
      },
    ],
  },

  'deep-squat-hold': {
    still: true,
    note: 'Sit into the deepest pain-free squat, chest tall, heels down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 95, y: 96 },
        lean: 26,
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearArm: arm(52, 24),
        farArm: arm(48, 34),
      },
    ],
  },

  'assisted-squat': {
    period: 4.6,
    hold: 0.08,
    note: 'Use the doorframe only for balance, not to pull yourself up.',
    props: [{ kind: 'doorway', x: 54, width: 92 }],
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(90, 115, 1),
        farLeg: foot(110, 115, -1),
        nearArm: hand(62, 52, 1),
        farArm: hand(138, 52, -1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 92 },
        lean: 8,
        nearLeg: foot(90, 115, 1),
        farLeg: foot(110, 115, -1),
        nearArm: hand(62, 56, 1),
        farArm: hand(138, 56, -1),
      },
    ],
  },

  'split-squat': {
    period: 4.4,
    hold: 0.08,
    note: 'Long split stance, back heel lifted, torso tall; the back knee drops toward the floor.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 102, y: 76 },
        lean: 5,
        nearLeg: foot(120, 115, -1),
        farLeg: foot(68, 107, -1),
        farToe: toeOn(74, 117),
        nearArm: arm(4),
        farArm: arm(2),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 96 },
        lean: 10,
        nearLeg: foot(120, 115, -1),
        farLeg: foot(68, 107, -1),
        farToe: toeOn(74, 117),
        nearArm: arm(8),
        farArm: arm(6),
      },
    ],
  },

  'supported-split-squat': {
    period: 4.6,
    hold: 0.08,
    note: 'Fingertips on the wall for balance; the legs do the work.',
    props: [{ kind: 'wall', x: 134, top: 26 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 76 },
        lean: 4,
        nearLeg: foot(118, 115, -1),
        farLeg: foot(82, 115, -1),
        nearArm: hand(132, 52, 1),
        farArm: hand(130, 56, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 95 },
        lean: 9,
        nearLeg: foot(118, 115, -1),
        farLeg: foot(82, 115, -1),
        nearArm: hand(132, 52, 1),
        farArm: hand(130, 56, 1),
      },
    ],
  },

  'reverse-lunge': {
    period: 4.6,
    hold: 0.08,
    note: 'Step back softly, rear knee toward the floor, then push through the front heel.',
    frames: [
      side(100, { lean: 2 }),
      {
        view: 'side',
        pelvis: { x: 96, y: 86 },
        lean: 12,
        nearLeg: foot(102, 115, -1),
        farLeg: foot(70, 106, -1),
        farToe: toeOn(76, 116),
        nearArm: arm(10),
        farArm: arm(6),
      },
    ],
  },

  'forward-lunge': {
    period: 4.6,
    hold: 0.08,
    note: 'Step forward under control; front knee tracks over the foot.',
    frames: [
      side(100, { lean: 2 }),
      {
        view: 'side',
        pelvis: { x: 100, y: 88 },
        lean: 14,
        nearLeg: foot(122, 115, -1),
        farLeg: foot(64, 113, 1),
        nearArm: arm(12),
        farArm: arm(8),
      },
    ],
  },

  'bulgarian-split-squat': {
    period: 4.6,
    hold: 0.08,
    note: 'Rear foot on the chair behind you; most weight stays in the front leg.',
    props: [{ kind: 'chair', x: 58, seatY: 92, facing: 1 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 78 },
        lean: 5,
        nearLeg: foot(120, 115, -1),
        farLeg: footOn(80, 90, 1),
        nearArm: arm(6),
        farArm: arm(4),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 96 },
        lean: 12,
        nearLeg: foot(120, 115, -1),
        farLeg: footOn(80, 90, 1),
        nearArm: arm(12),
        farArm: arm(8),
      },
    ],
  },

  'pistol-squat': {
    period: 5,
    hold: 0.12,
    note: 'One leg squats, the other stays straight in front of you.',
    frames: [
      side(100, { lean: 4 }),
      {
        view: 'side',
        pelvis: { x: 100, y: 86 },
        lean: 24,
        nearLeg: foot(103, 115, -1),
        farLeg: footOn(134, 100, -1),
        nearArm: arm(46),
        farArm: arm(42),
      },
      {
        view: 'side',
        pelvis: { x: 98, y: 94 },
        lean: 30,
        nearLeg: foot(103, 115, -1),
        farLeg: footOn(140, 102, -1),
        nearArm: arm(66),
        farArm: arm(62),
      },
    ],
  },

  'assisted-pistol-squat': {
    period: 5,
    hold: 0.12,
    note: 'Hold the frame for balance; keep the free leg straight.',
    props: [{ kind: 'doorway', x: 54, width: 92 }],
    frames: [
      {
        view: 'front',
        pelvis: { x: 92, y: 69 },
        nearLeg: foot(86, 115, 1),
        farLeg: leg(18, 6),
        nearArm: hand(62, 50, 1),
        farArm: hand(138, 50, -1),
      },
      {
        view: 'front',
        pelvis: { x: 92, y: 94 },
        lean: 8,
        nearLeg: foot(86, 115, 1),
        farLeg: leg(72, 8),
        nearArm: hand(62, 54, 1),
        farArm: hand(138, 54, -1),
      },
    ],
  },

  'pistol-squat-negative': {
    period: 6.4,
    hold: 0.1,
    note: 'Lower slowly and stop at the bottom. Step the free foot down to finish.',
    frames: [
      side(100, { lean: 4 }),
      {
        view: 'side',
        pelvis: { x: 99, y: 93 },
        lean: 29,
        nearLeg: foot(103, 115, -1),
        farLeg: footOn(138, 102, -1),
        nearArm: arm(62),
        farArm: arm(58),
      },
    ],
  },

  'calf-raise': {
    period: 3.4,
    hold: 0.12,
    note: 'Fingertips on the wall for balance; rise onto the balls of the feet and lower slowly.',
    props: [{ kind: 'wall', x: 134, top: 22 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearToe: toeOn(109),
        farToe: toeOn(103),
        nearArm: hand(131, 56, 1),
        farArm: hand(129, 60, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 62 },
        nearLeg: foot(103, 108, -1),
        farLeg: foot(96, 108, -1),
        nearToe: toeOn(109),
        farToe: toeOn(103),
        nearArm: hand(131, 56, 1),
        farArm: hand(129, 60, 1),
      },
    ],
  },

  'slow-calf-raise': {
    period: 5.6,
    hold: 0.14,
    note: 'Two seconds up, two seconds down, full range.',
    frames: [
      side(100, { nearToe: toeOn(109), farToe: toeOn(103) }),
      {
        view: 'side',
        pelvis: { x: 100, y: 61 },
        nearLeg: foot(103, 107, -1),
        farLeg: foot(96, 107, -1),
        nearToe: toeOn(109),
        farToe: toeOn(103),
        nearArm: arm(4),
        farArm: arm(2),
      },
    ],
  },

  'single-leg-calf-raise': {
    period: 3.6,
    hold: 0.12,
    note: 'Stand on one foot, fingertips on the wall, and rise onto the ball of that foot.',
    props: [{ kind: 'wall', x: 134, top: 22 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(104, 115, -1),
        farLeg: leg(26, 46),
        nearToe: toeOn(110),
        nearArm: hand(131, 56, 1),
        farArm: hand(129, 60, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 61 },
        nearLeg: foot(104, 107, -1),
        farLeg: leg(30, 50),
        nearToe: toeOn(110),
        nearArm: hand(131, 56, 1),
        farArm: hand(129, 60, 1),
      },
    ],
  },

  'tib-raise': {
    period: 3.6,
    hold: 0.12,
    note: 'Back against the wall, weight on the heels; lift the front of both feet.',
    props: [{ kind: 'wall', x: 95, top: 20 }],
    frames: [
      side(100, { nearToe: toeOn(109), farToe: toeOn(103) }),
      {
        view: 'side',
        pelvis: { x: 100, y: 68 },
        lean: -3,
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearToe: toeOn(104, 105),
        farToe: toeOn(98, 105),
        nearArm: arm(2),
        farArm: arm(0),
      },
    ],
  },

  'slow-tib-raise': {
    period: 5.4,
    hold: 0.14,
    note: 'Slow lift, slow lower with the heel glued to the floor.',
    props: [{ kind: 'wall', x: 95, top: 20 }],
    frames: [
      side(100, { nearToe: toeOn(109), farToe: toeOn(103) }),
      {
        view: 'side',
        pelvis: { x: 100, y: 68 },
        lean: -3,
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearToe: toeOn(104, 103),
        farToe: toeOn(98, 103),
        nearArm: arm(2),
        farArm: arm(0),
      },
    ],
  },

  'single-leg-tib-raise': {
    period: 4,
    hold: 0.12,
    note: 'Stand on one leg near the wall and lift the toes of the standing foot.',
    props: [{ kind: 'wall', x: 95, top: 20 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(104, 115, -1),
        farLeg: foot(94, 112, -1),
        nearToe: toeOn(110),
        farToe: toeOn(88, 116),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 68 },
        lean: -2,
        nearLeg: foot(104, 115, -1),
        farLeg: foot(94, 112, -1),
        nearToe: toeOn(105, 105),
        farToe: toeOn(88, 116),
      },
    ],
  },

  'single-leg-stand': {
    still: true,
    note: 'Weight on one foot, the other foot just off the floor, hips level.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(104, 109, -1),
        nearArm: arm(4),
        farArm: arm(2),
      },
    ],
  },

  'single-leg-stand-eyes-closed': {
    still: true,
    note: 'Same position with the eyes closed. Step out if you lose balance.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(104, 109, -1),
        nearArm: arm(2),
        farArm: arm(0),
      },
    ],
  },

  'single-leg-hip-hinge': {
    period: 4.8,
    hold: 0.14,
    note: 'Hinge at the hip over a soft standing leg; the free leg follows the torso.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearArm: arm(6),
        farArm: arm(4),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 76 },
        lean: 66,
        nearLeg: foot(104, 115, -1),
        farLeg: footOn(62, 84, 1),
        nearArm: arm(72),
        farArm: arm(68),
      },
    ],
  },

  'glute-bridge': {
    period: 4,
    hold: 0.14,
    zoom: { focus: { x: 110, y: 100 }, factor: 2.1 },
    note: 'Ribs down, squeeze the glutes, push through the heels.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 105 },
        lean: 90,
        head: 22,
        nearLeg: foot(80, 115, 1),
        farLeg: foot(76, 115, 1),
        nearArm: hand(100, 116, 1),
        farArm: hand(96, 116, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 86 },
        lean: 143,
        head: -53,
        nearLeg: foot(80, 115, 1),
        farLeg: foot(76, 115, 1),
        nearArm: hand(94, 116, 1),
        farArm: hand(90, 116, 1),
      },
    ],
  },

  'single-leg-glute-bridge': {
    period: 4.2,
    hold: 0.16,
    zoom: { focus: { x: 106, y: 94 }, factor: 1.9 },
    note: 'One foot planted, the other knee stays in line with the hips.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 105 },
        lean: 90,
        head: 22,
        nearLeg: foot(80, 115, 1),
        farLeg: foot(74, 78),
        nearArm: hand(100, 116, 1),
        farArm: hand(96, 116, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 86 },
        lean: 143,
        head: -53,
        nearLeg: foot(80, 115, 1),
        farLeg: foot(68, 62),
        nearArm: hand(94, 116, 1),
        farArm: hand(90, 116, 1),
      },
    ],
  },

  'elevated-hip-thrust': {
    period: 4.2,
    hold: 0.14,
    note: 'Upper back on the chair, ribs down, drive the hips up through the heels.',
    props: [{ kind: 'step', x: 124, y: 92, width: 34 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 106, y: 100 },
        lean: 74,
        head: -40,
        nearLeg: foot(80, 115, -1),
        farLeg: foot(76, 115, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 109, y: 77 },
        lean: 120,
        head: -40,
        nearLeg: foot(80, 115, -1),
        farLeg: foot(76, 115, -1),
        nearArm: hand(120, 114, 1),
        farArm: hand(116, 114, 1),
      },
    ],
  },

  'horse-stance': {
    still: true,
    note: 'Wide stance, knees pushed out over the toes, torso tall.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 82 },
        nearLeg: foot(74, 115, 1),
        farLeg: foot(126, 115, -1),
        nearArm: arm(0, 62),
        farArm: arm(0, 62),
      },
    ],
  },

  'deep-horse-stance': {
    still: true,
    note: 'Sit deeper between the heels; keep the chest lifted.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 93 },
        nearLeg: foot(74, 115, 1),
        farLeg: foot(126, 115, -1),
        nearArm: arm(0, 66),
        farArm: arm(0, 66),
      },
    ],
  },

  'horse-stance-pulse': {
    period: 2.8,
    hold: 0.1,
    note: 'Small pulses in the low horse stance without losing the knee position.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 88 },
        nearLeg: foot(74, 115, 1),
        farLeg: foot(126, 115, -1),
        nearArm: arm(0, 64),
        farArm: arm(0, 64),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 92 },
        nearLeg: foot(74, 115, 1),
        farLeg: foot(126, 115, -1),
        nearArm: arm(0, 64),
        farArm: arm(0, 64),
      },
    ],
  },

  'cossack-squat': {
    period: 4.6,
    hold: 0.12,
    note: 'Shift over the bent leg, keep the other leg straight with the foot flexed.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 76 },
        nearLeg: foot(72, 115, 1),
        farLeg: foot(128, 115, -1),
        nearArm: arm(0, 24),
        farArm: arm(0, 20),
      },
      {
        view: 'front',
        pelvis: { x: 84, y: 92 },
        lean: -8,
        nearLeg: foot(72, 115, 1),
        farLeg: foot(138, 112, -1),
        nearArm: arm(0, 30),
        farArm: arm(0, 26),
      },
    ],
  },

  '90-90-hip-switch': {
    period: 4.8,
    hold: 0.16,
    note: 'Sit tall with both knees bent to 90 degrees, then rotate both knees to the other side.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 102, y: 112 },
        lean: 4,
        nearLeg: footOn(126, 112, -1),
        farLeg: footOn(112, 104, 1),
        nearArm: arm(26),
        farArm: arm(22),
      },
      {
        view: 'side',
        pelvis: { x: 102, y: 112 },
        lean: -4,
        nearLeg: footOn(118, 104, -1),
        farLeg: footOn(132, 112, 1),
        nearArm: arm(18),
        farArm: arm(14),
      },
    ],
  },
}
