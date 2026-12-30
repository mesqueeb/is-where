import { expect, test } from 'vitest'

import { isBrowser, isDeno, isJsDom, isNode, isSafari, isWebKit, isWebWorker } from '../src/index'

test('Node tests', () => {
  expect(isNode()).toEqual(true)
  expect(isBrowser()).toEqual(false)
  expect(isWebWorker()).toEqual(false)
  expect(isJsDom()).toEqual(false)
  expect(isDeno()).toEqual(false)
  expect(isWebKit()).toEqual(false)
  expect(isSafari()).toEqual(false)
})

test('isDeno detects Deno via Deno.version.deno (issue #1)', () => {
  const g = globalThis as { Deno?: unknown }
  const hadDeno = 'Deno' in g
  const prevDeno = g.Deno
  try {
    g.Deno = { version: { deno: '2.0.0', v8: '12.9.0', typescript: '5.6.2' } }
    expect(isDeno()).toEqual(true)

    g.Deno = {}
    expect(isDeno()).toEqual(false)
  } finally {
    if (hadDeno) g.Deno = prevDeno
    else delete g.Deno
  }
})
