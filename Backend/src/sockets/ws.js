import { WebSocketServer } from 'ws';

export function attachWSS(server) {
  const wss = new WebSocketServer({ server });
  const broadcast = (type, payload) => {
    const msg = JSON.stringify({ type, payload, ts: Date.now() });
    wss.clients.forEach((client) => {
      try { client.send(msg); } catch {}
    });
  };
  return { wss, broadcast };
}
