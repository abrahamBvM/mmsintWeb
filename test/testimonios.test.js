import assert from 'node:assert/strict'
import test from 'node:test'
import {
  limitarTextoTestimonio,
  MAX_CARACTERES_TESTIMONIO,
} from '../src/data/testimonios.js'

test('preserves testimony text within the character limit', () => {
  const texto = 'Un testimonio breve.'
  assert.equal(limitarTextoTestimonio(texto), texto)
})

test('shortens longer testimony text to the limit without cutting a word', () => {
  const texto = `${'palabra '.repeat(30)}final`
  const resultado = limitarTextoTestimonio(texto)

  assert.ok(resultado.length <= MAX_CARACTERES_TESTIMONIO)
  assert.ok(resultado.endsWith('…'))
  assert.ok(!resultado.slice(0, -1).endsWith(' '))
})
