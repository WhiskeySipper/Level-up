/**
 * Anatomical stick-figure rig.
 *
 * Poses are authored as contact points (planted feet, supported hands, pelvis
 * position) plus free-limb angles. Every joint is then solved from a single set
 * of bone lengths, so segments can never stretch between arbitrary coordinates
 * and no limb can become disconnected.
 */

export type Vec = { x: number; y: number }
export type View = 'front' | 'side'
export type Facing = 1 | -1

export const VIEW_W = 200
export const VIEW_H = 140
export const VIEW_BOX = `0 0 ${VIEW_W} ${VIEW_H}`
/** Ground line drawn on every illustration. */
export const FLOOR_Y = 118

/** Bone lengths shared by every figure. Ratios stay human and constant. */
export const BONES = {
  torso: 30,
  /** The spine is solved as two segments so a rounded or arched back is possible. */
  torsoLower: 14,
  torsoUpper: 16,
  neck: 6,
  headRadius: 7,
  shoulderOffset: 5,
  hipOffset: 4.5,
  upperArm: 19,
  forearm: 17,
  hand: 3.5,
  thigh: 24,
  shin: 22,
  foot: 7,
} as const

/** Pelvis height for a neutral standing figure. */
export const STAND_Y = FLOOR_Y - 3 - BONES.shin - BONES.thigh

export type ArmPose =
  | { to: Vec; bend?: number }
  | { swing: number; elbow?: number }

export type LegPose =
  | {
      to: Vec
      bend?: number
      /** Pin the knee direction from the hip (folded legs read better than pure IK). */
      kneeAt?: Vec
    }
  | { swing: number; knee?: number }

export type Pose = {
  view?: View
  facing?: Facing
  /** Pelvis (hip) centre. */
  pelvis: Vec
  /** Torso rotation in degrees; positive leans toward the facing direction. */
  lean?: number
  /** Extra bend of the upper torso relative to the lower spine, in degrees. */
  spine?: number
  /** Extra head tilt in degrees. */
  head?: number
  nearArm?: ArmPose
  farArm?: ArmPose
  nearLeg?: LegPose
  farLeg?: LegPose
  /** Optional toe position, for heel raises and toe lifts. */
  nearToe?: Vec
  farToe?: Vec
}

export type ResolvedLimb = { to: Vec; bend: number; kneeAt?: Vec }

export type ResolvedPose = {
  view: View
  facing: Facing
  pelvis: Vec
  lean: number
  spine: number
  head: number
  nearArm: ResolvedLimb
  farArm: ResolvedLimb
  nearLeg: ResolvedLimb
  farLeg: ResolvedLimb
  nearToe?: Vec
  farToe?: Vec
}

export type Limb = {
  shoulder: Vec
  elbow: Vec
  wrist: Vec
  handTip: Vec
  hip: Vec
  knee: Vec
  ankle: Vec
  toe: Vec
}

export type Skeleton = {
  view: View
  facing: Facing
  pelvis: Vec
  /** Midpoint of the spine, where the two torso segments meet. */
  mid: Vec
  chest: Vec
  neck: Vec
  head: Vec
  headAngle: number
  near: Limb
  far: Limb
}

const rad = (deg: number) => (deg * Math.PI) / 180

export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y })
export const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y })
export const mul = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k })
export const dot = (a: Vec) => Math.sqrt(a.x * a.x + a.y * a.y)
export const norm = (a: Vec): Vec => {
  const d = dot(a) || 1
  return { x: a.x / d, y: a.y / d }
}
export const rotate = (v: Vec, deg: number): Vec => {
  const c = Math.cos(rad(deg))
  const s = Math.sin(rad(deg))
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c }
}
const lerpVec = (a: Vec, b: Vec, t: number): Vec => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
})
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/**
 * Two-segment inverse kinematics. The joint is placed at a fixed distance from
 * both the root and the target, so the two bones keep their true lengths; the
 * bend sign decides which side of the root→target line the joint sits on.
 */
export function twoBone(root: Vec, target: Vec, l1: number, l2: number, bend: number): Vec {
  const delta = sub(target, root)
  const distance = clamp(dot(delta), Math.abs(l1 - l2) + 0.4, l1 + l2 - 0.2)
  const dir = norm(delta)
  const along = (l1 * l1 - l2 * l2 + distance * distance) / (2 * distance)
  const height = Math.sqrt(Math.max(0, l1 * l1 - along * along))
  const perp = { x: -dir.y, y: dir.x }
  const sign = bend >= 0 ? 1 : -1
  return add(add(root, mul(dir, along)), mul(perp, height * sign))
}

/** Torso direction: `lean` degrees away from vertical toward the facing side. */
function torsoVector(lean: number, facing: Facing): Vec {
  return { x: Math.sin(rad(lean)) * facing, y: -Math.cos(rad(lean)) }
}

