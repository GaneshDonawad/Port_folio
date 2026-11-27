import { constants, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { credentials } from '../src/data/credentials.ts'

// Matches were reviewed against PDF text and rendered pages, including image-only PDFs.
// A new or changed document always needs content inspection before joining this list.
const root = fileURLToPath(new URL('../', import.meta.url))
const sourceDirectory = path.join(root, 'public/documents/certifications')
const matches = JSON.parse(readFileSync(new URL('./certificate-matches.json', import.meta.url), 'utf8'))
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '')
const hash = file => createHash('sha256').update(readFileSync(file)).digest('hex')
const results = []
const assigned = new Set()

for (const entry of readdirSync(sourceDirectory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
  if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== '.pdf') continue
  const source = path.join(sourceDirectory, entry.name)
  const sha256 = hash(source)
  const candidates = matches.filter(item => normalize(item.originalFilename) === normalize(entry.name) && item.sha256 === sha256)
  if (candidates.length !== 1) {
    results.push({ originalFilename: entry.name, sha256, status: 'unmatched', reason: 'No unique content-reviewed match for these exact PDF bytes.' })
    continue
  }
  const match = candidates[0]
  const record = credentials.find(item => item.slug === match.slug && normalize(item.title) === normalize(match.certificateName) && normalize(item.issuer) === normalize(match.issuer))
  if (!record) {
    results.push({ ...match, status: 'missing-record', reason: 'The reviewed credential record is absent or changed.' })
    continue
  }
  const evidence = record.evidence.find(item => item.kind === 'pdf')
  const expected = `/documents/certifications/${record.slug}/${record.type === 'Ongoing training' ? 'training-record' : 'certificate'}.pdf`
  if (evidence?.src !== expected || !/^[a-z0-9-]+$/.test(record.slug) || assigned.has(expected)) {
    results.push({ ...match, status: 'conflict', reason: 'Unexpected or duplicate registered destination; no file changed.' })
    continue
  }
  assigned.add(expected)
  const destinationPath = `public${expected}`
  const destination = path.join(root, destinationPath)
  mkdirSync(path.dirname(destination), { recursive: true })
  let action = 'already-present'
  try {
    copyFileSync(source, destination, constants.COPYFILE_EXCL)
    action = 'copied'
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    if (hash(destination) !== sha256) {
      results.push({ ...match, destinationPath, status: 'conflict', reason: 'Different destination file already exists; preserved without overwrite.' })
      continue
    }
  }
  if (hash(source) !== sha256 || hash(destination) !== sha256) throw new Error(`Hash verification failed: ${entry.name}`)
  results.push({ ...match, originalFilename: entry.name, destinationPath, publicUrl: expected, status: 'integrated', action })
}

const stillMissing = credentials.filter(item => !item.evidence.some(file => file.kind === 'pdf' && existsSync(path.join(root, `public${file.src}`)))).map(({ slug, title, issuer, type }) => ({ slug, title, issuer, type }))
const report = {
  sourceDirectory,
  totalSourcePdfs: results.length,
  successfullyIntegrated: results.filter(item => item.status === 'integrated').length,
  unmatched: results.filter(item => item.status === 'unmatched').length,
  missingRecords: results.filter(item => item.status === 'missing-record').length,
  conflicts: results.filter(item => item.status === 'conflict').length,
  stillMissing,
  results,
}
writeFileSync(path.join(root, 'certificate-integration-report.json'), `${JSON.stringify(report, null, 2)}\n`)
console.log(JSON.stringify({ ...report, results: undefined }, null, 2))
if (results.some(item => item.status !== 'integrated')) process.exitCode = 1
