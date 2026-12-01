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
    zoom: { focus: { x: 105, y: 92 }, factor: 1.7 },
    period: 5.6,
    hold: 0.16,
    note: 'Hands and knees stay planted. Round the spine and tuck the chin, then drop the belly and lift the chest and gaze.',
    frames: [
      {
        // Cat: spine rounded toward the ceiling, chest tucked, chin in.
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 44,
        spine: 30,
        head: 56,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
      {
        // Cow: belly drops toward the floor, chest opens, gaze lifts.
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 70,
        spine: -16,
        head: 6,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
    ],
  },

  'thread-the-needle': {
    period: 5.8,
    hold: 0.2,
    zoom: { focus: { x: 106, y: 96 }, factor: 1.8 },
    note: 'From all fours, slide one arm palm-up under the body and lower that shoulder and ear toward the floor. Hips stay level.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 57,
        spine: 0,
        head: 10,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(128, 114, 1),
        farArm: hand(125, 114, 1),
      },
      {
        // Threading arm slides under the chest; the other hand keeps supporting.
        view: 'side',
        pelvis: { x: 100, y: 94 },
        lean: 66,
        spine: 18,
        head: 50,
        nearLeg: foot(79, 115, -1),
        farLeg: foot(75, 115, -1),
        nearArm: hand(108, 116, 1),
        farArm: hand(136, 114, 1),
      },
    ],
  },

  'open-book': {
    period: 5.6,
    hold: 0.2,
    zoom: { focus: { x: 112, y: 96 }, factor: 1.9 },
    note: 'Lie on your side with hips and knees bent to 90 degrees and arms together in front. Open the top arm across your chest and follow it with your eyes.',
    frames: [
      {
        // Side-lying: both knees up and stacked, both arms reaching forward together.
        view: 'side',
        pelvis: { x: 82, y: 110 },
        lean: 90,
        spine: 0,
        head: 0,
        nearLeg: { to: { x: 98, y: 120 }, bend: -1, kneeAt: { x: 98, y: 96 } },
        farLeg: { to: { x: 104, y: 118 }, bend: -1, kneeAt: { x: 102, y: 94 } },
        nearArm: hand(144, 112, 1),
        farArm: hand(132, 120, 1),
      },
      {
        // The top arm sweeps up and back over the chest; the bottom knee stays down.
        view: 'side',
        pelvis: { x: 82, y: 110 },
        lean: 90,
        spine: -6,
        head: 14,
        nearLeg: { to: { x: 98, y: 120 }, bend: -1, kneeAt: { x: 98, y: 96 } },
        farLeg: { to: { x: 104, y: 118 }, bend: -1, kneeAt: { x: 102, y: 94 } },
        nearArm: hand(114, 78, 1),
        farArm: hand(132, 120, 1),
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
    zoom: { focus: { x: 108, y: 96 }, factor: 2.1 },
    note: 'Lie on your back, cross one ankle over the opposite knee, then draw the supporting thigh toward your chest. Keep the head and shoulders down.',
    frames: [
      {
        view: 'side',
        pelvis: { x: 92, y: 110 },
        lean: 88,
        spine: 0,
        head: 2,
        // Supporting leg: thigh up, foot flat on the floor near the glutes.
        farLeg: { to: { x: 120, y: 110 }, bend: -1, kneeAt: { x: 110, y: 86 } },
        // Crossed leg: knee up and back, shin lying across the supporting thigh.
        nearLeg: { to: { x: 120, y: 104 }, bend: -1, kneeAt: { x: 95, y: 88 } },
        nearArm: hand(104, 100, 1),
        farArm: hand(108, 97, 1),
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
