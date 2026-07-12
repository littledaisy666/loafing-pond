interface StatusBarProps {
  connected: boolean;
  onlineCount: number;
  duckCount: number;
}

export function StatusBar({ connected, onlineCount, duckCount }: StatusBarProps) {
  return (
    <header className="status-bar">
      <div>
        <p className="eyebrow">Loafing Pond</p>
        <h1>摸鱼池</h1>
      </div>
      <div className="status-pills" aria-live="polite">
        <span className="pill">当前在线：{onlineCount} 人</span>
        <span className="pill">鸭鸭数量：{duckCount || 1}</span>
        <span className={connected ? 'pill pill--connected' : 'pill pill--muted'}>
          {connected ? '后端已连接' : '正在连接后端'}
        </span>
      </div>
    </header>
  );
}
