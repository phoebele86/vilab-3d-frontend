import { useTranslation } from 'react-i18next'

import { getElementStyle } from '@/engines/structure/elements'
import type { TimelineViewProps } from '@/engines/timeline/types'
import { useReaction } from '@/features/chemistry/queries'
import { useReactionEquation } from '@/features/chemistry/reactions/reaction/reactionStore'
import type { ReactionDetail } from '@/types/api'

const countElements = (atoms: ReactionDetail['left']['atoms']) =>
  atoms.reduce<Record<string, number>>((counts, { el }) => ({ ...counts, [el]: (counts[el] ?? 0) + 1 }), {})

export const ReactionDetails = ({ config }: TimelineViewProps) => {
  const { t } = useTranslation()
  const equation = useReactionEquation((state) => state.equation)
  const { data: reaction } = useReaction(equation)
  if (!reaction) return null

  const leftCounts = countElements(reaction.left.atoms)
  const rightCounts = countElements(reaction.right.atoms)

  return (
    <section>
      <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.reaction.atomsTitle')}</h2>
      <table className="mt-3 w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-grid-strong text-sm text-ink-soft">
            <th className="py-2 font-semibold">{t('scenarios.reaction.element')}</th>
            <th className="py-2 font-semibold">{t('scenarios.reaction.before')}</th>
            <th className="py-2 font-semibold">{t('scenarios.reaction.after')}</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(leftCounts).map(([symbol, count]) => (
            <tr key={symbol} className="border-b border-grid-strong">
              <td className="py-2">
                <span
                  aria-hidden="true"
                  className="mr-2 inline-block size-3 rounded-full align-middle"
                  style={{ backgroundColor: getElementStyle(symbol).color }}
                />
                {symbol}
              </td>
              <td className="py-2 font-semibold">{count}</td>
              <td className="py-2 font-semibold">{rightCounts[symbol] ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 mb-0 text-sm text-ink-soft">
        {config.showAtomCounter === true ? t('scenarios.reaction.conservationNote') : t('scenarios.reaction.bondNote')}
      </p>
    </section>
  )
}
