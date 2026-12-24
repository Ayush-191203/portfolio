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
body{width:1200px;height:630px;font-family:'Segoe UI',Inter,Arial,sans-serif;color:#eef0f5;overflow:hidden;background:#0b0d14}
.wrap{position:relative;padding:64px 72px}
.pill{display:inline-flex;gap:10px;align-items:center;border:1px solid rgba(238,240,245,.12);background:#11141c;border-radius:10px;padding:8px 16px;font-size:20px;color:#a3a9b8}
.dot{width:10px;height:10px;border-radius:50%;background:#4cc38a}
h1{margin-top:30px;font-size:80px;letter-spacing:-2.4px;font-weight:600;line-height:1}
h2{margin-top:18px;font-size:38px;font-weight:500;letter-spacing:-0.8px;color:#a3a9b8}
.g{color:#eef0f5}
.g sup{font-family:Consolas,monospace;font-size:20px;color:#8db8ff;margin-left:2px}
.chips{margin-top:26px;display:flex;gap:22px}
.chip{font-family:Consolas,monospace;font-size:19px;color:#a3a9b8}
.m{position:absolute;left:72px;right:72px;bottom:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.card{border:1px solid rgba(238,240,245,.1);background:#11141c;border-radius:14px;padding:18px 22px}
.v{font-size:44px;font-weight:500;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.card:first-child .v{color:#8db8ff}
.l{font-size:18px;color:#7f879a;margin-top:2px}
</style></head><body><div class="wrap">
<div class="pill"><span class="dot"></span>Open to AI Engineer roles · Mumbai · relocation / remote</div>
<h1>Ayush Tikone</h1>
<h2>AI Engineer · <span class="g">LLM systems that cite every claim<sup>[1]</sup></span></h2>
<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
</div>
<div class="m">${metrics.map(([v, l]) => `<div class="card"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.screenshot({ path: new URL('../static/og.png', import.meta.url).pathname.replace(/^\/(\w:)/, '$1') });
await b.close();
console.log('wrote static/og.png');
