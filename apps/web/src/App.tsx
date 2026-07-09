import { PoolCanvas } from './components/PoolCanvas';
import { ShareButton } from './components/ShareButton';
import { StatusBar } from './components/StatusBar';
import { usePoolSocket } from './hooks/usePoolSocket';
import './styles/pool.css';

export default function App() {
  const { connected, onlineCount } = usePoolSocket();

  return (
    <main className="app-shell">
      <StatusBar connected={connected} onlineCount={onlineCount} />
      <section className="pond-card" aria-label="摸鱼池画布">
        <PoolCanvas />
      </section>
      <footer className="bottom-bar">
        <p>先看看鸭鸭漂流。多人拼池将在下一阶段接入。</p>
        <ShareButton />
      </footer>
    </main>
  );
}
