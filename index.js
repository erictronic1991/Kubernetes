const http = require('http');

const PORT = process.env.PORT || 3000;
const HOSTNAME = '0.0.0.0';

function getEnvInfo() {
  const podName = process.env.HOSTNAME || 'unknown';
  const nodeName = process.env.NODE_NAME || 'unknown';
  const namespace = process.env.POD_NAMESPACE || 'default';
  return { podName, nodeName, namespace };
}

const requestListener = (req, res) => {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (req.url === '/api') {
    const info = getEnvInfo();
    const payload = {
      message: 'Hello from Kubernetes demo Node.js app!',
      time: new Date().toISOString(),
      env: info,
      headers: req.headers,
      url: req.url,
      method: req.method,
    };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload, null, 2));
    return;
  }

  // Default route: render a friendly HTML page
  const { podName, nodeName, namespace } = getEnvInfo();
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Kubernetes Demo • Node.js</title>
  <style>
    :root { --bg:#0b1020; --card:#121a33; --accent:#4f80ff; --ok:#22c55e; --muted:#9aa4b2; }
    * { box-sizing: border-box; }
    body { margin:0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif; background: var(--bg); color: #e6edf3; display:grid; place-items:center; min-height:100vh; }
    .card { width: min(880px, 92vw); background: linear-gradient(180deg, rgba(79,128,255,0.12), transparent 120%), var(--card); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:28px 28px 22px; box-shadow: 0 10px 30px rgba(0,0,0,0.35); }
    h1 { margin: 0 0 6px; font-weight:700; font-size: 1.6rem; letter-spacing: .2px; }
    p.subtitle { margin:0 0 18px; color: var(--muted); }
    .grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:14px; margin: 18px 0 12px; }
    .kv { background: rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:12px; }
    .k { font-size:.78rem; color: var(--muted); }
    .v { font-size: 1.05rem; font-weight: 600; margin-top: 4px; }
    .links { display:flex; gap:10px; margin-top: 8px; flex-wrap: wrap; }
    a.btn { text-decoration:none; color:white; background: var(--accent); padding:10px 12px; border-radius: 8px; font-weight: 600; border: 1px solid rgba(255,255,255,0.18); }
    a.secondary { background: transparent; border:1px solid rgba(255,255,255,0.2); color:#e6edf3; }
    code { background: rgba(255,255,255,0.06); padding: 2px 6px; border-radius: 6px; }
    footer { margin-top: 14px; font-size: .84rem; color: var(--muted); display:flex; justify-content:space-between; gap:10px; align-items:center; }
    .status { color: var(--ok); font-weight: 700; }
  </style>
</head>
<body>
  <main class="card">
    <h1>🚀 Kubernetes Demo (Node.js)</h1>
    <p class="subtitle">This app is running inside a Kubernetes Pod and served via a Service. Use it to verify connectivity and environment details.</p>

    <div class="grid">
      <div class="kv"><div class="k">Pod</div><div class="v">${podName}</div></div>
      <div class="kv"><div class="k">Node</div><div class="v">${nodeName}</div></div>
      <div class="kv"><div class="k">Namespace</div><div class="v">${namespace}</div></div>
      <div class="kv"><div class="k">Server time (UTC)</div><div class="v">${new Date().toISOString()}</div></div>
    </div>

    <div class="links">
      <a class="btn" href="/api">View JSON</a>
      <a class="btn secondary" href="/healthz">Health Check</a>
    </div>

    <footer>
      <div>Status: <span class="status">Healthy</span></div>
      <div>Container port <code>3000</code> • Service NodePort <code>30080</code></div>
    </footer>
  </main>
</body>
</html>`;

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
};

const server = http.createServer(requestListener);

server.listen(PORT, HOSTNAME, () => {
  console.log(`Server running at http://${HOSTNAME}:${PORT}/`);
});
