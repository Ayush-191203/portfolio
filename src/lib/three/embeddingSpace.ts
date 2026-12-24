/**
 * Hero scene: an "embedding space". Clustered points stand in for document chunks; a query
 * point hops between clusters and top-k nearest-neighbour links fire to it, i.e. vector search,
 * drawn. Three draw calls total (points, links, query), capped frame rate, paused off-screen.
 */
import * as THREE from 'three';

const K = 6;
const CLUSTERS = 8;
const PER = 170;

type Palette = { a: THREE.Color; b: THREE.Color; c: THREE.Color; link: THREE.Color; query: THREE.Color };
const palettes: Record<'dark' | 'light', Palette> = {
	dark: {
		a: new THREE.Color('#3f7cf0'),
		b: new THREE.Color('#8db8ff'),
		c: new THREE.Color('#9aa3b8'),
		link: new THREE.Color('#a9c8ff'),
		query: new THREE.Color('#ffffff')
	},
	light: {
		a: new THREE.Color('#2459d6'),
		b: new THREE.Color('#5b8def'),
		c: new THREE.Color('#6b7487'),
		link: new THREE.Color('#2459d6'),
		query: new THREE.Color('#111827')
	}
};

function gauss(rand: () => number) {
	const u = 1 - rand();
	const v = rand();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// deterministic layout: the same "space" every visit
function mulberry32(seed: number) {
	return () => {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const vert = /* glsl */ `
attribute float aSize;
attribute float aHi;
attribute float aSeed;
attribute vec3 color;
uniform float uTime;
uniform float uPixel;
varying vec3 vColor;
varying float vHi;
varying float vAlpha;
void main() {
	vec4 mv = modelViewMatrix * vec4(position, 1.0);
	float tw = 0.75 + 0.25 * sin(uTime * 1.6 + aSeed * 6.283);
	gl_PointSize = (aSize * (1.0 + aHi * 1.6)) * uPixel * (5.0 / -mv.z);
	gl_Position = projectionMatrix * mv;
	vColor = color;
	vHi = aHi;
	vAlpha = tw * clamp(1.5 - (-mv.z - 5.0) * 0.14, 0.35, 1.0);
}`;

const frag = /* glsl */ `
uniform float uLight;
varying vec3 vColor;
varying float vHi;
varying float vAlpha;
void main() {
	vec2 p = gl_PointCoord - 0.5;
	float d = length(p);
	if (d > 0.5) discard;
	float core = smoothstep(0.5, 0.0, d);
	float a = pow(core, 1.25) * (0.85 + 0.15 * vHi) * vAlpha;
	vec3 c = mix(vColor, vec3(1.0), vHi * 0.55 * (1.0 - uLight));
	gl_FragColor = vec4(c, a * (uLight > 0.5 ? 1.25 : 1.0));
}`;

export function createEmbeddingSpace(canvas: HTMLCanvasElement, opts: { dark: boolean }) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
	const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
	renderer.setPixelRatio(dpr);

	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
	camera.position.set(-0.35, -1.15, 9.5); // shifts the cloud up-right, clear of the trace card

	const world = new THREE.Group();
	world.rotation.set(0.35, -0.4, 0);
	world.scale.setScalar(0.88);
	scene.add(world);

	// ---------------------------------------------------------------- points
	const rand = mulberry32(19);
	const N = CLUSTERS * PER;
	const pos = new Float32Array(N * 3);
	const col = new Float32Array(N * 3);
	const size = new Float32Array(N);
	const hi = new Float32Array(N);
	const seed = new Float32Array(N);
	const tint = new Float32Array(N); // 0..1 position on the palette ramp, kept for theme swaps
	const centers: THREE.Vector3[] = [];
	for (let c = 0; c < CLUSTERS; c++) {
		// cluster centres on a squashed shell (dimensionality-reduction look)
		const th = (c / CLUSTERS) * Math.PI * 2 + rand() * 0.5;
		const ph = (rand() - 0.5) * 1.6;
		const r = 2.4 + rand() * 0.9;
		centers.push(new THREE.Vector3(Math.cos(th) * Math.cos(ph) * r, Math.sin(ph) * r * 0.75, Math.sin(th) * Math.cos(ph) * r));
	}
	for (let i = 0; i < N; i++) {
		const c = Math.floor(i / PER);
		const spread = 0.42 + (c % 3) * 0.08;
		const ctr = centers[c];
		pos[i * 3] = ctr.x + gauss(rand) * spread;
		pos[i * 3 + 1] = ctr.y + gauss(rand) * spread * 0.8;
		pos[i * 3 + 2] = ctr.z + gauss(rand) * spread;
		size[i] = 0.9 + rand() * 1.6;
		seed[i] = rand();
		tint[i] = (c / (CLUSTERS - 1)) * 0.85 + rand() * 0.15;
	}
	const geo = new THREE.BufferGeometry();
	geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
	geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
	geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
	geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
	const hiAttr = new THREE.BufferAttribute(hi, 1);
	hiAttr.setUsage(THREE.DynamicDrawUsage);
	geo.setAttribute('aHi', hiAttr);

	const uniforms = { uTime: { value: 0 }, uPixel: { value: dpr * 7.5 }, uLight: { value: 0 } };
	const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false });
	world.add(new THREE.Points(geo, mat));

	// ------------------------------------------------- kNN graph (static edges)
	const edge: number[] = [];
	for (let i = 0; i < N; i += 3) {
		const c0 = Math.floor(i / PER) * PER;
		let best = -1;
		let bd = Infinity;
		for (let j = c0; j < c0 + PER; j++) {
			if (j === i) continue;
			const dx = pos[i * 3] - pos[j * 3];
			const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
			const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
			const d = dx * dx + dy * dy + dz * dz;
			if (d < bd && d > 0.02) {
				bd = d;
				best = j;
			}
		}
		if (best >= 0) edge.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[best * 3], pos[best * 3 + 1], pos[best * 3 + 2]);
	}
	// cluster centroids chained into a sparse backbone
	for (let c = 0; c < CLUSTERS; c++) {
		const a = centers[c];
		const b = centers[(c + 1) % CLUSTERS];
		edge.push(a.x, a.y, a.z, b.x, b.y, b.z);
	}
	const edgeGeo = new THREE.BufferGeometry();
	edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edge, 3));
	const edgeMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.16, depthWrite: false });
	world.add(new THREE.LineSegments(edgeGeo, edgeMat));

	// ----------------------------------------------------------------- links
	const linkPos = new Float32Array(K * 2 * 3);
	const linkGeo = new THREE.BufferGeometry();
	const linkPosAttr = new THREE.BufferAttribute(linkPos, 3);
	linkPosAttr.setUsage(THREE.DynamicDrawUsage);
	linkGeo.setAttribute('position', linkPosAttr);
	const linkMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
	world.add(new THREE.LineSegments(linkGeo, linkMat));

	// ----------------------------------------------------------------- query
	const qGeo = new THREE.SphereGeometry(0.075, 20, 20);
	const qMat = new THREE.MeshBasicMaterial({ transparent: true });
	const query = new THREE.Mesh(qGeo, qMat);
	const haloMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.25, depthWrite: false });
	const halo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), haloMat);
	query.add(halo);
	world.add(query);

	function applyTheme(dark: boolean) {
		const p = palettes[dark ? 'dark' : 'light'];
		const tmp = new THREE.Color();
		for (let i = 0; i < N; i++) {
			const t = tint[i];
			if (t < 0.6) tmp.copy(p.a).lerp(p.b, t / 0.6);
			else tmp.copy(p.b).lerp(p.c, (t - 0.6) / 0.4);
			col[i * 3] = tmp.r;
			col[i * 3 + 1] = tmp.g;
			col[i * 3 + 2] = tmp.b;
		}
		geo.attributes.color.needsUpdate = true;
		mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
		mat.needsUpdate = true;
		uniforms.uLight.value = dark ? 0 : 1;
		linkMat.color.copy(p.link);
		edgeMat.color.copy(dark ? p.a : p.a);
		edgeMat.opacity = dark ? 0.2 : 0.18;
		edgeMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
		linkMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
		qMat.color.copy(p.query);
		haloMat.color.copy(dark ? p.b : p.a);
	}
	applyTheme(opts.dark);

	// ------------------------------------------------------------ retrieval
	const from = new THREE.Vector3();
	const to = new THREE.Vector3();
	let target = new THREE.Vector3();
	let hits: number[] = [];
	let phaseT = 0; // seconds since the current query landed
	let cluster = 0;
	const hiTarget = new Float32Array(N);

	function nextQuery() {
		cluster = (cluster + 3) % CLUSTERS;
		const c = centers[cluster];
		from.copy(query.position);
		to.set(c.x + gauss(rand) * 0.3, c.y + gauss(rand) * 0.3, c.z + gauss(rand) * 0.3);
		target = to.clone();
		// brute-force top-k: 1.4k points, once every few seconds; trivial
		const best: [number, number][] = [];
		for (let i = 0; i < N; i++) {
			const dx = pos[i * 3] - target.x;
			const dy = pos[i * 3 + 1] - target.y;
			const dz = pos[i * 3 + 2] - target.z;
			const d = dx * dx + dy * dy + dz * dz;
			if (best.length < K || d < best[best.length - 1][0]) {
				best.push([d, i]);
				best.sort((a, b) => a[0] - b[0]);
				if (best.length > K) best.pop();
			}
		}
		hiTarget.fill(0);
		hits = best.map((b) => b[1]);
		phaseT = 0;
	}
	query.position.copy(centers[0]);
	nextQuery();

	// ------------------------------------------------------------ interaction
	const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
	const onMove = (e: PointerEvent) => {
		pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
		pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
	};
	window.addEventListener('pointermove', onMove, { passive: true });

	function resize() {
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (!w || !h) return;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.position.z = w / h < 0.9 ? 11 : 9.5;
		camera.updateProjectionMatrix();
	}
	const ro = new ResizeObserver(resize);
	ro.observe(canvas);
	resize();

	let visible = true;
	const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
	io.observe(canvas);

	const CYCLE = 3.4; // s per query: 0.9 travel, links fire, hold, fade
	const clock = new THREE.Clock();
	let acc = 0;
	let raf = 0;
	const STEP = 1 / 50;
	function frame() {
		raf = requestAnimationFrame(frame);
		const dt = Math.min(clock.getDelta(), 0.1);
		if (!visible || document.hidden) return;
		acc += dt;
		if (acc < STEP) return;
		const d = acc;
		acc = 0;

		uniforms.uTime.value += d;
		phaseT += d;
		pointer.x += (pointer.tx - pointer.x) * 0.04;
		pointer.y += (pointer.ty - pointer.y) * 0.04;
		world.rotation.y += d * 0.06;
		world.rotation.x = 0.35 + pointer.y * 0.12;
		scene.rotation.y = pointer.x * 0.18;

		// query travel (ease in-out), then links grow out to the top-k
		const travel = Math.min(phaseT / 0.9, 1);
		const e = travel < 0.5 ? 2 * travel * travel : 1 - Math.pow(-2 * travel + 2, 2) / 2;
		query.position.lerpVectors(from, target, e);
		const grow = Math.max(0, Math.min((phaseT - 0.9) / 0.5, 1));
		const fade = phaseT > CYCLE - 0.5 ? Math.max(0, (CYCLE - phaseT) / 0.5) : 1;
		for (let k = 0; k < K; k++) {
			const i = hits[k];
			const stagger = Math.max(0, Math.min(grow * 1.6 - k * 0.12, 1));
			linkPos[k * 6] = query.position.x;
			linkPos[k * 6 + 1] = query.position.y;
			linkPos[k * 6 + 2] = query.position.z;
			linkPos[k * 6 + 3] = query.position.x + (pos[i * 3] - query.position.x) * stagger;
			linkPos[k * 6 + 4] = query.position.y + (pos[i * 3 + 1] - query.position.y) * stagger;
			linkPos[k * 6 + 5] = query.position.z + (pos[i * 3 + 2] - query.position.z) * stagger;
			hiTarget[i] = stagger >= 1 ? fade : 0;
		}
		linkPosAttr.needsUpdate = true;
		linkMat.opacity = 0.95 * fade * Math.min(grow * 2, 1);
		let dirty = false;
		for (const i of hits) {
			const v = hi[i] + (hiTarget[i] - hi[i]) * 0.18;
			if (Math.abs(v - hi[i]) > 1e-3) {
				hi[i] = v;
				dirty = true;
			}
		}
		if (phaseT >= CYCLE) {
			for (const i of hits) hi[i] = 0;
			dirty = true;
			nextQuery();
		}
		if (dirty) hiAttr.needsUpdate = true;
		const s = 1 + 0.25 * Math.sin(uniforms.uTime.value * 3);
		halo.scale.setScalar(s);

		renderer.render(scene, camera);
	}
	frame();

	return {
		setTheme: applyTheme,
		dispose() {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
			window.removeEventListener('pointermove', onMove);
			geo.dispose();
			mat.dispose();
			linkGeo.dispose();
			edgeGeo.dispose();
			edgeMat.dispose();
			linkMat.dispose();
			qGeo.dispose();
			qMat.dispose();
			haloMat.dispose();
			renderer.dispose();
		}
	};
}
