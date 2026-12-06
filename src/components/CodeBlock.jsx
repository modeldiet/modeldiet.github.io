import CopyButton from './CopyButton'

// Highlight the small set of Python tokens used by the examples without a runtime dependency.
const pythonTokens = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@\w+|\b(?:from|import|def|return|for|in)\b|\b\d+\b)/g

function highlightPython(code) {
  return code.split(pythonTokens).map((part, index) => {
    if (index % 2 === 0) return part
    const category = /^['"]/.test(part) ? 'string' : /^\d/.test(part) ? 'number' : 'keyword'
    return <span key={index} className={'token-' + category}>{part}</span>
  })
}

export default function CodeBlock({ code, filename }) {
  return (
    <div className="code-block">
      <div className="code-toolbar">
        <span>{filename}</span>
        <CopyButton key={code} value={code} />
      </div>
      <pre tabIndex={0} aria-label="Python example"><code>{highlightPython(code)}</code></pre>
    </div>
  )
}
