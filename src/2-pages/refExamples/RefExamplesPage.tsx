import { useState } from 'react'
import { ClickTimer } from 'features/refExamples/ClickTimer'
import { PreviousInput } from 'features/refExamples/PreviousInput'
import { FocusTracker } from 'features/refExamples/FocusTracker'
import { DebouncedLogger } from 'features/refExamples/DebouncedLogger'
import { WebSocketLogger } from 'features/refExamples/WebSocketLogger'

const components = ['ClickTimer', 'PreviousInput', 'FocusTracker', 'DebouncedLogger', 'WebSocketLogger'] as const
type ComponentName = (typeof components)[number]

const componentMap: Record<ComponentName, React.ReactNode> = {
  ClickTimer: <ClickTimer />,
  PreviousInput: <PreviousInput />,
  FocusTracker: <FocusTracker />,
  DebouncedLogger: <DebouncedLogger />,
  WebSocketLogger: <WebSocketLogger />,
}

export function RefExamplesPage() {
  const [active, setActive] = useState<ComponentName | null>(null)

  return (
    <div>
      <nav style={{ display: 'flex', gap: '8px', padding: '12px', borderBottom: '1px solid #ccc' }}>
        {components.map((name) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            style={{ fontWeight: active === name ? 'bold' : 'normal' }}
          >
            {name}
          </button>
        ))}
      </nav>

      <main style={{ padding: '16px' }}>
        {active ? componentMap[active] : <p>Выберите компонент</p>}
      </main>
    </div>
  )
}
