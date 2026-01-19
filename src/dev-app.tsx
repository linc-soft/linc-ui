import { createRoot } from 'react-dom/client';
import { Button } from './components/Button';

export function DevApp() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Linc UI Development Test - Hot Reload Working!</h1>
      <Button variant='contained' onClick={() => alert('Button clicked!')}>
        Test Button
      </Button>
      <Button variant='outlined' style={{ marginLeft: '10px' }}>
        Outlined Button
      </Button>
      <Button variant='text' style={{ marginLeft: '10px' }}>
        Text Button
      </Button>
    </div>
  );
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<DevApp />);
}
