import type { Lang } from './i18n';

export interface Tier {
	label: string;
	price: string;
	featured?: boolean;
}

export interface Service {
	id: string;
	title: string;
	kicker: string;
	description: string;
	duration: string;
	price: string;
	for: string;
	deliverables: string[];
	process: string[];
	faq: [string, string][];
	tiers?: Tier[];
	nextStep?: { serviceId: string; label: string };
}

export const site = {
	name: 'Arsenal Guard',
	url: 'https://qa.johnyftr.com',
	domain: 'qa.johnyftr.com',
	email: 'johny@johnyftr.com',
	founder: 'Johny Fetramalala',
	location: 'Antananarivo, Madagascar',
	linkedin: 'https://linkedin.com/in/johny-qa',
	whatsapp: '+261 34 61 430 66',
	whatsappUrl: 'https://wa.me/261346143066',
};

export const clientRefs = ['Chanel', 'Sodexo', 'Hexaglobe', 'Ecomundo', 'Les Aligneurs Français'];

const servicesFr: Service[] = [
	{
		id: 'test-manuel-ponctuel',
		title: 'Recette express',
		kicker: 'Test manuel',
		description:
			'Nous parcourons votre site ou votre application comme vos utilisateurs, nous notons chaque anomalie et vous livrons un rapport priorisé sous 72 heures.',
		duration: '1 à 5 jours',
		price: 'Dès 190 €',
		for: "Une release approche, un nouveau parcours part en production, ou vous voulez simplement un regard extérieur sur un produit en ligne. Aucun outil à installer, aucun engagement : un accès à votre environnement de test suffit.",
		deliverables: [
			'Rapport PDF : chaque bug classé Critique, Majeur, Mineur ou Cosmétique',
			'Étapes de reproduction et capture annotée pour chaque bug critique et majeur',
			'Matrice de couverture : pages × appareils × navigateurs testés',
			'Recommandations UX rapides à mettre en œuvre',
			'Synthèse pour la direction et ordre de correction conseillé (formule Complète)',
		],
		process: [
			'Jour 0 — échange de 15 minutes, accès à l’environnement, périmètre validé',
			'Jour 1 — checklist de couverture rédigée et partagée',
			'Jours 1 à n — tests exploratoires et scénarisés, notes au fil de l’eau',
			'Jour n — livraison du rapport',
			'Jour n+1 — débrief de 30 minutes pour prioriser, si vous le souhaitez',
		],
		faq: [
			[
				'Quelle différence avec l’audit QA ?',
				'L’audit regarde votre façon de tester : couverture, outils, risques, priorités d’automatisation. La recette express teste directement le produit et remonte les bugs réels. On commence souvent par l’un, puis l’autre.',
			],
			[
				'Faut-il nous donner accès au code ?',
				'Non. Un accès à un environnement de test, ou à la production avec un compte dédié, suffit.',
			],
			[
				'Et si le périmètre dépasse la formule choisie ?',
				'Nous vous prévenons avant et vous proposons un avenant chiffré. Rien n’est facturé sans votre accord écrit.',
			],
			[
				'Pouvez-vous créer les tickets dans Jira, Linear ou GitHub ?',
				'Oui. Le rapport est livré en PDF par défaut ; la création des tickets dans votre outil est incluse dans les formules Standard et Complète.',
			],
			[
				'Testez-vous les applications mobiles ?',
				'Oui : en responsive sur navigateur, ou sur appareil réel si vous nous fournissez une build de test.',
			],
		],
		tiers: [
			{ label: '3 à 4 pages · environ 1,5 jour', price: '190 €' },
			{ label: '5 à 7 pages · environ 2,5 jours', price: '300 €', featured: true },
			{ label: 'Jusqu’à 20 pages · environ 5 jours', price: '590 €' },
		],
		nextStep: {
			serviceId: 'tests-automatises',
			label: 'Automatiser les parcours critiques repérés pendant la recette.',
		},
	},
	{
		id: 'audit-qa',
		title: 'Audit QA',
		kicker: 'Diagnostic',
		description:
			'Trois jours pour faire le point : parcours critiques, tests existants, risques avant release. Vous repartez avec une liste d’actions classées par priorité.',
		duration: '3 jours',
		price: '360 €',
		for: 'CTO ou lead dev qui veut une photographie honnête du risque produit avant de décider où investir en tests.',
		deliverables: [
			'Cartographie des parcours critiques',
			'Revue des tests existants et de leur fiabilité',
			'Backlog d’actions priorisé, avec effort estimé',
			'Restitution d’une heure avec les gains rapides',
		],
		process: [
			'Lancement technique de 45 minutes',
			'Exploration du produit et du code',
			'Analyse de la couverture et des risques',
			'Rapport et restitution',
		],
		faq: [
			[
				'Faut-il donner accès au code ?',
				'C’est préférable pour juger la maintenabilité des tests, mais l’audit peut démarrer avec un simple accès à l’environnement de test.',
			],
			[
				'Le rapport est-il actionnable ?',
				'Chaque recommandation est reliée à un risque, à un effort estimé et à une priorité. Votre équipe peut s’en servir comme backlog.',
			],
		],
	},
	{
		id: 'tests-automatises',
		title: 'Mise en place des tests E2E',
		kicker: 'Automatisation',
		description:
			'Playwright ou Cypress installé, branché à votre CI, documenté, avec trois premiers tests sur vos parcours critiques. En sept jours.',
		duration: '7 jours',
		price: '850 €',
		for: 'Une équipe qui veut démarrer l’automatisation proprement, sans construire une suite fragile qu’elle finira par désactiver.',
		deliverables: [
			'Projet Playwright ou Cypress structuré',
			'Trois tests E2E sur vos parcours critiques',
			'Exécution dans votre CI (GitHub Actions, GitLab CI…)',
			'Documentation pour que votre équipe écrive les suivants',
		],
		process: [
			'Choix de l’outil selon votre contexte',
			'Installation et conventions',
			'Écriture des trois scénarios',
			'Passation à l’équipe',
		],
		faq: [
			[
				'Cypress ou Playwright ?',
				'Ça dépend de vos navigateurs cibles, de votre CI et des habitudes de l’équipe. Nous vous recommandons l’un des deux après le premier échange, en expliquant pourquoi.',
			],
			[
				'Notre équipe pourra-t-elle reprendre les tests ?',
				'C’est l’objectif. Conventions, sélecteurs et documentation sont pensés pour que vos développeurs écrivent la suite sans nous.',
			],
		],
	},
	{
		id: 'forfait-mensuel',
		title: 'Forfait mensuel',
		kicker: 'Suivi continu',
		description:
			'Des jours de QA réservés chaque mois : nouveaux tests, maintenance de la suite, suivi de la CI et point qualité. Résiliable chaque mois.',
		duration: '5 à 15 jours par mois',
		price: 'Dès 590 € / mois',
		for: 'Une startup ou un SaaS qui livre souvent et veut un QA senior régulier sans recruter.',
		deliverables: [
			'3 à 5 nouveaux tests E2E par mois',
			'Maintenance des tests existants',
			'Suivi et réparation des pipelines CI',
			'Point qualité mensuel',
		],
		process: ['Plan du mois', 'Réalisation au fil des sprints', 'Stabilisation de la suite', 'Bilan et priorités du mois suivant'],
		faq: [
			['Peut-on arrêter quand on veut ?', 'Oui, le forfait est sans engagement et se résilie d’un mois sur l’autre.'],
			[
				'Starter, Growth ou Pro ?',
				'Le bon volume dépend de votre rythme de release, de la dette de tests et du nombre de parcours critiques. On le fixe ensemble au premier échange.',
			],
		],
	},
	{
		id: 'qa-dedie',
		title: 'QA dédié',
		kicker: 'Temps plein',
		description:
			'Un QA Arsenal Guard rejoint votre équipe à temps plein : rituels, stratégie de test, automatisation et recette. Engagement de trois mois minimum.',
		duration: '20 jours par mois',
		price: '2 200 € / mois',
		for: 'Une scale-up qui a besoin d’un vrai responsable qualité sur plusieurs sprints, sans passer par un recrutement.',
		deliverables: [
			'Participation à vos rituels (daily, planning, rétro)',
			'Stratégie de test sur la durée',
			'Automatisation et tests manuels ciblés',
			'Point risque avant chaque release',
		],
		process: ['Prise en main du produit', 'Stratégie de test', 'Travail sprint par sprint', 'Amélioration continue'],
		faq: [
			[
				'Quel fuseau horaire ?',
				'Madagascar est à UTC+3 : une à deux heures d’avance sur Paris selon la saison. Vos horaires de bureau sont couverts.',
			],
			[
				'Y a-t-il une supervision ?',
				'Une option avec supervision par un QA lead est possible à 2 600 € / mois.',
			],
		],
	},
];

