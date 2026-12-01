import type { Pose } from './rig'
import type { Prop } from './props'

/**
 * One exercise illustration: an ordered set of keyframes played out and back.
 * Static positions (stretches, holds, planks) use `still: true` and a single
 * representative frame.
 */
export type Illustration = {
  frames: Pose[]
  props?: Prop[]
  /** Full out-and-back cycle in seconds. */
  period?: number
  /** Fraction of the cycle spent resting at each end, 0–0.45. */
  hold?: number
  still?: boolean
  /** Draw the ground line. Off for poses shown from above (lying on the back). */
  floor?: boolean
  /** Frame tighter than the full canvas so a compact pose stays legible. */
  zoom?: { focus: { x: number; y: number }; factor: number }
  /** Short technique reminder displayed under the figure. */
  note?: string
}
