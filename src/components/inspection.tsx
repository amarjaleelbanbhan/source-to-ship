'use client'
import { useState, type ReactNode } from 'react'

export function Drawer({ title, children }: { title: string; children: ReactNode }) {
  return <details className="drawer"><summary>{title}</summary><div className="drawer-content">{children}</div></details>
}
export function CopyPrompt({ prompt }: { prompt: string }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
      setStatus('Prompt copied')
    } catch {
      setStatus('Clipboard unavailable. Select the prompt text to copy it.')
    }
  }
  return <>
    <button className="button" onClick={copy}>Copy prompt</button>
    <span role="status" className="copy-status">{status}</span>
  </>
}
