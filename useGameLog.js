import { useState } from 'react';

const MAX_MESSAGES = 11;

export default function useGameLog() {
  const [log, setLog] = useState(Array(MAX_MESSAGES).fill(<br />));

  const add = (msg) => {
    console.log(msg);
    setLog((prev) => {
      const next = [...prev, `${msg}<br>`];
      return next.length > MAX_MESSAGES ? next.slice(-MAX_MESSAGES) : next;
    });
  };

  const clear = () => {
    setLog(Array(MAX_MESSAGES).fill("<br />"));
  };

  const render = () => {
    return (
      <div id="msg">
        <b><em>Game Log</em></b><br />
        <div dangerouslySetInnerHTML={{ __html: log.join('') }} />
      </div>
    );
  };

  return { add, clear, render };
}