import { ConfigProvider, Segmented } from 'antd'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { boardTheme } from '@/theme/antdTheme'

type LabShellProps = {
  title: string
  lessonLabel?: string
  toolbar?: ReactNode
  scene: ReactNode
  panel: ReactNode
  assistant?: ReactNode
}

type AsideTab = 'lab' | 'assistant'

// Full-height lab layout: 3D scene on the chalkboard, controls on notebook paper.
export const LabShell = ({ title, lessonLabel, toolbar, scene, panel, assistant }: LabShellProps) => {
  const { t } = useTranslation()
  // The assistant mounts on first open (its chunk is heavy), then stays mounted so the draft
  // and a reply in progress survive switching tabs.
  const [{ tab, hasOpenedAssistant }, setAside] = useState({ tab: 'lab' as AsideTab, hasOpenedAssistant: false })
  const selectTab = (next: AsideTab) =>
    setAside((current) => ({ tab: next, hasOpenedAssistant: current.hasOpenedAssistant || next === 'assistant' }))

  return (
    <div className="bg-board flex min-h-dvh flex-col text-chalk lg:h-dvh">
      <ConfigProvider theme={boardTheme}>
        <header className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <Link to="/lab" className="rounded-md font-semibold text-chalk-dim hover:text-chalk">
            {t('common.lab')}
          </Link>
          <div className="min-w-0 flex-1">
            {lessonLabel && <p className="m-0 truncate font-chalk text-lg text-chalk-dim">{lessonLabel}</p>}
            <h1 className="m-0 truncate text-xl font-bold chalk-glow">{title}</h1>
          </div>
          {toolbar}
          <LanguageSwitcher />
        </header>
      </ConfigProvider>
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="relative h-[58vh] min-h-[320px] lg:h-auto">{scene}</div>
        <aside className="bg-notebook flex min-h-0 flex-col text-ink">
          {assistant && (
            <div className="px-5 pt-4 lg:px-6">
              <Segmented<AsideTab>
                block
                value={tab}
                onChange={selectTab}
                options={[
                  { label: t('chat.tabs.lab'), value: 'lab' },
                  { label: t('chat.tabs.assistant'), value: 'assistant' },
                ]}
              />
            </div>
          )}
          {/* Hidden rather than unmounted so switching tabs keeps the panel's inputs. */}
          <div hidden={tab !== 'lab'} className="min-h-0 flex-1 overflow-y-auto px-5 py-6 lg:px-6">
            {panel}
          </div>
          {assistant && hasOpenedAssistant && (
            <div hidden={tab !== 'assistant'} className="flex h-[75vh] min-h-0 flex-col lg:h-auto lg:flex-1">
              {assistant}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
