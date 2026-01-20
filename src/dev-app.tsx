import { createRoot } from 'react-dom/client'
import { LincButton } from './components/Button'

export function DevApp() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Linc UI Development Test - Hot Reload Working!</h1>
      <LincButton variant='contained' onClick={() => alert('Button clicked!')}>
        Test Button
      </LincButton>
      <LincButton variant='outlined' style={{ marginLeft: '10px' }}>
        Outlined Button
      </LincButton>
      <LincButton variant='text' style={{ marginLeft: '10px' }}>
        Text Button
      </LincButton>
    </div>
  )
}

const container = document.getElementById('root')
if (container) {
  const root = createRoot(container)
  root.render(<DevApp />)
}
