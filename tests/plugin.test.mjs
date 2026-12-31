// Structure checks: skill names, links between files, and no obvious home folders, email addresses or keys. It can't replace a careful read.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const skills = fs.readdirSync(path.join(root, 'skills'))
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.name === '.git' || e.name === 'node_modules' ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])

test('each skill has a matching name and a usable description', () => {
  for (const s of skills) {
    const [, name, description] = read('skills', s, 'SKILL.md').match(/^---\r?\nname: (.+)\r?\ndescription: (.+)\r?\n---/) ?? []
    assert.equal(name, s)
    assert.ok(description.length > 80 && description.length <= 1024, s)
  }
})

test('files and skills that are mentioned exist', () => {
  for (const s of skills) {
    const text = read('skills', s, 'SKILL.md')
    for (const [, f] of text.matchAll(/`((?:references|assets)\/[^`]+)`/g)) assert.ok(fs.existsSync(path.join(root, 'skills', s, f)), `${s}: ${f}`)
  }
  for (const [, s] of read('skills', 'product-lead', 'SKILL.md').matchAll(/\| `([a-z-]+)`/g)) assert.ok(skills.includes(s), s)
  for (const s of skills) assert.ok(read('README.md').includes('`' + s + '`'), `README: ${s}`)
})

test('no home folders, email addresses or keys', () => {
  const personal = /[A-Za-z]:[\\/]Users[\\/]|\/Users\/[a-z]|\/home\/[a-z]|[\w.+-]+@[\w-]+\.(com|org|net)\b|gh[pousr]_\w{20}|sk-[\w-]{20}|AIza[\w-]{30}|PRIVATE KEY-----/
  for (const f of walk(root)) if (!f.endsWith('plugin.test.mjs')) assert.doesNotMatch(fs.readFileSync(f, 'utf8'), personal, path.relative(root, f))
})
