import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Motion layer. Content is visible by default; the head script adds .js-motion
// (hiding [data-reveal]) only when motion is allowed, and this file reveals it.
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'expo.out', duration: 1 });

const root = document.documentElement;
const motion = root.classList.contains('js-motion');
(window as Window & { __agMotion?: boolean }).__agMotion = true;

if (motion) {
	// Scroll reveals, batched so a row of cards staggers together.
	ScrollTrigger.batch('[data-reveal]', {
		start: 'top 88%',
		once: true,
		onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.08, overwrite: true }),
	});

	// Counters: <span data-count="72">72</span> counts up once on enter.
	gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
		const end = Number(el.dataset.count);
		const obj = { v: 0 };
		ScrollTrigger.create({
			trigger: el,
			start: 'top 90%',
			once: true,
			onEnter: () =>
				gsap.to(obj, {
					v: end,
					duration: 1.8,
					onUpdate: () => {
						el.textContent = Math.round(obj.v).toLocaleString(root.lang);
					},
				}),
		});
	});

	// Process rail fills as the section scrolls through the viewport.
	gsap.utils.toArray<HTMLElement>('[data-rail]').forEach((rail) => {
		gsap.fromTo(rail, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: rail.closest('section'), start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } });
	});

	gsap.utils.toArray<HTMLElement>('[data-rail-y]').forEach((rail) => {
		gsap.fromTo(rail, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: rail.closest('section'), start: 'top 60%', end: 'bottom 60%', scrub: 0.6 } });
	});

	// Report bars grow from zero when the card enters.
	gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((bar, i) => {
		gsap.from(bar, { scaleX: 0, duration: 1.4, delay: i * 0.12, scrollTrigger: { trigger: bar, start: 'top 90%', once: true } });
	});

	// Floating badges bob gently.
	gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
		gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
	});

	// Hand-drawn highlight under a headline word.
	gsap.utils.toArray<SVGPathElement>('.hl-ink path').forEach((path) => {
		gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, delay: 0.8, ease: 'power3.inOut' });
	});

	// Light parallax: data-speed="0.1" moves the element against the scroll.
	gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
		gsap.to(el, { yPercent: -Number(el.dataset.speed) * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
	});
}
