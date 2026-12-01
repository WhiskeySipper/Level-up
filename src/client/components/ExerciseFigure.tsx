import { useCallback, useEffect, useState } from 'react'
import type { Exercise } from '../../shared/types'
import { Props } from '../figures/props'
import { illustrationFor, type ResolvedIllustration } from '../figures/registry'
import { VIEW_BOX, lerpPose, solve, type Limb, type Skeleton } from '../figures/rig'

type FigureSize = 'sm' | 'md' | 'lg'

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

/** Pose at a looping 0–1 progress value. Static positions ignore progress. */
function skeletonAt(illustration: ResolvedIllustration, progress: number): Skeleton {
  const { frames } = illustration
  if (illustration.still || frames.length === 1) return solve(frames[0])
  const phase = progress * 2
  const triangle = phase < 1 ? phase : 2 - phase
  const position = easeInOut(triangle) * (frames.length - 1)
  const index = Math.min(Math.floor(position), frames.length - 2)
  const fraction = position - index
  return solve(lerpPose(frames[index], frames[index + 1], fraction))
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    if (typeof window === 'undefined') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

function LimbPaths({ limb, faded }: { limb: Limb; faded: boolean }) {
  const d = (points: { x: number; y: number }[]) =>
    points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ')
  return (
    <g opacity={faded ? 0.4 : 1}>
      <path className="figure__limb" d={d([limb.shoulder, limb.elbow, limb.wrist])} />
      <path className="figure__limb" d={d([limb.hip, limb.knee, limb.ankle])} />
      <path className="figure__limb figure__limb--foot" d={d([limb.ankle, limb.toe])} />
      <g className="figure__joints" opacity={faded ? 0.6 : 1}>
        {[limb.shoulder, limb.elbow, limb.wrist, limb.hip, limb.knee, limb.ankle].map((joint, index) => (
          <circle key={index} cx={joint.x} cy={joint.y} r={1.8} />
        ))}
      </g>
    </g>
  )
}

function SkeletonPaths({ skeleton }: { skeleton: Skeleton }) {
  const { near, far } = skeleton
  return (
    <>
      <LimbPaths limb={far} faded={skeleton.view === 'side'} />
      <g>
        <path
          className="figure__torso"
          d={`M${near.hip.x.toFixed(2)} ${near.hip.y.toFixed(2)} L${far.hip.x.toFixed(2)} ${far.hip.y.toFixed(2)}`}
        />
        <path
          className="figure__torso"
          d={`M${skeleton.pelvis.x.toFixed(2)} ${skeleton.pelvis.y.toFixed(2)} L${skeleton.mid.x.toFixed(
            2,
          )} ${skeleton.mid.y.toFixed(2)} L${skeleton.chest.x.toFixed(2)} ${skeleton.chest.y.toFixed(2)}`}
        />
        <path
          className="figure__torso figure__torso--shoulders"
          d={`M${near.shoulder.x.toFixed(2)} ${near.shoulder.y.toFixed(2)} L${far.shoulder.x.toFixed(
            2,
          )} ${far.shoulder.y.toFixed(2)}`}
        />
        <path
          className="figure__limb"
          d={`M${skeleton.chest.x.toFixed(2)} ${skeleton.chest.y.toFixed(2)} L${skeleton.neck.x.toFixed(
            2,
          )} ${skeleton.neck.y.toFixed(2)}`}
        />
        <circle
          className="figure__head"
          cx={skeleton.head.x.toFixed(2)}
          cy={skeleton.head.y.toFixed(2)}
          r={7}
          transform={`rotate(${skeleton.headAngle.toFixed(1)} ${skeleton.head.x.toFixed(2)} ${skeleton.head.y.toFixed(2)})`}
        />
        <circle className="figure__joints" cx={skeleton.neck.x} cy={skeleton.neck.y} r={1.6} />
        <circle className="figure__joints" cx={skeleton.mid.x} cy={skeleton.mid.y} r={1.4} />
        <circle className="figure__joints" cx={skeleton.chest.x} cy={skeleton.chest.y} r={1.8} />
        <circle className="figure__joints" cx={skeleton.pelvis.x} cy={skeleton.pelvis.y} r={1.8} />
      </g>
      <LimbPaths limb={near} faded={false} />
    </>
  )
}

export function ExerciseFigure({
  exerciseId,
  size = 'md',
  animate = true,
  controls = false,
  label,
  className = '',
  holdAt,
}: {
  exerciseId: string
  size?: FigureSize
  animate?: boolean
  controls?: boolean
  label?: string
  className?: string
  /** Pose to show while not animating, 0 = start, 0.5 = end of the first half-cycle. */
  holdAt?: number
}) {
  const illustration = illustrationFor(exerciseId)
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(animate && !reduced)
  const [runId, setRunId] = useState(0)
  const [progress, setProgress] = useState(holdAt ?? 0)

  const moving = Boolean(animate && illustration && !illustration.still)
  const period = (illustration?.period ?? 4.6) * 1000

  useEffect(() => {
    if (reduced) setPlaying(false)
  }, [reduced])

  useEffect(() => {
    if (!moving || !playing) return
    let frame = 0
    const started = performance.now()
    const tick = (now: number) => {
      setProgress(((now - started) % period) / period)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [moving, playing, period, runId])

  const replay = useCallback(() => {
    setProgress(0)
    setPlaying(true)
    setRunId((value) => value + 1)
  }, [])

  if (!illustration) return null

  const skeleton = skeletonAt(illustration, animate ? progress : (holdAt ?? 0))
  const name = label ?? 'Exercise'

  return (
    <figure className={`figure figure--${size} ${className}`.trim()}>
      <svg
        className="figure__svg"
        viewBox={illustration.viewBox ?? VIEW_BOX}
        role="img"
        aria-label={`${name} demonstration`}
        preserveAspectRatio="xMidYMid meet"
      >
        <Props props={illustration.props} floor={illustration.floor} />
        <SkeletonPaths skeleton={skeleton} />
      </svg>
      {controls && moving && (
        <div className="figure__controls" role="group" aria-label="Animation controls">
          <button
            type="button"
            className="figure__control"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            aria-pressed={playing}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <button type="button" className="figure__control" onClick={replay} aria-label="Replay animation">
            ↺
          </button>
        </div>
      )}
    </figure>
  )
}

/**
 * Figure plus written technique. When a movement has no verified illustration
 * yet, the written instructions are shown on their own rather than a generic pose.
 */
export function ExercisePreview({
  exercise,
  size = 'md',
  controls = false,
  className = '',
}: {
  exercise: Exercise
  size?: FigureSize
  controls?: boolean
  className?: string
}) {
  const illustration = illustrationFor(exercise.id)
  if (!illustration) {
    return (
      <div className="figure-fallback">
        <span className="eyebrow">Technique</span>
        <p>{exercise.startingPosition}</p>
        {exercise.execution[0] && <p className="muted">{exercise.execution[0]}</p>}
      </div>
    )
  }
  return (
    <div className={`figure-stack ${className}`.trim()}>
      <ExerciseFigure exerciseId={exercise.id} size={size} controls={controls} label={exercise.name} />
      {illustration.note && <p className="figure__note">{illustration.note}</p>}
    </div>
  )
}
