'use client'
import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const browser = () => true
const server = () => false

export function useInteractive() {
  return useSyncExternalStore(subscribe, browser, server)
}
