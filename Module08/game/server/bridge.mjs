// Local game-level bridge. It never accesses COM or the existing Sensor Lab.
let wsModule;
try { wsModule = await import('ws'); }
catch { wsModule = await import('../vendor/ws/wrapper.mjs'); }
const { WebSocketServer, WebSocket } = wsModule;

export function attachBridge(server, { onHardwarePresence = () => {} } = {}) {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 32768 });
  const games = new Set();
  const controllers = new Map();
  const states = new Map([['hardware', false], ['simulation', false]]);
  let lastGameState = null;
  const send = (socket, object) => { if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(object)); };
  const forward = (source, message) => {
    for (const game of games) send(game, { source, message });
  };
  const upgrade = (req, socket, head) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/motion-pool') return;
    const role = url.searchParams.get('role');
    if (!['game','controller','simulator'].includes(role)) {socket.destroy();return;}
    wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, role));
  };
  server.on('upgrade', upgrade);
  wss.on('connection', (ws, role) => {
    if (role === 'game') {
      games.add(ws);
      for (const [source, connected] of states) send(ws, { source, message: { type: 'connection', connected } });
      ws.on('message', raw => {
        try {
          const m = JSON.parse(raw);
          if (m?.type !== 'game_state') return;
          lastGameState = m;
          for (const peer of controllers.values()) send(peer, m);
        } catch { /* Reject malformed game data. */ }
      });
      ws.on('close', () => games.delete(ws));
      return;
    }
    const source = role === 'simulator' ? 'simulation' : 'hardware';
    const old = controllers.get(source);
    if (old) old.close(1000, 'Replaced by another controller');
    controllers.set(source, ws);
    if (source === 'hardware') onHardwarePresence(true);
    states.set(source, false);
    forward(source, { type: 'connection', connected: false });
    if(lastGameState) send(ws, lastGameState);
    ws.on('message', raw => {
      if(controllers.get(source)!==ws)return;
      try {
        const m = JSON.parse(raw);
        if (m?.type === 'connection' && typeof m.connected === 'boolean') states.set(source, m.connected);
        forward(source, m);
      } catch {send(ws, {type:'error',reason:'invalid_json'});}
    });
    ws.on('close', () => {
      if (controllers.get(source) !== ws) return;
      controllers.delete(source);states.set(source,false);
      if (source === 'hardware') onHardwarePresence(false);
      forward(source,{type:'connection', connected:false});
    });
  });
  server.on('close', () => { for(const client of wss.clients) client.terminate(); wss.close(); });
  return wss;
}