const servicesEn: Service[] = [
	{
		id: 'test-manuel-ponctuel',
		title: 'Express test pass',
		kicker: 'Manual testing',
		description:
			'We go through your site or app the way your users do, log every defect and hand you a prioritized report within 72 hours.',
		duration: '1 to 5 days',
		price: 'From €190',
		for: 'A release is coming, a new journey is about to go live, or you just want an outside look at a product in production. Nothing to install, no commitment: access to a test environment is enough.',
		deliverables: [
			'PDF report: every bug rated Critical, Major, Minor or Cosmetic',
			'Reproduction steps and an annotated screenshot for every critical and major bug',
			'Coverage matrix: pages × devices × browsers tested',
			'Quick UX recommendations',
			'Management summary and suggested fix order (Complete plan)',
		],
		process: [
			'Day 0 — 15-minute call, environment access, scope agreed',
			'Day 1 — coverage checklist written and shared',
			'Days 1 to n — exploratory and scripted testing, notes along the way',
			'Day n — report delivered',
			'Day n+1 — optional 30-minute debrief to prioritize fixes',
		],
		faq: [
			[
				'How is this different from the QA audit?',
				'The audit looks at how you test: coverage, tools, risks, what to automate. The express test pass tests the product itself and reports real bugs. Teams often do one, then the other.',
			],
			['Do you need access to the code?', 'No. Access to a test environment, or production with a dedicated account, is enough.'],
			[
				'What if the scope grows beyond the plan?',
				'We tell you first and send a priced amendment. Nothing is billed without your written approval.',
			],
			[
				'Can you file the bugs in Jira, Linear or GitHub?',
				'Yes. The report is a PDF by default; filing tickets in your tool is included in the Standard and Complete plans.',
			],
			['Do you test mobile apps?', 'Yes: responsive in the browser, or on a real device if you give us a test build.'],
		],
		tiers: [
			{ label: '3 to 4 pages · about 1.5 days', price: '€190' },
			{ label: '5 to 7 pages · about 2.5 days', price: '€300', featured: true },
			{ label: 'Up to 20 pages · about 5 days', price: '€590' },
		],
		nextStep: {
			serviceId: 'tests-automatises',
			label: 'Automate the critical journeys found during the test pass.',
		},
	},
	{
		id: 'audit-qa',
		title: 'QA audit',
		kicker: 'Assessment',
		description:
			'Three days to take stock: critical journeys, existing tests, pre-release risks. You leave with a prioritized list of actions.',
		duration: '3 days',
		price: '€360',
		for: 'A CTO or lead developer who wants an honest picture of product risk before deciding where to invest in testing.',
		deliverables: [
			'Map of critical user journeys',
			'Review of existing tests and how reliable they are',
			'Prioritized action backlog with effort estimates',
			'One-hour walkthrough with the quick wins',
		],
		process: ['45-minute technical kickoff', 'Product and code exploration', 'Coverage and risk analysis', 'Report and walkthrough'],
		faq: [
			[
				'Do you need access to the code?',
				'It helps to judge test maintainability, but the audit can start with access to a test environment only.',
			],
			[
				'Is the report actionable?',
				'Every recommendation is tied to a risk, an effort estimate and a priority. Your team can use it as a backlog.',
			],
		],
	},
	{
		id: 'tests-automatises',
		title: 'E2E test setup',
		kicker: 'Automation',
		description:
			'Playwright or Cypress installed, wired into your CI, documented, with three first tests on your critical journeys. In seven days.',
		duration: '7 days',
		price: '€850',
		for: 'A team that wants to start automating properly, without building a brittle suite it will end up switching off.',
		deliverables: [
			'Structured Playwright or Cypress project',
			'Three E2E tests on your critical journeys',
			'Running in your CI (GitHub Actions, GitLab CI…)',
			'Documentation so your team can write the next ones',
		],
		process: ['Tool choice for your context', 'Setup and conventions', 'Writing the three scenarios', 'Handover to the team'],
		faq: [
			[
				'Cypress or Playwright?',
				'It depends on your target browsers, your CI and your team’s habits. We recommend one after our first call, and explain why.',
			],
			[
				'Can our team take the tests over?',
				'That is the point. Conventions, selectors and docs are designed so your developers carry on without us.',
			],
		],
	},
	{
		id: 'forfait-mensuel',
		title: 'Monthly plan',
		kicker: 'Ongoing',
		description:
			'QA days booked every month: new tests, suite maintenance, CI care and a quality check-in. Cancel any month.',
		duration: '5 to 15 days a month',
		price: 'From €590 / month',
		for: 'A startup or SaaS that ships often and wants a regular senior QA without hiring.',
		deliverables: ['3 to 5 new E2E tests a month', 'Maintenance of existing tests', 'CI pipeline care and fixes', 'Monthly quality check-in'],
		process: ['Monthly plan', 'Work across your sprints', 'Suite stabilization', 'Review and next month’s priorities'],
		faq: [
			['Can we stop anytime?', 'Yes. There is no commitment; you can cancel from one month to the next.'],
			[
				'Starter, Growth or Pro?',
				'The right volume depends on your release pace, test debt and number of critical journeys. We set it together on the first call.',
			],
		],
	},
	{
		id: 'qa-dedie',
		title: 'Dedicated QA',
		kicker: 'Full time',
		description:
			'An Arsenal Guard QA joins your team full time: rituals, test strategy, automation and manual testing. Three-month minimum.',
		duration: '20 days a month',
		price: '€2,200 / month',
		for: 'A scale-up that needs someone to own quality over several sprints, without going through a hire.',
		deliverables: [
			'Part of your rituals (daily, planning, retro)',
			'Long-term test strategy',
			'Automation and targeted manual testing',
			'Risk check before every release',
		],
		process: ['Product onboarding', 'Test strategy', 'Sprint-by-sprint work', 'Continuous improvement'],
		faq: [
			[
				'Which time zone?',
				'Madagascar is UTC+3: one to two hours ahead of Paris depending on the season, so European office hours are covered.',
			],
			['Is there supervision?', 'An option with QA lead supervision is available at €2,600 / month.'],
		],
	},
];

