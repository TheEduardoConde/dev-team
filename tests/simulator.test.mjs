import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ledger, rng, runOnce, simulate } from '../skills/test-engineer/assets/simulator.mjs'

const optionList = [{ people: 2 }, { people: 4 }]

test('the same seed repeats the same run', () => {
  const a = rng(7), b = rng(7)
  for (let i = 0; i < 100; i++) assert.equal(a(), b())
  assert.deepEqual(runOnce(ledger(), 3), runOnce(ledger(), 3))
})

test('a correct product passes and every action is seen', () => {
  const result = simulate(ledger(), { optionList, mustSee: ['payBill', 'gift'] })
  assert.equal(result.finished, result.runs)
})

test('a planted bug is caught, with the seed to repeat it', () => {
  assert.throws(() => simulate(ledger(true), { optionList }), /seed \d+, options .*step \d+.*the total went from/)
})

test('an action that never happens is reported', () => {
  assert.throws(() => simulate(ledger(), { mustSee: ['refund'] }), /never happened in 50 runs: refund/)
})

test('changing the old state is caught', () => {
  const p = { ...ledger(), apply: (s, a) => { s.bills--; return { ...s } } }
  assert.throws(() => runOnce(p, 1), /changed the state it was given/)
})

test('a product with hidden chance fails the replay', () => {
  let n = 0
  const p = { create: () => ({ left: 3, x: 0 }), finished: (s) => !s.left, randomAction: () => ({ type: 'go' }), apply: (s) => ({ left: s.left - 1, x: n++ }), check() {} }
  assert.throws(() => runOnce(p, 1), /replaying the history gives another result/)
})

test('a refusal during replay, and a bad first state, name the seed', () => {
  let calls = 0
  const p = { create: () => ({ left: 1 }), finished: (s) => !s.left, randomAction: () => ({ type: 'go' }), check() {}, apply: () => { if (calls++) throw new Error('refused'); return { left: 0 } } }
  assert.throws(() => runOnce(p, 5), /seed 5, options \{\}, replaying the history: refused/)
  const bad = { ...ledger(), create: () => ({ bills: 0, balances: [-5, 5] }) }
  assert.throws(() => runOnce(bad, 6), /seed 6, options \{\}, first state: a balance is below zero/)
})

test('runs that never end, and no runs at all, are reported', () => {
  assert.throws(() => simulate({ ...ledger(), finished: () => false }, { maxSteps: 5 }), /only 0 of 50 runs finished; the first that did not: seed 1, options/)
  assert.throws(() => simulate(ledger(), { runs: 0 }), /nothing ran/)
})