type Anchor = {
  mid: Vec
  chest: Vec
  lateral: Vec
  shoulder: Record<'near' | 'far', Vec>
  hip: Record<'near' | 'far', Vec>
}

function anchors(pose: Pick<Pose, 'pelvis' | 'lean' | 'spine' | 'view' | 'facing'>): Anchor {
  const view = pose.view ?? 'side'
  const facing = pose.facing ?? 1
  const lean = pose.lean ?? 0
  const spine = pose.spine ?? 0
  const lowerDir = torsoVector(lean, facing)
  const upperDir = torsoVector(lean + spine, facing)
  const mid = add(pose.pelvis, mul(lowerDir, BONES.torsoLower))
  const chest = add(mid, mul(upperDir, BONES.torsoUpper))
  // Front view: shoulders and hips sit either side of the body centre line.
  // Side view: only a small depth offset, so overlapping limbs stay readable.
  const lateral =
    view === 'front'
      ? rotate({ x: 1, y: 0 }, (lean + spine) * facing)
      : { x: facing * 1.4, y: 0 }
  const nearSign = view === 'front' ? -1 : 0.5
  const farSign = view === 'front' ? 1 : -0.5
  const shoulderOffset = view === 'front' ? BONES.shoulderOffset : BONES.shoulderOffset * 0.28
  const hipOffset = view === 'front' ? BONES.hipOffset : BONES.hipOffset * 0.22
  return {
    mid,
    chest,
    lateral,
    shoulder: {
      near: add(chest, mul(lateral, shoulderOffset * nearSign)),
      far: add(chest, mul(lateral, shoulderOffset * farSign)),
    },
    hip: {
      near: add(pose.pelvis, mul(lateral, hipOffset * nearSign)),
      far: add(pose.pelvis, mul(lateral, hipOffset * farSign)),
    },
  }
}

function resolveArm(arm: ArmPose | undefined, shoulder: Vec, facing: Facing): ResolvedLimb {
  if (!arm) {
    // Relaxed hanging arm with a soft elbow.
    const dir = { x: Math.sin(rad(5)) * facing, y: Math.cos(rad(5)) }
    const elbowDir = rotate(dir, -6 * facing)
    return {
      to: add(shoulder, add(mul(dir, BONES.upperArm), mul(elbowDir, BONES.forearm))),
      bend: 1,
    }
  }
  if ('to' in arm) return { to: arm.to, bend: arm.bend ?? 1 }
  const dir = { x: Math.sin(rad(arm.swing)) * facing, y: Math.cos(rad(arm.swing)) }
  const elbowDir = rotate(dir, -(arm.elbow ?? 4) * facing)
  return {
    to: add(shoulder, add(mul(dir, BONES.upperArm), mul(elbowDir, BONES.forearm))),
    bend: 1,
  }
}

function resolveLeg(leg: LegPose | undefined, hip: Vec, facing: Facing): ResolvedLimb {
  if (!leg) {
    const thighDir = { x: 0, y: 1 }
    const shinDir = rotate(thighDir, 3)
    return {
      to: add(hip, add(mul(thighDir, BONES.thigh), mul(shinDir, BONES.shin))),
      bend: -1,
    }
  }
  if ('to' in leg) return { to: leg.to, bend: leg.bend ?? -1, kneeAt: leg.kneeAt }
  const thighDir = { x: Math.sin(rad(leg.swing)) * facing, y: Math.cos(rad(leg.swing)) }
  const shinDir = rotate(thighDir, leg.knee ?? 3)
  return {
    to: add(hip, add(mul(thighDir, BONES.thigh), mul(shinDir, BONES.shin))),
    bend: -1,
  }
}

/** Turn an authored pose into fixed IK targets (used for animation blending). */
export function resolve(pose: Pose): ResolvedPose {
  const view = pose.view ?? 'side'
  const facing = pose.facing ?? 1
  const a = anchors({ pelvis: pose.pelvis, lean: pose.lean, spine: pose.spine, view, facing })
  return {
    view,
    facing,
    pelvis: pose.pelvis,
    lean: pose.lean ?? 0,
    spine: pose.spine ?? 0,
    head: pose.head ?? 0,
    nearArm: resolveArm(pose.nearArm, a.shoulder.near, facing),
    farArm: resolveArm(pose.farArm, a.shoulder.far, facing),
    nearLeg: resolveLeg(pose.nearLeg, a.hip.near, facing),
    farLeg: resolveLeg(pose.farLeg, a.hip.far, facing),
    nearToe: pose.nearToe,
    farToe: pose.farToe,
  }
}

