import fs from 'node:fs'
import path from 'node:path'

const dtsPath = path.resolve(process.cwd(), 'dist/types/index.d.ts')
if (fs.existsSync(dtsPath)) {
  const content = fs.readFileSync(dtsPath, 'utf8')
  const cleaned = content.replace(/^import\s+['"]\.\/styles\/theme\.css['"];?\r?\n/m, '')
  if (cleaned !== content) {
    fs.writeFileSync(dtsPath, cleaned, 'utf8')
  }
}
