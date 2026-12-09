
export const liveLessons = [
  '01.01', '01.02', '01.03', '01.04',
  '02.01', '02.02', '02.03', '02.04', '02.05',
  '03.01', '03.02', '03.03', '03.04', '03.05', '03.06',
  '04.01', '04.02', '04.03', '04.04', '04.05',
  '11.01', '11.02', '11.03',
  '20.01', '20.02', '20.03',
] as const
export type LiveLesson = (typeof liveLessons)[number]
export function isLiveLesson(id: string): id is LiveLesson {
  return liveLessons.some(lesson => lesson === id)
}
