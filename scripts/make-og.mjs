// Social preview card (1200x630) -> static/og.png.  node scripts/make-og.mjs
import { createRequire } from 'node:module';
const require = createRequire(process.env.PW_FROM ?? import.meta.url);
const { chromium } = require('@playwright/test');

const chips = ['Agentic RAG', 'LangGraph', 'Hybrid retrieval', 'LLM evaluation', 'FastAPI'];
const metrics = [
	['7.6×', 'faster LLM synthesis'],
	['−43%', 'LLM context / query'],
	['1.000', 'retrieval recall'],
	['7/7', 'refusals correct']
];
const html = `<!doctype html><html><head><style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:'Segoe UI',Inter,Arial,sans-serif;color:#f3f3f8;overflow:hidden;
background:radial-gradient(700px 420px at 0% 0%,rgba(124,108,255,.45),transparent 70%),radial-gradient(640px 420px at 100% 100%,rgba(34,200,255,.25),transparent 70%),#07070d}
.grid{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:26px 26px}
.wrap{position:relative;padding:64px 72px}
.pill{display:inline-flex;gap:10px;align-items:center;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);border-radius:99px;padding:8px 16px;font-size:20px;color:#c9c8da}
.dot{width:10px;height:10px;border-radius:50%;background:#45e0a2;box-shadow:0 0 12px #45e0a2}
h1{margin-top:30px;font-size:76px;letter-spacing:-3px;font-weight:800;line-height:1}
h2{margin-top:16px;font-size:38px;font-weight:600;letter-spacing:-1px}
.g{background:linear-gradient(100deg,#a99dff,#4fd6ff);-webkit-background-clip:text;color:transparent}
.chips{margin-top:26px;display:flex;gap:10px}
.chip{font-family:Consolas,monospace;font-size:19px;padding:7px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#d4d2ee}
.m{position:absolute;left:72px;right:72px;bottom:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:18px;padding:18px 22px}
.v{font-size:44px;font-weight:700;letter-spacing:-1.5px}
.l{font-size:18px;color:#a9a7c7;margin-top:2px}
</style></head><body><div class="grid"></div><div class="wrap">
<div class="pill"><span class="dot"></span>Open to AI Engineer roles · Mumbai · relocation / remote</div>
<h1>Ayush Tikone</h1>
<h2>AI Engineer · <span class="g">LLM systems that cite every claim</span></h2>
<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
</div>
<div class="m">${metrics.map(([v, l]) => `<div class="card"><div class="v g">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.screenshot({ path: new URL('../static/og.png', import.meta.url).pathname.replace(/^\/(\w:)/, '$1') });
await b.close();
console.log('wrote static/og.png');
