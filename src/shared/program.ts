import type { PlanDay, PlanItem, Schedule } from './types'

/**
 * The user's original five-day home programme, imported verbatim.
 * Day 6 and Day 7 are recovery days by default.
 */
export const ORIGINAL_PROGRAM: PlanDay[] = [
  {
    index: 1,
    name: 'Day 1 — Upper Body + Core',
    focus: ['upper', 'core'],
    warmupMinutes: 5,
    items: [
      { exerciseId: 'full-body-warmup', sets: 1, hold: 300, note: 'Stretch for 5 minutes.' },
      { exerciseId: 'wall-angels', sets: 2, reps: 15 },
      { exerciseId: 't-hold', sets: 3, hold: 30 },
      { exerciseId: 'halfway-hold-pushup', sets: 3, reps: 8 },
      { exerciseId: 'plank', sets: 3, hold: 30 },
      { exerciseId: 'hollow-hold', sets: 3, hold: 20 },
    ],
  },
  {
    index: 2,
    name: 'Day 2 — Legs + Balance',
    focus: ['lower', 'mobility'],
    warmupMinutes: 5,
    items: [
      { exerciseId: 'full-body-warmup', sets: 1, hold: 300, note: 'Stretch for 5 minutes.' },
      { exerciseId: 'single-leg-stand', sets: 3, hold: 30, eachSide: true },
      { exerciseId: 'squat', sets: 3, reps: 15 },
      { exerciseId: 'horse-stance', sets: 3, hold: 30 },
      { exerciseId: 'calf-raise', sets: 3, reps: 15, tempo: '3 seconds up, 3 seconds down' },
      { exerciseId: 'tib-raise', sets: 3, reps: 15 },
      { exerciseId: 'deep-squat-hold', sets: 3, hold: 20 },
      { exerciseId: 'hip-flexor-stretch', sets: 3, hold: 30 },
    ],
  },
  {
    index: 3,
    name: 'Day 3 — Core + Posture',
    focus: ['core', 'mobility'],
    warmupMinutes: 5,
    items: [
      { exerciseId: 'full-body-warmup', sets: 1, hold: 300, note: 'Stretch for 5 minutes.' },
      { exerciseId: 'wall-angels', sets: 2, reps: 15 },
      { exerciseId: 'superman-hold', sets: 3, hold: 30 },
      { exerciseId: 'side-plank', sets: 3, hold: 30, eachSide: true },
      { exerciseId: 't-hold', sets: 2, hold: 30 },
    ],
  },
  {
    index: 4,
    name: 'Day 4 — Legs + Lower-body Mobility',
    focus: ['lower', 'mobility'],
    warmupMinutes: 5,
    items: [
      { exerciseId: 'full-body-warmup', sets: 1, hold: 300, note: 'Stretch for 5 minutes.' },
      { exerciseId: 'single-leg-stand', sets: 3, hold: 30, eachSide: true },
      { exerciseId: 'squat', sets: 3, reps: 15 },
      { exerciseId: 'horse-stance', sets: 3, hold: 30 },
      { exerciseId: 'calf-raise', sets: 3, reps: 15, tempo: '3 seconds up, 3 seconds down' },
      { exerciseId: 'tib-raise', sets: 3, reps: 15 },
      { exerciseId: 'deep-squat-hold', sets: 3, hold: 20 },
      { exerciseId: 'hip-flexor-stretch', sets: 3, hold: 30, eachSide: true },
    ],
  },
  {
    index: 5,
    name: 'Day 5 — Upper Body + Full Core',
    focus: ['upper', 'core'],
    warmupMinutes: 5,
    items: [
      { exerciseId: 'full-body-warmup', sets: 1, hold: 300, note: 'Stretch for 5 minutes.' },
      { exerciseId: 'wall-angels', sets: 2, reps: 15 },
      { exerciseId: 'halfway-hold-pushup', sets: 3, reps: 8 },
      { exerciseId: 'plank', sets: 3, hold: 30 },
      { exerciseId: 'hollow-hold', sets: 3, hold: 20 },
      { exerciseId: 'side-plank', sets: 3, hold: 30, eachSide: true },
      { exerciseId: 'superman-hold', sets: 3, hold: 30 },
      { exerciseId: 't-hold', sets: 2, hold: 30 },
    ],
  },
]

const prescribedById = new Map<string, PlanItem>()
for (const day of ORIGINAL_PROGRAM)
  for (const item of day.items)
    if (!prescribedById.has(item.exerciseId)) prescribedById.set(item.exerciseId, item)

/**
 * The programme's first prescription of an exercise. Exercises can appear on several
 * days with different set counts; this is the single target a skill starts from.
 */
export function prescribedItem(exerciseId: string): PlanItem | undefined {
  return prescribedById.get(exerciseId)
}

/** Monday–Friday train, Saturday and Sunday recover. */
export const DEFAULT_SCHEDULE: Schedule = {
  '1': 1,
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 0,
  '7': 0,
}

export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

/** Monday = 1 … Sunday = 7, matching the stored schedule keys. */
export function weekdayKey(date: Date): number {
  const day = date.getDay()
  return day === 0 ? 7 : day
}

export function scheduleFor(day: PlanDay) {
  return { dayIndex: day.index, name: day.name, focus: day.focus }
}

/** Returns the plan day scheduled for a date, or null on a recovery day. */
export function plannedDayFor(
  date: Date,
  schedule: Schedule,
  days: PlanDay[] = ORIGINAL_PROGRAM,
): PlanDay | null {
  const index = schedule[String(weekdayKey(date))] ?? 0
  if (!index) return null
  return days.find((day) => day.index === index) ?? null
}

/** Local ISO date key (YYYY-MM-DD) without UTC drift. */
export function dateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function startOfWeek(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  copy.setDate(copy.getDate() - (weekdayKey(copy) - 1))
  return copy
}
