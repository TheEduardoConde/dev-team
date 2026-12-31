// Starter for simulation testing. Copy it into your tests and replace the example at the bottom.
// Guide: ../references/simulation-testing.md
//   node simulator.mjs         runs the example
//   node simulator.mjs --bug   shows it catching a planted bug
import { pathToFileURL } from 'node:url'

/** Seeded numbers from 0 up to 1 (mulberry32). The same seed always gives the same run. */
export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const pick = (list, random) => list[Math.floor(random() * list.length)]

/**
 * One run from start to finish. The state must be plain JSON data.
 * product = {
 *   create(options)               the first state
 *   finished(state)               true when the run is over
 *   randomAction(state, random)   one legal action, as { type, ... }
 *   apply(state, action)          a new state; throws when the action is not allowed
 *   check(state, before, action)  throws when something impossible is true. For the first state, before is that same state and action is null
 * }
 */
export function runOnce(product, seed, options = {}, maxSteps = 3000) {
  const random = rng(seed)
  const actions = []
  const run = `seed ${seed}, options ${JSON.stringify(options)}`
  let state = product.create(options)
  try {
    product.check(state, state, null)
  } catch (cause) {
    throw new Error(`${run}, first state: ${cause.message}`, { cause })
  }
  while (!product.finished(state) && actions.length < maxSteps) {
    const before = state
    const copy = JSON.stringify(before)
    let action
    try {
      action = product.randomAction(before, random)
      state = product.apply(before, action)
      if (JSON.stringify(before) !== copy) throw new Error('the action changed the state it was given')
      product.check(state, before, action)
    } catch (cause) {
      const where = `${run}, step ${actions.length + 1}, action ${JSON.stringify(action)}`
      throw new Error(`${where}: ${cause.message}`, { cause })
    }
    actions.push(action)
  }
  let replayed
  try {
    replayed = actions.reduce((s, a) => product.apply(s, a), product.create(options))
  } catch (cause) {
    throw new Error(`${run}, replaying the history: ${cause.message}`, { cause })
  }
  if (JSON.stringify(replayed) !== JSON.stringify(state)) throw new Error(`${run}: replaying the history gives another result`)
  return { state, actions, finished: product.finished(state) }
}

/** Many runs for every set of options. mustSee: action types that have to occur, or the runs prove nothing about them. */
export function simulate(product, { optionList = [{}], runs = 50, maxSteps, mustSee = [], minFinished = 0.9 } = {}) {
  const seen = {}
  let total = 0, finished = 0, steps = 0, stuck
  optionList.forEach((options, i) => {
    for (let n = 1; n <= runs; n++) {
      const seed = i * 100000 + n
      const run = runOnce(product, seed, options, maxSteps)
      total++
      steps += run.actions.length
      if (run.finished) finished++
      else stuck ??= `seed ${seed}, options ${JSON.stringify(options)}`
      for (const { type } of run.actions) seen[type] = (seen[type] ?? 0) + 1
    }
  })
  if (!total) throw new Error('nothing ran')
  const never = mustSee.filter((type) => !seen[type])
  if (never.length) throw new Error(`never happened in ${total} runs: ${never.join(', ')}`)
  if (finished / total < minFinished) throw new Error(`only ${finished} of ${total} runs finished; the first that did not: ${stuck}`)
  return { runs: total, finished, steps, seen }
}

// ---- Example: accounts that pay each other until every bill is paid ----

export const ledger = (bug = false) => ({
  create: ({ people = 2 }) => ({ bills: 10 * people, balances: Array(people).fill(100) }),
  finished: (s) => s.bills === 0,
  randomAction: (s, random) => {
    const from = pick(s.balances.map((_, i) => i).filter((i) => s.balances[i] > 0), random)
    const to = pick(s.balances.map((_, i) => i).filter((i) => i !== from), random)
    const amount = 1 + Math.floor(random() * s.balances[from])
    return random() < 0.7 ? { type: 'payBill', from, to, amount } : { type: 'gift', from, to, amount }
  },
  apply: (s, a) => {
    if (!Number.isInteger(a.amount) || a.amount < 1 || a.amount > s.balances[a.from]) throw new Error('not enough money')
    const balances = [...s.balances]
    balances[a.from] -= a.amount
    balances[a.to] += bug && a.type === 'gift' && a.amount > 50 ? a.amount - 1 : a.amount
    return { bills: a.type === 'payBill' ? s.bills - 1 : s.bills, balances }
  },
  check: (s, before) => {
    const sum = (x) => x.balances.reduce((total, b) => total + b, 0)
    if (sum(s) !== sum(before)) throw new Error(`the total went from ${sum(before)} to ${sum(s)}`)
    if (s.balances.some((b) => b < 0)) throw new Error('a balance is below zero')
  },
})

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const optionList = [2, 3, 5].map((people) => ({ people }))
    console.log('PASS', simulate(ledger(process.argv.includes('--bug')), { optionList, mustSee: ['payBill', 'gift'] }))
  } catch (error) {
    console.log('FAIL', error.message)
    process.exitCode = 1
  }
}
