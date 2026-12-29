import { expect, test } from 'bun:test'
import { addressOfPerson, personIn } from '../src/lib/usePersonAddress'
import { trees } from './trees'

test.each(trees)('every card of %s has an address', (_, { people }) => {
  for (const id of Object.keys(people)) expect(personIn(addressOfPerson(id))).toBe(id)
  expect(personIn('')).toBeNull()
})
