export const languages = ['fr', 'en'] as const;
export type Lang = (typeof languages)[number];

export const languageLabels: Record<Lang, string> = {
	fr: 'Français',
	en: 'English',
};

export const defaultLang: Lang = 'fr';

export function langPrefix(lang: Lang) {
	return lang === defaultLang ? '' : `/${lang}`;
}

export function localizedPath(lang: Lang, path = '/') {
	const normalized = path === '/' ? '' : `/${path.replace(/^\/|\/$/g, '')}`;
	return `${langPrefix(lang)}${normalized || '/'}`.replace(/\/$/, '') || '/';
}

export function detectLangFromSlug(slug?: string): { lang: Lang; path: string } {
	const parts = (slug ?? '').split('/').filter(Boolean);
	const maybeLang = parts[0] as Lang | undefined;
	if (maybeLang && languages.includes(maybeLang)) {
		return { lang: maybeLang, path: parts.slice(1).join('/') };
	}
	return { lang: defaultLang, path: parts.join('/') };
}

type CopyShape = {
	nav: Record<string, string>;
	descriptions: Record<string, string>;
};

const pageTitles: Record<Lang, Record<string, string>> = {
	fr: {
		home: 'Arsenal Guard — Tests manuels et audit QA à la demande',
		services: 'Services et tarifs QA',
		about: 'À propos — Johny Fetramalala, QA engineer',
		cases: 'Réalisations',
		blog: 'Blog QA',
		quote: 'Demander un devis',
		contact: 'Contact',
		legal: 'Mentions légales',
		privacy: 'Politique de confidentialité',
	},
	en: {
		home: 'Arsenal Guard — Manual testing and QA audits on demand',
		services: 'QA services and pricing',
		about: 'About — Johny Fetramalala, QA engineer',
		cases: 'Work',
		blog: 'QA blog',
		quote: 'Request a quote',
		contact: 'Contact',
		legal: 'Legal notice',
		privacy: 'Privacy policy',
	},
};

export const copy = {
	fr: {
		nav: {
			services: 'Services',
			about: 'À propos',
			cases: 'Réalisations',
			blog: 'Blog',
			contact: 'Contact',
			quote: 'Demander un devis',
		},
		descriptions: {
			home: 'Tests manuels, audit QA et automatisation E2E à la demande, par un QA engineer senior. Rapport priorisé sous 72 h, dès 350 €, sans engagement.',
			services:
				'Recette express, audit QA, mise en place Playwright ou Cypress, forfait mensuel ou QA dédié. Tarifs publics, sans engagement.',
			about:
				'Johny Fetramalala, QA engineer senior basé à Antananarivo. Plus de cinq ans de tests sur des produits web pour Chanel, Sodexo et des SaaS européens.',
			cases: 'Les études de cas sont publiées après accord des clients.',
			blog: 'Articles pratiques sur les tests E2E, les tests instables, la CI et la qualité logicielle.',
			quote: 'Décrivez votre besoin QA en quatre étapes. Réponse avec un périmètre et un prix sous 24 h ouvrées.',
			contact: 'Une question sur un test, un audit ou une mission QA ? Écrivez-moi, je réponds sous 24 h ouvrées.',
			legal: 'Mentions légales du site qa.johnyftr.com : éditeur, hébergeur, propriété intellectuelle.',
			privacy: 'Comment les données envoyées via les formulaires de qa.johnyftr.com sont traitées et conservées.',
		},
	},
	en: {
		nav: {
			services: 'Services',
			about: 'About',
			cases: 'Work',
			blog: 'Blog',
			contact: 'Contact',
			quote: 'Request a quote',
		},
		descriptions: {
			home: 'Manual testing, QA audits and E2E automation on demand, by a senior QA engineer. Prioritized report within 72h, from €350, no commitment.',
			services:
				'Express test pass, QA audit, Playwright or Cypress setup, monthly plan or dedicated QA. Public pricing, no commitment.',
			about:
				'Johny Fetramalala, senior QA engineer based in Antananarivo. Five-plus years testing web products for Chanel, Sodexo and European SaaS companies.',
			cases: 'Case studies are published once clients approve them.',
			blog: 'Practical articles on E2E testing, flaky tests, CI and software quality.',
			quote: 'Describe your QA need in four steps. You get a scope and a price within one business day.',
			contact: 'A question about testing, an audit or a QA engagement? Write to me, I reply within one business day.',
			legal: 'Legal notice for qa.johnyftr.com: publisher, host, intellectual property.',
			privacy: 'How data sent through the forms on qa.johnyftr.com is processed and stored.',
		},
	},
} satisfies Record<Lang, CopyShape>;

export function getPageTitle(lang: Lang, key: keyof (typeof pageTitles)['fr']) {
	return pageTitles[lang][key];
}

export const routeMap = {
	home: '',
	services: 'services',
	snapshot: 'services/test-manuel-ponctuel',
	audit: 'services/audit-qa',
	automation: 'services/tests-automatises',
	retainer: 'services/forfait-mensuel',
	dedicated: 'services/qa-dedie',
	about: 'a-propos',
	cases: 'realisations',
	blog: 'blog',
	quote: 'demander-un-devis',
	contact: 'contact',
	legal: 'mentions-legales',
	privacy: 'politique-confidentialite',
} as const;
