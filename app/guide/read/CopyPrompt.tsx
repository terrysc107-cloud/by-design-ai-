'use client'

import { useState } from 'react'

/** A prompt block with a copy button: beginners should not have to drag-select. */
export default function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="fw-prompt">
      <button
        type="button"
        className="fw-copy"
        onClick={() => navigator.clipboard.writeText(text).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        })}
      >
        {copied ? 'Copied' : 'Copy prompt'}
      </button>
      <pre>{text}</pre>
    </div>
  )
}
