import { createContext, useContext, useState, type ReactNode } from 'react'

/**
 * UI-only demo state. Nothing here is computed: it only remembers which prepared
 * screen state the presenter has clicked into (e.g. "Approved" pressed).
 */
export type FinanceMode = 'normal' | 'shariah'
export type Decision = 'pending' | 'approved' | 'review' | 'declined'

type Ctx = {
  mode: FinanceMode
  setMode: (m: FinanceMode) => void
  agent: boolean
  setAgent: (a: boolean) => void
  decisions: Record<string, Decision>
  setDecision: (id: string, d: Decision) => void
}

const DemoCtx = createContext<Ctx | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<FinanceMode>('normal')
  const [agent, setAgent] = useState(false)
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  return (
    <DemoCtx.Provider
      value={{
        mode,
        setMode,
        agent,
        setAgent,
        decisions,
        setDecision: (id, d) => setDecisions((prev) => ({ ...prev, [id]: d })),
      }}
    >
      {children}
    </DemoCtx.Provider>
  )
}

export function useDemo() {
  const c = useContext(DemoCtx)
  if (!c) throw new Error('useDemo must be used inside DemoProvider')
  return c
}
