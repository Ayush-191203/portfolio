// Visual QA: node scripts/shots.mjs <url> <outDir>   (needs @playwright/test resolvable)
import { createRequire } from 'node:module';
const require = createRequire(process.env.PW_FROM ?? import.meta.url);
const { chromium } = require('@playwright/test');
const [url, out] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
for (const [name, vp, scheme] of [
	['desk-dark', { width: 1440, height: 900 }, 'dark'],
	['desk-light', { width: 1440, height: 900 }, 'light'],
	['mobile-dark', { width: 375, height: 812 }, 'dark']
]) {
	const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
	await ctx.addInitScript((s) => {
		localStorage.setItem('theme', s);
		localStorage.setItem('force3d', '1');
	}, scheme);
	const p = await ctx.newPage();
	p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
	p.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
	await p.goto(url, { waitUntil: 'networkidle' });
	await p.mouse.move(700, 400);
	await p.waitForTimeout(3500);
	await p.screenshot({ path: `${out}/${name}-hero.png` });
	// reveal everything, then full page
	await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('in')));
	await p.waitForTimeout(900);
	await p.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
	const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	if (overflow > 0) {
		const culprits = await p.evaluate(() =>
			[...document.querySelectorAll('body *')]
				.filter((e) => !e.closest('.marquee') && e.getBoundingClientRect().right > innerWidth + 1)
				.slice(0, 6)
				.map((e) => `${e.tagName}.${String(e.className).slice(0, 70)} r=${Math.round(e.getBoundingClientRect().right)}`)
		);
		errors.push(`${name}: horizontal overflow ${overflow}px: ${culprits.join(' | ')}`);
	}
	await ctx.close();
}
await browser.close();
console.log(errors.length ? errors.join('\n') : 'no errors');
