'use client'
import { useEffect } from 'react'
import { rememberLesson } from '@/course/progress-store'
export function Remember({ id }: { id: string }) {
  useEffect(() => { rememberLesson(id) }, [id])
  return null
}
