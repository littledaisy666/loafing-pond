import { useEffect, useMemo, useState } from 'react';
import { DuckAwayHint } from './components/DuckAwayHint';
import { PoolCanvas } from './components/PoolCanvas';
import { ShareButton } from './components/ShareButton';
import { StatusBar } from './components/StatusBar';
import { usePoolSocket } from './hooks/usePoolSocket';
import { isDuckInViewport } from './renderer/coordinates';
import './styles/pool.css';

const duckAwayDelayMs = 3000;

export default function App() {
  const { connected, onlineCount, duckCount, ducks, viewport } = usePoolSocket();
  const [ducksAwaySince, setDucksAwaySince] = useState<number | null>(null);
  const visibleDuckCount = useMemo(() => {
    if (!viewport) return ducks.length;
    return ducks.filter((duck) => isDuckInViewport(duck, viewport)).length;
  }, [ducks, viewport]);

  useEffect(() => {
    if (!connected || visibleDuckCount > 0) {
      setDucksAwaySince(null);
      return;
    }
    setDucksAwaySince((current) => current ?? Date.now());
  }, [connected, visibleDuckCount]);

  const showAwayHint = ducksAwaySince !== null && Date.now() - ducksAwaySince > duckAwayDelayMs;

  return (
    <main className="app-shell">
      <StatusBar connected={connected} onlineCount={onlineCount} duckCount={duckCount} />
      <section className="pond-card" aria-label="摸鱼池画布">
        <PoolCanvas ducks={ducks} viewport={viewport} />
        <DuckAwayHint
          connected={connected}
          onlineCount={onlineCount}
          visibleDuckCount={visibleDuckCount}
          showAwayHint={showAwayHint}
        />
      </section>
      <footer className="bottom-bar">
        <p>{onlineCount <= 1 ? '你现在独占泳池，叫同事来一起拼。' : '大家的屏幕正在拼成同一个泳池。'}</p>
        <ShareButton />
      </footer>
    </main>
  );
}
