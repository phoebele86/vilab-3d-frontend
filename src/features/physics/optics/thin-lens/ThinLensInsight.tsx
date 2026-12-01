import { Alert, Tag } from 'antd'
import { useTranslation } from 'react-i18next'

import type { ParameterValues } from '@/engines/simulation/types'
import { getLensImage, toLensSetup, type LensImage } from '@/features/physics/optics/thin-lens/lensOptics'
import { RAY_COLORS } from '@/features/physics/optics/thin-lens/rayColors'

const RAYS = ['parallel', 'center', 'focal'] as const

const getImageTraits = ({ isReal, magnification }: LensImage) => {
  const size = Math.abs(magnification)
  const sizeKey = Math.abs(size - 1) < 0.01 ? 'sameSize' : size > 1 ? 'larger' : 'smaller'
  return [isReal ? 'real' : 'virtual', magnification < 0 ? 'inverted' : 'upright', sizeKey] as const
}

export const ThinLensInsight = ({ values }: { values: ParameterValues }) => {
  const { t } = useTranslation()
  const image = getLensImage(toLensSetup(values))

  return (
    <div className="space-y-7">
      <section aria-live="polite">
        {image ? (
          <>
            <div className="flex flex-wrap gap-2">
              {getImageTraits(image).map((trait) => (
                <Tag key={trait} color="purple" className="m-0 text-sm">
                  {t(`scenarios.thin-lens.image.${trait}`)}
                </Tag>
              ))}
            </div>
            <p className="mt-3 mb-0 text-sm text-ink-soft">
              {image.isReal ? t('scenarios.thin-lens.behindLens') : t('scenarios.thin-lens.sameSideAsObject')}
            </p>
            {Math.abs(image.distance) > 60 && (
              <p className="mt-2 mb-0 text-sm text-ink-soft">{t('scenarios.thin-lens.outOfView')}</p>
            )}
          </>
        ) : (
          <Alert type="info" showIcon message={t('scenarios.thin-lens.noImage')} />
        )}
      </section>

      <section>
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('scenarios.thin-lens.rays.title')}</h2>
        <ul className="mt-3 mb-0 space-y-2 pl-0">
          {RAYS.map((ray) => (
            <li key={ray} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-1 w-8 rounded-full" style={{ backgroundColor: RAY_COLORS[ray] }} />
              {t(`scenarios.thin-lens.rays.${ray}`)}
            </li>
          ))}
        </ul>
        <p className="mt-3 mb-0 text-sm text-ink-soft">{t('scenarios.thin-lens.rays.hint')}</p>
      </section>
    </div>
  )
}
