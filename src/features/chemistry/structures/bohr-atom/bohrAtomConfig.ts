import { ATOMS, isElementSymbol, type ElementSymbol } from '@/engines/structure/atomicStructure'

export type BohrAtomConfig = {
  elements: ElementSymbol[]
  initialSymbol: ElementSymbol
  showAtomicNumber: boolean
}

export const readBohrAtomConfig = (config: Record<string, unknown>): BohrAtomConfig => {
  const listed = Array.isArray(config.elements) ? [...new Set(config.elements.filter(isElementSymbol))] : []
  const elements = listed.length > 0 ? listed : ATOMS.map(({ symbol }) => symbol)

  return {
    elements,
    initialSymbol: isElementSymbol(config.element) && elements.includes(config.element) ? config.element : elements[0],
    showAtomicNumber: config.showAtomicNumber === true,
  }
}
