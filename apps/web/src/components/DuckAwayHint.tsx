interface DuckAwayHintProps {
  connected: boolean;
  onlineCount: number;
  visibleDuckCount: number;
  showAwayHint: boolean;
}

export function DuckAwayHint({ connected, onlineCount, visibleDuckCount, showAwayHint }: DuckAwayHintProps) {
  if (!connected) {
    return <div className="duck-hint">正在连接摸鱼池...</div>;
  }

  if (onlineCount <= 1) {
    return <div className="duck-hint">你现在独占泳池，叫同事来一起拼。</div>;
  }

  if (visibleDuckCount === 0 && showAwayHint) {
    return <div className="duck-hint">鸭鸭现在漂在别人的屏幕里...</div>;
  }

  return <div className="duck-hint duck-hint--subtle">大家的屏幕正在拼成同一个泳池。</div>;
}
