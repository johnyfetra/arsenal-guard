// Small toast notifications for form feedback. One live region, created on demand.
type Kind = 'success' | 'error';

function region(): HTMLElement {
	let el = document.querySelector<HTMLElement>('[data-toast-region]');
	if (!el) {
		el = document.createElement('div');
		el.className = 'toast-region';
		el.dataset.toastRegion = '';
		el.setAttribute('role', 'status');
		el.setAttribute('aria-live', 'polite');
		document.body.append(el);
	}
	return el;
}

export function toast(title: string, text: string, kind: Kind = 'success', closeLabel = 'Close') {
	const item = document.createElement('div');
	item.className = `toast toast--${kind}`;

	const icon = document.createElement('span');
	icon.className = 'toast-icon';
	icon.setAttribute('aria-hidden', 'true');
	icon.textContent = kind === 'success' ? '✓' : '!';

	const body = document.createElement('div');
	const t = document.createElement('p');
	t.className = 'toast-title';
	t.textContent = title;
	const p = document.createElement('p');
	p.className = 'toast-text';
	p.textContent = text;
	body.append(t, p);

	const close = document.createElement('button');
	close.type = 'button';
	close.className = 'toast-close';
	close.setAttribute('aria-label', closeLabel);
	close.textContent = '×';

	item.append(icon, body, close);
	region().append(item);

	const dismiss = () => {
		item.classList.add('is-leaving');
		item.addEventListener('animationend', () => item.remove(), { once: true });
	};
	close.addEventListener('click', dismiss);
	setTimeout(dismiss, kind === 'success' ? 6000 : 9000);
}
