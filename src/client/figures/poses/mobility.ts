import type { Illustration } from '../types'
import { arm, foot, footOn, hand, side } from './helpers'

/** Mobility, flexibility, posture and balance positions. */
export const MOBILITY_ILLUSTRATIONS: Record<string, Illustration> = {
  'wall-stand': {
    still: true,
    note: 'Heels, hips and head near the wall; ribs stacked over the pelvis.',
    props: [{ kind: 'wall', x: 98, top: 20 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 103, y: 69 },
        lean: -2,
        nearLeg: foot(106, 115, -1),
        farLeg: foot(101, 115, -1),
        nearArm: arm(2),
        farArm: arm(0),
      },
    ],
  },

  'wall-angels': {
    period: 5.2,
    hold: 0.12,
    note: 'Back and arms stay close to the wall while the arms travel overhead.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(71, 24, -1),
        farArm: hand(129, 24, 1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(80, 8, -1),
        farArm: hand(120, 8, 1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(90, 4, -1),
        farArm: hand(110, 4, 1),
      },
    ],
  },

  'wall-angels-pause': {
    period: 6,
    hold: 0.26,
    note: 'Slide the arms up and pause at the highest comfortable point, then at the bottom.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(90, 4, -1),
        farArm: hand(110, 4, 1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(71, 24, -1),
        farArm: hand(129, 24, 1),
      },
    ],
  },

  't-hold': {
    still: true,
    note: 'Arms straight out at shoulder height, palms down, shoulders relaxed.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(62, 40, 1),
        farArm: hand(138, 40, -1),
      },
    ],
  },

  't-hold-pulses': {
    period: 2.6,
    hold: 0.04,
    note: 'Small pulses at the end of the reach; the ribcage stays down.',
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(64, 38, 1),
        farArm: hand(136, 38, -1),
      },
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(60, 44, 1),
        farArm: hand(140, 44, -1),
      },
    ],
  },

  'prone-t-raise': {
    still: true,
    note: 'Face down, arms reaching away from the body and slightly lifted.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -12,
        nearLeg: foot(58, 104, -1),
        farLeg: foot(62, 108, -1),
        nearArm: hand(162, 98, 1),
        farArm: hand(158, 102, 1),
      },
    ],
  },

  'prone-angel': {
    period: 5.6,
    hold: 0.16,
    note: 'Arms slide from overhead to the sides; the chest stays lightly lifted.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -12,
        nearLeg: foot(58, 104, -1),
        farLeg: foot(62, 108, -1),
        nearArm: hand(168, 88, 1),
        farArm: hand(164, 92, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 106 },
        lean: 80,
        head: -12,
        nearLeg: foot(58, 104, -1),
        farLeg: foot(62, 108, -1),
        nearArm: hand(120, 112, 1),
        farArm: hand(116, 112, 1),
      },
    ],
  },

  'cat-cow': {
    period: 5,
    hold: 0.14,
    note: 'Move slowly between a rounded back and a lifted chest, following the breath.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 66,
        head: -28,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 48,
        head: 20,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
    ],
  },

  'thread-the-needle': {
    period: 5.4,
    hold: 0.18,
    note: 'From all fours, slide one arm under the body and rest the shoulder down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 57,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
      {
        view: 'side',
        pelvis: { x: 100, y: 98 },
        lean: 74,
        head: 16,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(116, 116, 1),
        farArm: hand(132, 114, 1),
      },
    ],
  },

  'open-book': {
    period: 5,
    hold: 0.18,
    note: 'Lie on your side with knees bent; open the top arm across the body and follow it with your eyes.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 104 },
        lean: 90,
        nearLeg: footOn(86, 112, -1),
        farLeg: footOn(88, 104, -1),
        nearArm: hand(128, 100, 1),
        farArm: hand(128, 96, 1),
      },
      {
        view: 'side',
        pelvis: { x: 104, y: 104 },
        lean: 90,
        nearLeg: footOn(86, 112, -1),
        farLeg: footOn(88, 104, -1),
        nearArm: hand(152, 96, 1),
        farArm: hand(154, 84, 1),
      },
    ],
  },

  'hip-flexor-stretch': {
    still: true,
    note: 'Half-kneeling, tuck the pelvis under, then ease the hips forward.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 96, y: 86 },
        lean: 4,
        nearLeg: foot(118, 115, -1),
        farLeg: foot(74, 114, -1),
        nearArm: hand(116, 84, 1),
        farArm: hand(112, 86, 1),
      },
    ],
  },

  'half-kneeling-hip-flexor': {
    still: true,
    note: 'Reach the same-side arm overhead and lean away from the kneeling leg.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 96, y: 86 },
        lean: 2,
        nearLeg: foot(118, 115, -1),
        farLeg: foot(74, 114, -1),
        nearArm: hand(100, 22, 1),
        farArm: hand(98, 26, 1),
      },
    ],
  },

  'pigeon-stretch': {
    still: true,
    note: 'Lie on your back, cross one ankle over the other knee and draw the supporting thigh in.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 108 },
        lean: 86,
        nearLeg: footOn(100, 88, -1),
        farLeg: footOn(84, 112, -1),
        nearArm: hand(114, 92, 1),
        farArm: hand(110, 96, 1),
      },
    ],
  },

  'standing-hamstring-stretch': {
    still: true,
    note: 'Hinge from the hip over a straight front leg; back stays long.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 98, y: 80 },
        lean: 62,
        head: -10,
        nearLeg: foot(128, 115, -1),
        farLeg: foot(92, 115, -1),
        nearArm: hand(130, 100, 1),
        farArm: hand(126, 102, 1),
      },
    ],
  },

  'single-leg-hamstring-stretch': {
    still: true,
    note: 'Lie on your back, hold behind the thigh and straighten the leg gently.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 108 },
        lean: 85,
        nearLeg: foot(118, 66, -1),
        farLeg: foot(58, 110, -1),
        nearArm: hand(124, 74, 1),
        farArm: hand(120, 78, 1),
      },
    ],
  },

  'seated-forward-fold': {
    still: true,
    note: 'Sit tall, hinge forward from the hips and reach toward the feet with a long spine.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 92, y: 106 },
        lean: 70,
        head: 8,
        nearLeg: foot(138, 110, -1),
        farLeg: foot(134, 108, -1),
        nearArm: hand(134, 104, 1),
        farArm: hand(130, 101, 1),
      },
    ],
  },

  'ankle-dorsiflexion-wall': {
    still: true,
    note: 'Front heel stays down as the knee travels toward the wall.',
    props: [{ kind: 'wall', x: 144, top: 24 }],
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 90 },
        lean: 14,
        nearLeg: foot(130, 115, -1),
        farLeg: foot(76, 112, -1),
        nearArm: hand(126, 86, 1),
        farArm: hand(122, 88, 1),
      },
    ],
  },

  'deep-squat-ankle-rock': {
    period: 4.6,
    hold: 0.12,
    note: 'Slowly rock the knees forward over the toes while the heels stay down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 95, y: 95 },
        lean: 26,
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearArm: hand(120, 84, 1),
        farArm: hand(116, 88, 1),
      },
      {
        view: 'side',
        pelvis: { x: 97, y: 95 },
        lean: 40,
        nearLeg: foot(103, 115, -1),
        farLeg: foot(96, 115, -1),
        nearArm: hand(126, 82, 1),
        farArm: hand(122, 86, 1),
      },
    ],
  },

  'prone-cobra': {
    still: true,
    note: 'Face down, arms by your sides, thumbs turned out; lift the chest slightly and keep the neck long.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 104, y: 108 },
        lean: 74,
        head: -6,
        nearLeg: foot(60, 110, -1),
        farLeg: foot(56, 106, -1),
        nearArm: hand(118, 108, 1),
        farArm: hand(114, 104, 1),
      },
    ],
  },

  'doorway-chest-stretch': {
    still: true,
    note: 'Forearms on the frame, elbows at shoulder height, step through gently.',
    props: [{ kind: 'doorway', x: 56, width: 88 }],
    frames: [
      {
        view: 'front',
        pelvis: { x: 100, y: 69 },
        nearLeg: foot(92, 115, 1),
        farLeg: foot(108, 115, -1),
        nearArm: hand(59, 33, 1),
        farArm: arm(4),
      },
    ],
  },

  
}
