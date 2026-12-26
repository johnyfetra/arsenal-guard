/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: ['class', '[data-theme="dark"]'],
	theme: {
		extend: {
			colors: {
				paper: 'rgb(var(--paper) / <alpha-value>)',
				sheet: 'rgb(var(--sheet) / <alpha-value>)',
				ink: 'rgb(var(--ink) / <alpha-value>)',
				muted: 'rgb(var(--muted) / <alpha-value>)',
				rule: 'rgb(var(--ink) / 0.14)',
				deep: 'rgb(var(--deep) / <alpha-value>)',
				accent: 'rgb(var(--accent) / <alpha-value>)',
				critical: 'rgb(var(--critical) / <alpha-value>)',
				major: 'rgb(var(--major) / <alpha-value>)',
				pass: 'rgb(var(--pass) / <alpha-value>)',
			},
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				display: ['"Plus Jakarta Sans Variable"', 'Inter', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
			},
			maxWidth: {
				page: '76rem',
				prose: '40rem',
			},
		},
	},
};
