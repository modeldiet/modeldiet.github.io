import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export default function CopyButton({ value, label = 'Copy code', compact = false }) {
  const [feedback, setFeedback] = useState('')
  const copied = feedback === 'Copied to clipboard.'

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback('Copied to clipboard.')
    } catch {
      setFeedback('Clipboard unavailable. Select the text to copy it.')
    }
  }

  return (
    <span className="copy-control">
      <button type="button" className="copy-button" aria-label={copied ? 'Copied. ' + label : label} onClick={copy}>
        {copied ? <Check size={16} /> : <Copy size={16} />}
        <span className={compact ? 'sr-only' : undefined} aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span className={feedback && !copied ? 'copy-error' : 'sr-only'} role="status">{feedback}</span>
    </span>
  )
}
