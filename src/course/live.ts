
export const liveLessons = [
  '01.01', '01.02', '01.03', '01.04',
  '02.01', '02.02', '02.03', '02.04', '02.05',
  '03.01', '03.02', '03.03', '03.04', '03.05', '03.06',
  '04.01', '04.02', '04.03', '04.04', '04.05',
  '05.01', '05.02', '05.03', '05.04',
  '06.01', '06.02', '06.03', '07.01', '07.02', '07.03', '08.01', '08.02', '08.03',
  '11.01', '11.02', '11.03',
  '20.01', '20.02', '20.03',
] as const
export type LiveLesson = (typeof liveLessons)[number]
export function isLiveLesson(id: string): id is LiveLesson {
  return liveLessons.some(lesson => lesson === id)
}
