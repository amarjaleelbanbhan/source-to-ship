import { constants } from 'node:fs'
import { copyFile, readdir, readFile } from 'node:fs/promises'
import { basename, dirname, join, relative, resolve, sep } from 'node:path'

const root = resolve('out')
let copied = 0

// Affected Windows Next.js exports write nested segment payloads while the client requests dotted filenames.
for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.txt')) continue
  const from = join(entry.parentPath, entry.name)
  const parts = relative(root, from).split(sep)
  const first = parts.findIndex(part => part.startsWith('__next.') || part === '__next')
  if (first < 0 || first === parts.length - 1) continue
  const target = join(root, ...parts.slice(0, first), parts.slice(first).join('.'))
  try {
    await copyFile(from, target, constants.COPYFILE_EXCL)
    copied += 1
  } catch (error) {
    if (error.code !== 'EEXIST' || !(await readFile(from)).equals(await readFile(target))) {
      throw new Error('Conflicting static route segment ' + basename(target) + ' in ' + relative(root, dirname(target)), { cause: error })
    }
  }
}
console.log('Static route segment aliases created: ' + copied)
