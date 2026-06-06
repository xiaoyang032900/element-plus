import { isString } from '../types'
import { isClient } from '../browser'
import { debugWarn } from '../error'

type GetElement = <T extends string | HTMLElement | Window | null | undefined>(
  target: T
) => T extends string ? HTMLElement | null : T

export const getElement = ((
  target: string | HTMLElement | Window | null | undefined
) => {
  if (!isClient || target === '') return null
  if (isString(target)) {
    try {
      return document.querySelector<HTMLElement>(target)
    } catch (e) {
      debugWarn('utils/dom/element', `invalid selector "${target}": ${e}`)
      return null
    }
  }
  return target
}) as GetElement
