import { useState } from 'react';

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button className="share-button" type="button" onClick={handleShare}>
      {copied ? '链接已复制' : '叫同事一起拼泳池'}
    </button>
  );
}
