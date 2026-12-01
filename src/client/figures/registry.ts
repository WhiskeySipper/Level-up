import type { Prop } from './props'
import { resolve, type ResolvedPose } from './rig'
import type { Illustration } from './types'
import { CORE_ILLUSTRATIONS } from './poses/core'
import { LOWER_ILLUSTRATIONS } from './poses/lower'
import { MOBILITY_ILLUSTRATIONS } from './poses/mobility'
import { PUSH_ILLUSTRATIONS } from './poses/push'

/**
 * Central illustration registry, keyed by exercise id. Every entry keeps its
 * own pose definition; nothing is inferred from category, so an illustration
 * only appears when that specific movement has been drawn and checked.
 */
const DEFINITIONS: Record<string, Illustration> = {
  ...LOWER_ILLUSTRATIONS,
  ...PUSH_ILLUSTRATIONS,
  ...CORE_ILLUSTRATIONS,
  ...MOBILITY_ILLUSTRATIONS,
}

export type ResolvedIllustration = {
  id: string
  frames: ResolvedPose[]
  props: Prop[]
  period: number
  hold: number
  still: boolean
  note?: string
}

export const ILLUSTRATIONS: Record<string, ResolvedIllustration> = Object.fromEntries(
  Object.entries(DEFINITIONS).map(([id, definition]) => [
    id,
    {
      id,
      frames: definition.frames.map(resolve),
      props: definition.props ?? [],
      period: definition.period ?? 4.6,
      hold: definition.hold ?? 0.1,
      still: definition.still ?? definition.frames.length === 1,
      note: definition.note,
    },
  ]),
)

export function illustrationFor(exerciseId: string): ResolvedIllustration | undefined {
  return ILLUSTRATIONS[exerciseId]
}

export const ILLUSTRATION_IDS = Object.keys(ILLUSTRATIONS).sort()
