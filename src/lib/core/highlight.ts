export type QcCodeLanguage =
  | 'ts'
  | 'typescript'
  | 'js'
  | 'javascript'
  | 'vue'
  | 'html'
  | 'css'
  | 'json'
  | 'bash'
  | 'sh'
  | 'python'
  | 'markdown'
  | 'md'
  | 'text'
  | string

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function normalizeLang(lang?: string): string {
  const l = (lang || 'text').trim().toLowerCase()
  if (['ts', 'tsx', 'typescript', 'js', 'jsx', 'javascript', 'mjs', 'cjs'].includes(l)) return 'js'
  if (['vue', 'html', 'xml', 'svg'].includes(l)) return 'html'
  if (['css', 'scss', 'less'].includes(l)) return 'css'
  if (l === 'json' || l === 'jsonc') return 'json'
  if (['bash', 'sh', 'shell', 'zsh', 'powershell', 'ps1', 'cmd'].includes(l)) return 'bash'
  if (['py', 'python'].includes(l)) return 'python'
  if (['md', 'markdown'].includes(l)) return 'markdown'
  return 'text'
}

function span(cls: string, text: string): string {
  return `<span class="qc-tok-${cls}">${escapeHtml(text)}</span>`
}

function highlightJsLike(code: string): string {
  const tokenRe =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|\b(import|export|from|default|const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|implements|interface|type|enum|async|await|try|catch|finally|throw|typeof|keyof|instanceof|in|of|as|readonly|public|private|protected|void|null|undefined|true|false|this|super)\b|\b(string|number|boolean|unknown|any|never|Record|Array|Promise|Ref|ComputedRef|App|Component|MouseEvent|FocusEvent|HTMLElement)\b|\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b([a-zA-Z_$][\w$]*)(?=\s*\()/g

  let out = ''
  let last = 0
  for (const m of code.matchAll(tokenRe)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) out += span('comment', m[1])
    else if (m[2]) out += span('string', m[2])
    else if (m[3]) out += span('keyword', m[3])
    else if (m[4]) out += span('type', m[4])
    else if (m[5]) out += span('number', m[5])
    else if (m[6]) out += span('type', m[6])
    else if (m[7]) out += span('func', m[7])
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightHtmlTag(tagText: string): string {
  // Highlight <tagName attr="val" :prop="expr" @evt="fn">
  const re =
    /(<\/?)([A-Za-z][\w:-]*)|(\s+)([:@#]?[A-Za-z_][\w:.-]*)(?:(=)("[^"]*"|'[^']*'|[^\s>]+))?|(\/?>)/g
  let out = ''
  let last = 0
  for (const m of tagText.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(tagText.slice(last, idx))
    if (m[1] && m[2]) {
      out += span('punct', m[1]) + span('tag', m[2])
    } else if (m[4]) {
      out += escapeHtml(m[3] || '') + span('attr', m[4])
      if (m[5] && m[6]) {
        out += span('punct', m[5]) + span('string', m[6])
      }
    } else if (m[7]) {
      out += span('punct', m[7])
    }
    last = idx + m[0].length
  }
  if (last < tagText.length) out += escapeHtml(tagText.slice(last))
  return out
}

function highlightHtmlLike(code: string): string {
  // Support Vue SFC <script> and <style> blocks with nested highlighting
  const blockRe =
    /(<!--[\s\S]*?-->)|(<script\b[^>]*>)([\s\S]*?)(<\/script>)|(<style\b[^>]*>)([\s\S]*?)(<\/style>)|(<\/?[A-Za-z][\w:-]*(?:\s+(?:[^>"']|"[^"]*"|'[^']*')*)?\s*\/?>)|(\{\{[\s\S]*?\}\})/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(blockRe)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) {
      out += span('comment', m[1])
    } else if (m[2] !== undefined) {
      out += highlightHtmlTag(m[2]) + highlightJsLike(m[3]) + highlightHtmlTag(m[4])
    } else if (m[5] !== undefined) {
      out += highlightHtmlTag(m[5]) + highlightCss(m[6]) + highlightHtmlTag(m[7])
    } else if (m[8]) {
      out += highlightHtmlTag(m[8])
    } else if (m[9]) {
      out += span('func', m[9])
    }
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightCss(code: string): string {
  const re =
    /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(--[a-zA-Z0-9_-]+)|(@[a-zA-Z-]+)|([a-zA-Z-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|deg)?\b)/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) out += span('comment', m[1])
    else if (m[2]) out += span('string', m[2])
    else if (m[3]) out += span('type', m[3])
    else if (m[4]) out += span('keyword', m[4])
    else if (m[5]) out += span('attr', m[5])
    else if (m[6]) out += span('number', m[6])
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightJson(code: string): string {
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) {
      out += m[2] ? span('attr', m[1]) + escapeHtml(m[2]) : span('string', m[1])
    } else if (m[3]) {
      out += span('keyword', m[3])
    } else if (m[4]) {
      out += span('number', m[4])
    }
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightBash(code: string): string {
  const re =
    /(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(--?[a-zA-Z0-9_-]+)|\b(npm|npx|pnpm|yarn|git|cd|cp|mkdir|rm|ls|node|vite|echo|export|set)\b/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) out += span('comment', m[1])
    else if (m[2]) out += span('string', m[2])
    else if (m[3]) out += span('attr', m[3])
    else if (m[4]) out += span('keyword', m[4])
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightPython(code: string): string {
  const re =
    /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(def|class|return|import|from|as|if|elif|else|for|while|in|not|and|or|is|try|except|finally|with|yield|lambda|pass|break|continue|async|await|True|False|None)\b|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z_]\w*)(?=\s*\()/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) out += span('comment', m[1])
    else if (m[2]) out += span('string', m[2])
    else if (m[3]) out += span('keyword', m[3])
    else if (m[4]) out += span('number', m[4])
    else if (m[5]) out += span('func', m[5])
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

function highlightMarkdown(code: string): string {
  const re = /(^#{1,6}\s+[^\n]*)|(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\[[^\]\n]+\]\([^)\n]+\))|(^>\s+[^\n]*)/gm
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    const idx = m.index ?? 0
    if (idx > last) out += escapeHtml(code.slice(last, idx))
    if (m[1]) out += span('keyword', m[1])
    else if (m[2]) out += span('string', m[2])
    else if (m[3]) out += span('type', m[3])
    else if (m[4]) out += span('func', m[4])
    else if (m[5]) out += span('comment', m[5])
    last = idx + m[0].length
  }
  if (last < code.length) out += escapeHtml(code.slice(last))
  return out
}

export function highlightCode(code: string, language?: QcCodeLanguage): string {
  const normalized = normalizeLang(language)
  switch (normalized) {
    case 'js':
      return highlightJsLike(code)
    case 'html':
      return highlightHtmlLike(code)
    case 'css':
      return highlightCss(code)
    case 'json':
      return highlightJson(code)
    case 'bash':
      return highlightBash(code)
    case 'python':
      return highlightPython(code)
    case 'markdown':
      return highlightMarkdown(code)
    default:
      return escapeHtml(code)
  }
}

export function highlightLinesHtml(code: string, language?: QcCodeLanguage): string[] {
  // Split after highlighting while keeping spans balanced across line breaks
  const rawHtml = highlightCode(code, language)
  const rawLines = rawHtml.split('\n')
  const openStack: string[] = []
  return rawLines.map((line) => {
    const prefix = openStack.join('')
    const tagRe = /<(\/?)span([^>]*)>/g
    for (const m of line.matchAll(tagRe)) {
      if (m[1] === '/') openStack.pop()
      else openStack.push(`<span${m[2]}>`)
    }
    const suffix = '</span>'.repeat(openStack.length)
    return prefix + line + suffix
  })
}
