import { glob } from 'node:fs/promises'
import { join, relative } from 'node:path'
import process from 'node:process'

export async function globFiles(pattern: string, cwd = process.cwd()): Promise<string[]> {
  const files: string[] = []
  for await (const entry of glob(pattern, { cwd, withFileTypes: true })) {
    if (entry.isFile()) {
      files.push(relative(cwd, join(entry.parentPath, entry.name)))
    }
  }
  return files
}
