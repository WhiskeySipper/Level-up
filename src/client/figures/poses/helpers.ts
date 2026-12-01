import { FLOOR_Y, STAND_Y, type ArmPose, type LegPose, type Pose, type Vec } from '../rig'

export const F = FLOOR_Y
/** Ankle height when a foot is flat on the floor. */
export const ANK = FLOOR_Y - 3
export const PELVIS_Y = STAND_Y

/** Toe resting on the floor, for heel raises and toe lifts. */
export const toeOn = (x: number, y = FLOOR_Y - 2): Vec => ({ x, y })

/** Foot planted on the floor. `bend` -1 sends the knee forward (facing right). */
export const foot = (x: number, y = ANK, bend = -1): LegPose => ({ to: { x, y }, bend })

/** Foot resting on a raised surface such as a chair seat. */
export const footOn = (x: number, y: number, bend = -1): LegPose => ({ to: { x, y }, bend })

/** Free leg hanging or swinging from the hip. */
export const leg = (swing: number, knee = 4): LegPose => ({ swing, knee })

/** Hand placed on a surface. */
export const hand = (x: number, y: number, bend = 1): ArmPose => ({ to: { x, y }, bend })

/** Free arm swinging from the shoulder; positive swings forward. */
export const arm = (swing: number, elbow = 8): ArmPose => ({ swing, elbow })

export function side(pelvisX = 100, extra: Partial<Pose> = {}): Pose {
  return {
    view: 'side',
    facing: 1,
    pelvis: { x: pelvisX, y: PELVIS_Y },
    nearLeg: foot(pelvisX + 3),
    farLeg: foot(pelvisX - 4),
    ...extra,
  }
}

export function front(pelvisX = 100, extra: Partial<Pose> = {}): Pose {
  return {
    view: 'front',
    facing: 1,
    pelvis: { x: pelvisX, y: PELVIS_Y },
    nearLeg: foot(pelvisX - 8, ANK, 1),
    farLeg: foot(pelvisX + 8, ANK, -1),
    ...extra,
  }
}
