const ISOTOPES = [
  { symbol: 'H', neutrons: 0 },
  { symbol: 'He', neutrons: 2 },
  { symbol: 'Li', neutrons: 4 },
  { symbol: 'Be', neutrons: 5 },
  { symbol: 'B', neutrons: 6 },
  { symbol: 'C', neutrons: 6 },
  { symbol: 'N', neutrons: 7 },
  { symbol: 'O', neutrons: 8 },
  { symbol: 'F', neutrons: 10 },
  { symbol: 'Ne', neutrons: 10 },
  { symbol: 'Na', neutrons: 12 },
  { symbol: 'Mg', neutrons: 12 },
  { symbol: 'Al', neutrons: 14 },
  { symbol: 'Si', neutrons: 14 },
  { symbol: 'P', neutrons: 16 },
  { symbol: 'S', neutrons: 16 },
  { symbol: 'Cl', neutrons: 18 },
  { symbol: 'Ar', neutrons: 22 },
  { symbol: 'K', neutrons: 20 },
  { symbol: 'Ca', neutrons: 20 },
] as const

export type ElementSymbol = (typeof ISOTOPES)[number]['symbol']

export type Atom = {
  symbol: ElementSymbol
  protons: number
  neutrons: number
}

export type AtomCounts = {
  protons: number
  neutrons: number
  electrons: number
  shells: number[]
  shellCount: number
  outerElectrons: number
}

export const ATOMS: readonly Atom[] = ISOTOPES.map(({ symbol, neutrons }, index) => ({
  symbol,
  protons: index + 1,
  neutrons,
}))

const ATOM_BY_SYMBOL = Object.fromEntries(ATOMS.map((atom) => [atom.symbol, atom])) as Record<ElementSymbol, Atom>

const SHELL_CAPACITIES = [2, 8, 8, 2]

const MAX_BOHR_ELECTRONS =SHELL_CAPACITIES.reduce((sum, capacity) => sum + capacity, 0)

export const isElementSymbol = (value: unknown): value is ElementSymbol =>
  ATOMS.some(({ symbol }) => symbol === value)

export const getAtom = (symbol: ElementSymbol): Atom => ATOM_BY_SYMBOL[symbol]

export const getElectronShells = (electrons: number): number[] => {
  if (!Number.isInteger(electrons) || electrons < 0 || electrons > MAX_BOHR_ELECTRONS) {
    throw new RangeError(`Bohr shell filling covers 0 to ${MAX_BOHR_ELECTRONS} electrons, got ${electrons}`)
  }
  return SHELL_CAPACITIES.reduce<number[]>((shells, capacity) => {
    const placed = shells.reduce((sum, count) => sum + count, 0)
    const count = Math.min(capacity, electrons - placed)
    return count > 0 ? [...shells, count] : shells
  }, [])
}

export const getAtomCounts = ({ protons, neutrons }: Atom): AtomCounts => {
  const shells = getElectronShells(protons)
  return {
    protons,
    neutrons,
    electrons: protons,
    shells,
    shellCount: shells.length,
    outerElectrons: shells.at(-1) ?? 0,
  }
}

export const getPeriodicPosition = (protons: number) => {
  const shells = getElectronShells(protons)
  return { period: shells.length, group: protons === 2 ? 8 : (shells.at(-1) ?? 0) }
}
