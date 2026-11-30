/** Fade/slide elements in as they enter the viewport. Content is visible without JS. */
export function reveal(node: HTMLElement) {
	const items = node.querySelectorAll<HTMLElement>('[data-reveal]');
	if (!('IntersectionObserver' in window)) return {};
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					e.target.classList.add('in');
					io.unobserve(e.target);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
	);
	items.forEach((el) => io.observe(el));
	return { destroy: () => io.disconnect() };
}