export const servicesByLang: Record<Lang, Service[]> = { fr: servicesFr, en: servicesEn };
export const services = servicesFr;

export interface PriceRow {
	name: string;
	detail: string;
	price: string;
}

export const priceGrid: Record<Lang, { group: string; rows: PriceRow[] }[]> = {
	fr: [
		{
			group: 'Missions ponctuelles',
			rows: [
				{ name: 'Recette express', detail: '1 à 5 jours', price: 'Dès 190 €' },
				{ name: 'Audit QA', detail: '3 jours', price: '360 €' },
				{ name: 'Stabilisation de tests instables', detail: '5 à 6 jours', price: '690 €' },
				{ name: 'Mise en place E2E + 3 tests', detail: '7 jours', price: '850 €' },
				{ name: 'CI/CD + tests bloquants', detail: '8 jours', price: '950 €' },
			],
		},
		{
			group: 'Forfaits mensuels',
			rows: [
				{ name: 'Starter', detail: '5 jours / mois', price: '590 €' },
				{ name: 'Growth', detail: '10 jours / mois', price: '1 150 €' },
				{ name: 'Pro', detail: '15 jours / mois', price: '1 650 €' },
			],
		},
		{
			group: 'QA dédié',
			rows: [
				{ name: 'QA senior dédié', detail: '20 jours / mois', price: '2 200 €' },
				{ name: 'QA senior + supervision lead', detail: '20 jours / mois', price: '2 600 €' },
			],
		},
	],
	en: [
		{
			group: 'One-off missions',
			rows: [
				{ name: 'Express test pass', detail: '1 to 5 days', price: 'From €190' },
				{ name: 'QA audit', detail: '3 days', price: '€360' },
				{ name: 'Flaky test stabilization', detail: '5 to 6 days', price: '€690' },
				{ name: 'E2E setup + 3 tests', detail: '7 days', price: '€850' },
				{ name: 'CI/CD + blocking tests', detail: '8 days', price: '€950' },
			],
		},
		{
			group: 'Monthly plans',
			rows: [
				{ name: 'Starter', detail: '5 days / month', price: '€590' },
				{ name: 'Growth', detail: '10 days / month', price: '€1,150' },
				{ name: 'Pro', detail: '15 days / month', price: '€1,650' },
			],
		},
		{
			group: 'Dedicated QA',
			rows: [
				{ name: 'Dedicated senior QA', detail: '20 days / month', price: '€2,200' },
				{ name: 'Senior QA + lead supervision', detail: '20 days / month', price: '€2,600' },
			],
		},
	],
};
