// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
	site: process.env.PUBLIC_SITE_URL ?? 'https://qa.johnyftr.com',
	integrations: [
		tailwind({ applyBaseStyles: false }),
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: 'fr',
				locales: {
					fr: 'fr-FR',
					en: 'en-GB',
				},
			},
		}),
	],
	experimental: {
		// Strict CSP: Astro hashes every inline script/style and emits a <meta> policy.
		// frame-ancestors and other header-only directives live in vercel.json.
		csp: {
			algorithm: 'SHA-256',
			directives: [
				"default-src 'self'",
				"img-src 'self' data:",
				"font-src 'self'",
				"connect-src 'self'",
				"form-action 'self'",
				"base-uri 'self'",
				"object-src 'none'",
				"manifest-src 'self'",
				'upgrade-insecure-requests',
			],
		},
	},
	i18n: {
		defaultLocale: 'fr',
		locales: ['fr', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
