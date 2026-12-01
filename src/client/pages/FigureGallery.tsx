import { useMemo, useState } from 'react'
import { EXERCISES, PATHWAYS, PATHWAY_ORDER } from '../../shared/catalog'
import { ExerciseFigure } from '../components/ExerciseFigure'
import { illustrationFor } from '../figures/registry'
import { BONES, FLOOR_Y, VIEW_H, VIEW_W, boneLengths, solve } from '../figures/rig'

/**
 * Development-only gallery: every exercise preview on one page, with a rig
 * audit that flags stretched bones, feet through the floor or joints off-canvas.
 */
function audit(exerciseId: string): string[] {
  const illustration = illustrationFor(exerciseId)
  if (!illustration) return ['written technique only']
  const issues: string[] = []
  const expected = [
    BONES.upperArm,
    BONES.forearm,
    BONES.thigh,
    BONES.shin,
    BONES.upperArm,
    BONES.forearm,
    BONES.thigh,
    BONES.shin,
    BONES.torsoLower,
    BONES.torsoUpper,
  ]
  for (const frame of illustration.frames) {
    const skeleton = solve(frame)
    boneLengths(skeleton).forEach((length, index) => {
      if (Math.abs(length - expected[index]) > 0.7) issues.push(`stretched segment (${length.toFixed(1)})`)
    })
    for (const limb of [skeleton.far, skeleton.near]) {
      if (limb.ankle.y > FLOOR_Y + 4) issues.push('ankle below floor')
      const points = [limb.shoulder, limb.elbow, limb.wrist, limb.hip, limb.knee, limb.ankle, limb.toe, skeleton.head]
      for (const point of points) {
        if (point.x < 4 || point.x > VIEW_W - 4 || point.y < 2 || point.y > VIEW_H - 2) issues.push('off canvas')
      }
    }
  }
  return [...new Set(issues)]
}

export function FigureGalleryView() {
  const [pathway, setPathway] = useState<'all' | (typeof PATHWAY_ORDER)[number]>('all')
  const [endPose, setEndPose] = useState(true)
  const [playing, setPlaying] = useState<Record<string, boolean>>({})

  const exercises = useMemo(
    () => EXERCISES.filter((exercise) => pathway === 'all' || exercise.pathway === pathway),
    [pathway],
  )
  const audits = useMemo(
    () => Object.fromEntries(EXERCISES.map((exercise) => [exercise.id, audit(exercise.id)])),
    [],
  )
  const illustrated = EXERCISES.filter((exercise) => illustrationFor(exercise.id)).length
  const flagged = EXERCISES.filter((exercise) => audits[exercise.id].some((issue) => issue !== 'written technique only'))

  return (
    <div className="gallery">
      <header className="page-head">
        <div>
          <span className="eyebrow">Development only</span>
          <h1>Exercise illustration gallery</h1>
          <p className="muted">
            {illustrated} of {EXERCISES.length} exercises have a verified figure. {flagged.length} flagged by the rig
            audit. Click a card to play the movement.
          </p>
        </div>
      </header>

      <div className="gallery__controls">
        <div className="row">
          <button className={`chip-toggle ${pathway === 'all' ? 'is-on' : ''}`} onClick={() => setPathway('all')}>
            All
          </button>
          {PATHWAY_ORDER.map((item) => (
            <button
              key={item}
              className={`chip-toggle ${pathway === item ? 'is-on' : ''}`}
              onClick={() => setPathway(item)}
            >
              {PATHWAYS[item].short}
            </button>
          ))}
        </div>
        <button className={`chip-toggle ${endPose ? 'is-on' : ''}`} onClick={() => setEndPose((value) => !value)}>
          {endPose ? 'Showing end position' : 'Showing start position'}
        </button>
      </div>

      {flagged.length > 0 && (
        <div className="gallery__issues">
          <span className="eyebrow">Rig audit</span>
          <ul>
            {flagged.map((exercise) => (
              <li key={exercise.id}>
                <strong>{exercise.name}</strong> — {audits[exercise.id].join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="gallery__grid">
        {exercises.map((exercise) => {
          const illustration = illustrationFor(exercise.id)
          const issues = audits[exercise.id]
          return (
            <article
              key={exercise.id}
              className={`gallery__card ${illustration ? '' : 'is-missing'}`}
              onClick={() => setPlaying((value) => ({ ...value, [exercise.id]: !value[exercise.id] }))}
            >
              <div className="gallery__figure">
                {illustration ? (
                  <ExerciseFigure
                    exerciseId={exercise.id}
                    size="sm"
                    animate={Boolean(playing[exercise.id])}
                    holdAt={endPose ? 0.5 : 0}
                    label={exercise.name}
                    controls={Boolean(playing[exercise.id])}
                  />
                ) : (
                  <p className="muted">Written technique only</p>
                )}
              </div>
              <div className="gallery__meta">
                <strong>{exercise.name}</strong>
                <span className="mono muted">
                  {exercise.id} · {exercise.pathway} · {illustration?.still ? 'static' : 'animated'}
                </span>
                {issues.length > 0 && <span className="gallery__flag">{issues.join(', ')}</span>}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
