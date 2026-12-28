// Run from the repository root with node --test scripts/check-workflow-contracts.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { inputSchema, resultSchema } from '../src/workflow/schemas.ts'

test('workflow inputs require an actual string, including for empty messages', () => {
  assert.deepEqual(inputSchema.parse({ message: '' }), { message: '' })
  for (const value of [undefined, null, 42, ['message']]) {
    assert.equal(inputSchema.safeParse({ message: value }).success, false)
  }
})

test('processed output lengths must be nonnegative integer counts', () => {
  assert.equal(resultSchema.safeParse({ processed: '', length: 0 }).success, true)
  for (const length of [-1, 1.5, '2', NaN, Infinity]) {
    assert.equal(resultSchema.safeParse({ processed: 'ok', length }).success, false)
  }
})
