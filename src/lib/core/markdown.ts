import { escapeHtml, highlightCode } from './highlight'

export interface QcMarkdownHeading {
  level: number
  text: string
  id: string
}

function sanitizeUrl(url: string): string {
  const trimmed = url.trim()
  if (/^(https?:\/\/|mailto:|\/|\.\.?\/|#)/i.test(trimmed)) {
    return trimmed.replace(/"/g, '&quot;')
  }
  return '#'
}

function slugify(text: string, idx: number): string {
  const clean = text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
  return clean ? `qc-md-${clean}-${idx}` : `qc-md-h-${idx}`
}

function renderInline(raw: string): string {
  // Extract inline code first so markdown tokens inside backticks stay untouched
  const codeSlots: string[] = []
  let text = raw.replace(/`([^`\n]+)`/g, (_, code: string) => {
    const idx = codeSlots.length
    codeSlots.push(`<code class="qc-md__inline-code">${escapeHtml(code)}</code>`)
    return `\u0000CODE${idx}\u0000`
  })

  text = escapeHtml(text)

  // Images ![alt](url)
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt: string, url: string, title?: string) => {
    const safeUrl = sanitizeUrl(url)
    const titleAttr = title ? ` title="${title}"` : ''
    return `<img class="qc-md__img" src="${safeUrl}" alt="${alt}"${titleAttr} loading="lazy" />`
  })

  // Links [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) => {
    const safeUrl = sanitizeUrl(url)
    const ext = /^https?:\/\//i.test(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''
    return `<a class="qc-md__link" href="${safeUrl}"${ext}>${label}</a>`
  })

  // Bold + Italic, Bold, Italic, Strikethrough, Mark highlight
  text = text.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>')
  text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
  text = text.replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
  text = text.replace(/~~([^~\n]+)~~/g, '<del>$1</del>')
  text = text.replace(/==([^=\n]+)==/g, '<mark class="qc-md__mark">$1</mark>')

  // Restore inline code
  text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx: string) => codeSlots[Number(idx)] ?? '')
  return text
}

function parseTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((c) => c.trim())
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed.includes('-')) return false
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(trimmed)
}

function parseAlignments(sepLine: string): ('left' | 'center' | 'right')[] {
  return parseTableRow(sepLine).map((cell) => {
    if (cell.startsWith(':') && cell.endsWith(':')) return 'center'
    if (cell.endsWith(':')) return 'right'
    return 'left'
  })
}

export function extractMarkdownHeadings(markdown: string): QcMarkdownHeading[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const headings: QcMarkdownHeading[] = []
  let inFence = false
  let count = 0
  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*$/)
    if (m) {
      const text = m[2].trim()
      headings.push({ level: m[1].length, text, id: slugify(text, count++) })
    }
  }
  return headings
}

export function renderMarkdown(markdown: string): { html: string; headings: QcMarkdownHeading[] } {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  const headings: QcMarkdownHeading[] = []
  let headingCounter = 0
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    // Blank line
    if (!trimmed) {
      i++
      continue
    }

    // Fenced code block ```lang
    const fenceMatch = trimmed.match(/^```([\w-]*)\s*$/)
    if (fenceMatch) {
      const lang = fenceMatch[1] || 'text'
      const codeLines: string[] = []
      i++
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      const highlighted = highlightCode(codeLines.join('\n'), lang)
      const badge = lang && lang !== 'text' ? `<span class="qc-md__code-lang">${escapeHtml(lang)}</span>` : ''
      out.push(
        `<div class="qc-md__code-wrap">${badge}<pre class="qc-md__pre"><code>${highlighted}</code></pre></div>`
      )
      continue
    }

    // Heading # ... ######
    const headMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/)
    if (headMatch) {
      const level = headMatch[1].length
      const text = headMatch[2].trim()
      const id = slugify(text, headingCounter++)
      headings.push({ level, text, id })
      out.push(`<h${level} id="${id}" class="qc-md__h${level}">${renderInline(text)}</h${level}>`)
      i++
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push('<hr class="qc-md__hr" />')
      i++
      continue
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      out.push(`<blockquote class="qc-md__quote">${quoteLines.map(renderInline).join('<br />')}</blockquote>`)
      continue
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableRow(line)
      const aligns = parseAlignments(lines[i + 1])
      i += 2
      const bodyRows: string[][] = []
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        bodyRows.push(parseTableRow(lines[i]))
        i++
      }
      const thead = headers
        .map((h, idx) => `<th style="text-align:${aligns[idx] || 'left'}">${renderInline(h)}</th>`)
        .join('')
      const tbody = bodyRows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, idx) => `<td style="text-align:${aligns[idx] || 'left'}">${renderInline(row[idx] || '')}</td>`)
              .join('')}</tr>`
        )
        .join('')
      out.push(
        `<div class="qc-md__table-wrap"><table class="qc-md__table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`
      )
      continue
    }

    // Unordered or task list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^[-*+]\s+/, '')
        const taskMatch = itemText.match(/^\[([ xX])\]\s+(.*)$/)
        if (taskMatch) {
          const checked = taskMatch[1].toLowerCase() === 'x'
          items.push(
            `<li class="qc-md__task ${checked ? 'is-done' : ''}"><span class="qc-md__check" aria-hidden="true">${checked ? '✓' : ''}</span><span>${renderInline(taskMatch[2])}</span></li>`
          )
        } else {
          items.push(`<li>${renderInline(itemText)}</li>`)
        }
        i++
      }
      out.push(`<ul class="qc-md__ul">${items.join('')}</ul>`)
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+\.\s+/, '')
        items.push(`<li>${renderInline(itemText)}</li>`)
        i++
      }
      out.push(`<ol class="qc-md__ol">${items.join('')}</ol>`)
      continue
    }

    // Paragraph (consume consecutive non-block lines)
    const paraLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^```/.test(lines[i].trim()) &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    out.push(`<p class="qc-md__p">${paraLines.map(renderInline).join('<br />')}</p>`)
  }

  return { html: out.join('\n'), headings }
}
