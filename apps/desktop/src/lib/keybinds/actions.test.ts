import { describe, expect, it } from 'vitest'

import { defaultBindings, keybindAction } from './actions'

describe('desktop keybind actions', () => {
  it('exposes unbound reasoning level actions for the keyboard shortcuts panel', () => {
    expect(keybindAction('composer.reasoningUp')).toMatchObject({ category: 'composer', defaults: [] })
    expect(keybindAction('composer.reasoningDown')).toMatchObject({ category: 'composer', defaults: [] })
    expect(defaultBindings()['composer.reasoningUp']).toEqual([])
    expect(defaultBindings()['composer.reasoningDown']).toEqual([])
  })
})
