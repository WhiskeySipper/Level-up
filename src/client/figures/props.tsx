import { FLOOR_Y, VIEW_W, type Vec } from './rig'

/** Equipment and surfaces drawn behind the figure. */
export type Prop =
  | { kind: 'floor' }
  | { kind: 'wall'; x: number; top?: number }
  | { kind: 'chair'; x: number; seatY: number; facing?: 1 | -1 }
  | { kind: 'step'; x: number; y: number; width?: number }
  | { kind: 'doorway'; x: number; width?: number }

const PROP_STROKE = 'var(--figure-prop)'

function Chair({ x, seatY, facing = 1 }: { x: number; seatY: number; facing?: 1 | -1 }) {
  const seatBack = x
  const seatFront = x + 26 * facing
  const backTop = seatY - 30
  return (
    <g stroke={PROP_STROKE} fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${seatBack} ${backTop} L${seatBack} ${seatY} L${seatFront} ${seatY}`} />
      <path d={`M${seatBack + 3 * facing} ${backTop + 4} L${seatBack + 3 * facing} ${seatY - 4}`} opacity="0.55" />
      <path d={`M${seatBack} ${seatY} L${seatBack - 2 * facing} ${FLOOR_Y}`} />
      <path d={`M${seatFront} ${seatY} L${seatFront + 1 * facing} ${FLOOR_Y}`} />
    </g>
  )
}

function Step({ x, y, width = 30 }: { x: number; y: number; width?: number }) {
  return (
    <g stroke={PROP_STROKE} fill="none" strokeWidth={2.4} strokeLinejoin="round">
      <path d={`M${x} ${y} L${x + width} ${y} L${x + width} ${FLOOR_Y} M${x} ${y} L${x} ${FLOOR_Y}`} />
    </g>
  )
}

export function Props({ props = [], floor = true }: { props?: Prop[]; floor?: boolean }) {
  return (
    <g aria-hidden="true">
      {floor && (
      <line
        x1={8}
        y1={FLOOR_Y}
        x2={VIEW_W - 8}
        y2={FLOOR_Y}
        stroke={PROP_STROKE}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      )}
      {props.map((prop, index) => {
        if (prop.kind === 'floor') return null
        if (prop.kind === 'wall') {
          const top = prop.top ?? 14
          return (
            <g key={index}>
              <line
                x1={prop.x}
                y1={top}
                x2={prop.x}
                y2={FLOOR_Y}
                stroke={PROP_STROKE}
                strokeWidth={3}
                strokeLinecap="round"
              />
              <line
                x1={prop.x + 5}
                y1={top + 6}
                x2={prop.x + 5}
                y2={FLOOR_Y - 6}
                stroke={PROP_STROKE}
                strokeWidth={1}
                opacity="0.45"
              />
            </g>
          )
        }
        if (prop.kind === 'doorway') {
          const top = 14
          const right = prop.x + (prop.width ?? 46)
          return (
            <g key={index} stroke={PROP_STROKE} fill="none" strokeWidth={2.6} strokeLinecap="round">
              <path d={`M${prop.x} ${FLOOR_Y} L${prop.x} ${top} L${prop.x + 20} ${top}`} />
              <path d={`M${right - 20} ${top} L${right} ${top} L${right} ${FLOOR_Y}`} />
            </g>
          )
        }
        if (prop.kind === 'chair') {
          return <Chair key={index} x={prop.x} seatY={prop.seatY} facing={prop.facing} />
        }
        return <Step key={index} x={prop.x} y={prop.y} width={prop.width} />
      })}
    </g>
  )
}

/** Convenience anchors used by pose definitions. */
export const GROUND: Vec = { x: 0, y: FLOOR_Y }
