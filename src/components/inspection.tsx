'use client'
import { useState, type ReactNode } from 'react'
import { useInteractive } from './use-interactive'

export function Drawer({ title, children }: { title: string; children: ReactNode }) {
  return <details className="drawer"><summary>{title}</summary><div className="drawer-content">{children}</div></details>
}
export function CopyText({ text, kind }: { text: string; kind: 'prompt' | 'code' }) {
  const interactive = useInteractive()
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus(kind === 'prompt' ? 'Prompt copied' : 'Code copied')
    } catch {
      setStatus('Clipboard unavailable. Select the ' + kind + ' to copy it.')
    }
  }
  return <>
    <button className="button" disabled={!interactive} onClick={copy}>Copy {kind}</button>
    <span role="status" className="copy-status">{status}</span>
  </>
}
