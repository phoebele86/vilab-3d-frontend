import { useTranslation } from 'react-i18next'

import { getAtom, getElectronShells } from '@/engines/structure/atomicStructure'
import { PARTICLE_COLORS } from '@/engines/structure/bohrLayout'
import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import { BOND_COLORS, LATTICE_ION_STYLES } from '@/features/chemistry/reactions/chemical-bonds/bondColors'
import { getCurrentAct, type BondAct } from '@/features/chemistry/reactions/chemical-bonds/chemicalBondsTimeline'

type LegendKey =
  | 'proton'
  | 'neutron'
  | 'sodiumElectron'
  | 'chlorineElectron'
  | 'sodiumIon'
  | 'chlorideIon'
  | 'oxygenElectron'
  | 'hydrogenElectron'
  | 'sharedPair'

type LegendItem = {
  key: LegendKey
  color: string
}

const NUCLEUS_LEGEND: LegendItem[] = [
  { key: 'proton', color: PARTICLE_COLORS.proton },
  { key: 'neutron', color: PARTICLE_COLORS.neutron },
]

const LEGEND: Record<BondAct, LegendItem[]> = {
  ionic: [
    ...NUCLEUS_LEGEND,
    { key: 'sodiumElectron', color: BOND_COLORS.donorElectron },
    { key: 'chlorineElectron', color: BOND_COLORS.acceptorElectron },
  ],
  lattice: [
    { key: 'sodiumIon', color: LATTICE_ION_STYLES.Na.color },
    { key: 'chlorideIon', color: LATTICE_ION_STYLES.Cl.color },
  ],
  covalent: [
    ...NUCLEUS_LEGEND,
    { key: 'oxygenElectron', color: BOND_COLORS.acceptorElectron },
    { key: 'hydrogenElectron', color: BOND_COLORS.donorElectron },
    { key: 'sharedPair', color: BOND_COLORS.sharedPair },
  ],
}

type ShellRow = {
  symbol: string
  ion?: string
  electrons: number
  bondedElectrons: number
}

const SHELL_ROWS: Record<Exclude<BondAct, 'lattice'>, ShellRow[]> = {
  ionic: [
    { symbol: 'Na', ion: 'Na⁺', electrons: getAtom('Na').protons, bondedElectrons: getAtom('Na').protons - 1 },
    { symbol: 'Cl', ion: 'Cl⁻', electrons: getAtom('Cl').protons, bondedElectrons: getAtom('Cl').protons + 1 },
  ],
  covalent: [
    { symbol: 'O', electrons: getAtom('O').protons, bondedElectrons: getAtom('O').protons + 2 },
    { symbol: 'H', electrons: getAtom('H').protons, bondedElectrons: getAtom('H').protons + 1 },
  ],
}

const formatShells = (electrons: number) => getElectronShells(electrons).join(', ')

export const ChemicalBondsDetails = () => {
  const { t } = useTranslation()
  const act = useTimelinePlayback((state) => getCurrentAct(state.progress))

  return (
    <section className="space-y-5">
      <div>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.chemical-bonds.legend.title')}</h2>
        <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-x-4 gap-y-2 p-0 text-sm text-ink">
          {LEGEND[act].map(({ key, color }) => (
            <li key={key} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block size-3 shrink-0 rounded-full border border-grid-strong"
                style={{ backgroundColor: color }}
              />
              {t(`scenarios.chemical-bonds.legend.${key}`)}
            </li>
          ))}
        </ul>
      </div>

      {act === 'lattice' ? (
        <p className="m-0 text-ink">{t('scenarios.chemical-bonds.latticeNote')}</p>
      ) : (
        <div>
          <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.chemical-bonds.shells.title')}</h2>
          <table className="mt-3 w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-grid-strong text-sm text-ink-soft">
                <th className="py-2 font-semibold">{t('scenarios.chemical-bonds.shells.element')}</th>
                <th className="py-2 font-semibold">{t('scenarios.chemical-bonds.shells.atom')}</th>
                <th className="py-2 font-semibold">
                  {act === 'ionic'
                    ? t('scenarios.chemical-bonds.shells.ion')
                    : t('scenarios.chemical-bonds.shells.molecule')}
                </th>
              </tr>
            </thead>
            <tbody>
              {SHELL_ROWS[act].map(({ symbol, ion, electrons, bondedElectrons }) => (
                <tr key={symbol} className="border-b border-grid-strong">
                  <td className="py-2 font-semibold">{symbol}</td>
                  <td className="py-2">{formatShells(electrons)}</td>
                  <td className="py-2">
                    {ion && <span className="mr-1 font-semibold">{ion}:</span>}
                    {formatShells(bondedElectrons)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {act === 'covalent' && (
            <p className="mt-3 mb-0 text-sm text-ink-soft">{t('scenarios.chemical-bonds.shells.sharedNote')}</p>
          )}
        </div>
      )}
    </section>
  )
}