export function solve(resolved: ResolvedPose): Skeleton {
  const { view, facing, pelvis, lean, spine } = resolved
  const a = anchors({ pelvis, lean, spine, view, facing })
  const upperDir = torsoVector(lean + spine, facing)
  const neck = add(a.chest, mul(upperDir, BONES.neck))
  const headAngle = lean + spine + resolved.head
  const head = add(a.chest, mul(torsoVector(headAngle, facing), BONES.neck + BONES.headRadius + 1.5))

  const limbFor = (side: 'near' | 'far'): Limb => {
    const arm = side === 'near' ? resolved.nearArm : resolved.farArm
    const leg = side === 'near' ? resolved.nearLeg : resolved.farLeg
    const shoulder = a.shoulder[side]
    const hip = a.hip[side]
    // Contacts that are out of reach are pulled to the full limb length, so a
    // segment is never drawn longer than its bone.
    const wrist = reachable(shoulder, arm.to, BONES.upperArm + BONES.forearm)
    const elbow = twoBone(shoulder, wrist, BONES.upperArm, BONES.forearm, arm.bend)
    // A pinned knee keeps the thigh at full length and lets the shin follow the
    // authored foot target, so a folded leg can be drawn without stretching.
    const knee = leg.kneeAt
      ? add(hip, mul(norm(sub(leg.kneeAt, hip)), BONES.thigh))
      : twoBone(hip, reachable(hip, leg.to, BONES.thigh + BONES.shin), BONES.thigh, BONES.shin, leg.bend)
    const ankle = leg.kneeAt
      ? add(knee, mul(norm(sub(leg.to, knee)), BONES.shin))
      : reachable(hip, leg.to, BONES.thigh + BONES.shin)
    const handDir = norm(sub(wrist, elbow))
    const footDir =
      view === 'front'
        ? norm({ x: side === 'near' ? -1 : 1, y: 0.5 })
        : norm({ x: facing, y: 0.35 })
    const toeOverride = side === 'near' ? resolved.nearToe : resolved.farToe
    const toe = toeOverride ?? add(ankle, mul(footDir, BONES.foot))
    return {
      shoulder,
      elbow,
      wrist,
      handTip: add(wrist, mul(handDir, BONES.hand)),
      hip,
      knee,
      ankle,
      toe,
    }
  }

  return {
    view,
    facing,
    pelvis,
    mid: a.mid,
    chest: a.chest,
    neck,
    head,
    headAngle,
    near: limbFor('near'),
    far: limbFor('far'),
  }
}

function blendToe(a: Vec | undefined, b: Vec | undefined, t: number): Vec | undefined {
  if (!a && !b) return undefined
  if (a && b) return lerpVec(a, b, t)
  return t < 0.5 ? a : b
}

export function reachable(root: Vec, target: Vec, reach: number): Vec {
  const delta = sub(target, root)
  const distance = dot(delta)
  const limit = reach - 0.2
  if (distance <= limit) return target
  return add(root, mul(norm(delta), limit))
}

export function lerpPose(a: ResolvedPose, b: ResolvedPose, t: number): ResolvedPose {
  const blend = (p: ResolvedLimb, q: ResolvedLimb): ResolvedLimb => ({
    to: lerpVec(p.to, q.to, t),
    bend: t < 0.5 ? p.bend : q.bend,
    kneeAt: p.kneeAt && q.kneeAt ? lerpVec(p.kneeAt, q.kneeAt, t) : t < 0.5 ? p.kneeAt : q.kneeAt,
  })
  const blendAngle = (x: number, y: number) => x + (y - x) * t
  return {
    view: t < 0.5 ? a.view : b.view,
    facing: t < 0.5 ? a.facing : b.facing,
    pelvis: lerpVec(a.pelvis, b.pelvis, t),
    lean: blendAngle(a.lean, b.lean),
    spine: blendAngle(a.spine, b.spine),
    head: blendAngle(a.head, b.head),
    nearArm: blend(a.nearArm, b.nearArm),
    farArm: blend(a.farArm, b.farArm),
    nearLeg: blend(a.nearLeg, b.nearLeg),
    farLeg: blend(a.farLeg, b.farLeg),
    nearToe: blendToe(a.nearToe, b.nearToe, t),
    farToe: blendToe(a.farToe, b.farToe, t),
  }
}

/** Every segment length in a skeleton; used by the dev gallery to assert rig integrity. */
export function boneLengths(skeleton: Skeleton): number[] {
  const out: number[] = []
  for (const limb of [skeleton.far, skeleton.near]) {
    out.push(
      dot(sub(limb.elbow, limb.shoulder)),
      dot(sub(limb.wrist, limb.elbow)),
      dot(sub(limb.knee, limb.hip)),
      dot(sub(limb.ankle, limb.knee)),
    )
  }
  out.push(dot(sub(skeleton.mid, skeleton.pelvis)), dot(sub(skeleton.chest, skeleton.mid)))
  return out
}
