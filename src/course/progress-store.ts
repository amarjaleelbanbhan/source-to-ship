'use client'
import { useSyncExternalStore } from 'react'
import { decodeProgress, emptyEvidence, emptyProgress, progressKey, type Evidence, type Progress } from './progress'
import type { LiveLesson } from './live'

type StorageProblem = 'unreadable' | 'unavailable' | null
const server: { progress: Progress; problem: StorageProblem } = { progress: emptyProgress, problem: null }
let current = server
let booted = false
let preserve = false
let lastRead: string | null | undefined
const listeners = new Set<() => void>()
function notify() { for (const listener of listeners) listener() }
function sync() {
  try {
    const raw = localStorage.getItem(progressKey)
    if (raw === lastRead) return
    lastRead = raw
    const decoded = decodeProgress(raw)
    preserve = decoded.readOnly
    current = { progress: decoded.progress, problem: decoded.readOnly ? 'unreadable' : null }
  } catch {
    if (current.problem) return
    current = { ...current, problem: 'unavailable' }
  }
  notify()
}
function load() {
  if (booted) return
  booted = true
  // Storage events arrive from other documents on the same origin.
  window.addEventListener('storage', event => {
    if (event.key === progressKey || event.key === null) sync()
  })
  sync()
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
  let problem: StorageProblem = preserve ? 'unreadable' : null
  if (!preserve) {
    try {
      const saved = JSON.stringify(progress)
      localStorage.setItem(progressKey, saved)
      lastRead = saved
    } catch { problem = 'unavailable' }
  }
  current = { progress, problem }
  notify()
}
export function writeEvidence(id: LiveLesson, update: (evidence: Evidence) => Evidence) {
  load()
  sync()
  const { progress } = current
  const before = progress.lessons[id] ?? emptyEvidence
  const after = update(before)
  if (after !== before) persist({ ...progress, lessons: { ...progress.lessons, [id]: after } })
}
export function rememberLesson(id: string) {
  load()
  sync()
  if (current.progress.resume !== id) persist({ ...current.progress, resume: id })
}
export function clearProgress() {
  try {
    localStorage.removeItem(progressKey)
    lastRead = null
    preserve = false
    current = server
  } catch {
    current = { progress: emptyProgress, problem: 'unavailable' }
  }
  notify()
}
