'use client'
import { useSyncExternalStore } from 'react'
import { decodeProgress, emptyEvidence, emptyProgress, progressKey, type Evidence, type Progress } from './progress'
import type { LiveLesson } from './live'

const server = { progress: emptyProgress, problem: false }
let current = server
let booted = false
let preserve = false
const listeners = new Set<() => void>()
function notify() { for (const listener of listeners) listener() }
function load() {
  if (booted) return
  booted = true
  try {
    const decoded = decodeProgress(localStorage.getItem(progressKey))
    preserve = decoded.readOnly
    current = { progress: decoded.progress, problem: decoded.readOnly }
  } catch {
    current = { progress: emptyProgress, problem: true }
  }
  notify()
}
function listen(listener: () => void) {
  listeners.add(listener)
  if (!booted) queueMicrotask(load)
  return () => { listeners.delete(listener) }
}
export function useProgress() {
  return useSyncExternalStore(listen, () => current, () => server)
}
function persist(progress: Progress) {
  let problem = preserve
  if (!preserve) {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)) } catch { problem = true }
  }
  current = { progress, problem }
  notify()
}
export function writeEvidence(id: LiveLesson, update: (evidence: Evidence) => Evidence) {
  load()
  const { progress } = current
  const before = progress.lessons[id] ?? emptyEvidence
  const after = update(before)
  if (after !== before) persist({ ...progress, lessons: { ...progress.lessons, [id]: after } })
}
export function rememberLesson(id: string) {
  load()
  if (current.progress.resume !== id) persist({ ...current.progress, resume: id })
}
export function clearProgress() {
  try {
    localStorage.removeItem(progressKey)
    preserve = false
    current = server
  } catch {
    current = { progress: emptyProgress, problem: true }
  }
  notify()
}
