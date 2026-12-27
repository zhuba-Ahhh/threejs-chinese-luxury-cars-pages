import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {lstatSync,readFileSync,readdirSync} from 'node:fs'
import {Script} from 'node:vm'

const files=['.github/check.mjs','.github/workflows/pages.yml','site/index.html']
assert.deepEqual(execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').slice(0,-1),files)
assert.deepEqual(readdirSync('site'),['index.html'])
for(const file of files)assert(lstatSync(file).isFile())
const html=readFileSync('site/index.html','utf8')
assert(html.startsWith('<!doctype html>')&&html.includes('<canvas tabindex="0">'))
assert.equal((html.match(/src="data:image\/webp;base64,/g)||[]).length,4)
assert.doesNotMatch(html,/sourceMappingURL|sourceURL=|https?:\/\/(?!www\.w3\.org\/1999\/xhtml)|\b(?:src|href)="(?!data:)|<iframe|@import|\burl\s*\(/i)
const scripts=[...html.matchAll(/<script>([\s\S]+?)<\/script>/g)]
assert.equal(scripts.length,1)
new Script(scripts[0][1])
console.log('Verified self-contained showroom and publish file list')
