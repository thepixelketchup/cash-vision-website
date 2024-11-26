import blog1 from '@/assets/blog1.png'
import blog2 from '@/assets/blog2.png'
import blog3 from '@/assets/blog3.png'
import pankaj from '@/assets/pankaj.jpg'
import radhika from '@/assets/radhika.jpg'
import services1 from '@/assets/services1.png'
import services2 from '@/assets/services2.png'
import user from '@/assets/user.png'
import { AiOutlineLock } from 'react-icons/ai'
import { FaBriefcase, FaLinkedin, FaSquareInstagram } from 'react-icons/fa6'
import { IoLogoFacebook } from 'react-icons/io'
import { IoCallOutline, IoShieldCheckmark } from 'react-icons/io5'
import { LuMessageSquare } from 'react-icons/lu'
import { MdOutlineEmail } from 'react-icons/md'
import { SlLocationPin } from 'react-icons/sl'
import { TfiTarget } from 'react-icons/tfi'

const nl = {
	headerMenu: [
		{
			text: 'Belasting',
			href: '/tax',
		},
		{
			text: 'Hypotheek',
			href: '/mortgage',
		},
		{
			text: 'Over Ons',
			href: '/about-us',
		},
		{
			text: 'Kenniscentrum',
			href: '/knowledge-hub',
		},
		{
			text: 'Nieuws',
			href: '/news',
		},
	],
	headerCTA: 'Maak Een Afspraak',
	bottomBanner: {
		title: 'Wilt u persoonlijk advies krijgen?',
		description: `Er zijn geen kosten verbonden aan dit gesprek. U kunt <br class="hidden sm:block" /> gerust een afspraak inplannen op een moment dat u uitkomt.`,
		cta: 'Maak een afspraak',
	},
	home: {
		hero: {
			title: `Navigeren door Nederlandse <span class="text-brown500">Belastingen en <br class="lg:block hidden" />Hypotheken?</span>`,
			subtitle: '"Wij zijn uw Indiase adviseurs"',
			description: `Naadloze belastingaangifte en hypotheekoplossingen <br class="lg:block hidden" />door Indiase experts`,
			cta: 'Begin nu!',
			features: ['Betrouwbaar', 'Persoonlijk', 'Vriendelijk'],
		},
		stats: {
			numbers: {
				'Totaal aantal klanten': '150',
				Hypotheekaanvragen: '100+',
				Beoordeling: '5.0',
			},
			title: `Uw financiële reis, <br class="md:block hidden" /><span class="text-brown500">Onze expertise</span>`,
			description: `<strong>U staat er niet alleen voor.</strong> Bij <strong>CashVision</strong> begrijpen we uw unieke uitdagingen. Als mede-Indiërs spreken we uw taal, zowel letterlijk als cultureel. Onze diepgaande kennis van Indiase financiële praktijken, gecombineerd met onze expertise in het Nederlandse systeem, zorgt ervoor dat u het best mogelijke advies krijgt.`,
			buttons: [
				{ text: 'Hypotheekadvies', link: '/mortgage' },
				{ text: 'Belastingadvies', link: '/tax' },
			],
		},
		services: {
			title: `Hoe kunnen wij <span class="text-brown500">Helpen?</span>`,
			cardData: {
				one: {
					cardTitle: 'Zorgeloze Hypotheken',
					cardDesc:
						'Wij begeleiden u door het hele hypotheekproces, van het vinden van de beste tarieven tot het afsluiten van de juiste lening voor uw behoeften.',
					image: services1,
					buttons: [
						{
							text: 'Koop uw eerste huis',
							href: '/blog/buying-a-house-in-the-netherlands',
						},
						{
							text: 'Huidige rente vastzetten',
							href: '/blog/new-house-mortgage',
						},
						{
							text: 'Waardestijging van uw woning',
							href: '/blog/home-value-appreciation-in-the-netherlands',
						},
					],
				},
				two: {
					cardTitle: 'Belastingaangifte en Optimalisatie',
					cardDesc:
						'Wij verzorgen alle aspecten van de belastingaangifte, zorgen ervoor dat u alle deadlines haalt en alle in aanmerking komende aftrekposten claimt.',
					image: services2,
					buttons: [
						{
							text: 'Informatie over belastingen',
							href: '/blog/tax-deductions-for-sole-proprietorships-in-the-netherlands',
						},
						{
							text: 'Belastingaangiften indienen',
							href: '/blog/filing-tax-returns-in-the-netherlands',
						},
					],
				},
			},
		},
		features: {
			desc1:
				'Vereenvoudig uw financiële leven in Nederland met onze deskundige belasting- en hypotheekdiensten. Ons team van Indiase professionals is goed op de hoogte van de Nederlandse regelgeving en zet zich in om de meest geschikte oplossingen voor u te vinden. Van belastingaangifte en optimalisatie tot het verkrijgen van de beste hypotheekdeal, wij staan voor u klaar.',
			desc2:
				'Neem vandaag nog contact met ons op voor een gratis consult en zet de eerste stap naar financiële vrijheid.',
			featureCards: [
				{
					title: 'Ervaren Indiase Professionals',
					description:
						'Wij begrijpen de unieke behoeften van Indiase expats in Nederland.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Diepgaande Kennis van Nederlandse Regelgeving',
					description:
						'Wij blijven op de hoogte van de nieuwste Nederlandse belasting- en hypotheekwetten, zodat u altijd het meest accurate advies ontvangt.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus op wat belangrijk is',
					description:
						'Laat ons uw financiën regelen, zodat u zich kunt concentreren op het opbouwen van uw leven in Nederland.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparante Communicatie',
					description:
						'Wij houden u op de hoogte en bespreken de details in elke stap. Ons team spreekt vloeiend zowel Hindi als Nederlands.',
					Icon: LuMessageSquare,
				},
			],
			cta: 'Praat met ons!',
		},
		testimonials: {
			title: 'Wat onze klanten van ons vinden',
			description:
				'Cash Vision levert deskundig financieel advies en biedt gepersonaliseerde oplossingen om klanten te helpen hun doelen te bereiken. Vertrouw op hun ervaring om u te begeleiden bij elke stap van uw financiële reis.',
			testimonialsData: [
				{
					id: 1,
					text: 'Radhika en het team van Cash Vision waren enorm behulpzaam bij onze pogingen om een huis te kopen en gaven uitstekend en tijdig hypotheekadvies. Ik zou hen zeker aanraden als je op zoek bent naar een eigen woning. Van rentetarieven tot soepele communicatie met de bank en notaris, je kunt op hen rekenen.',
					name: 'Proma Nautiyal',
					image: user,
				},
				{
					id: 2,
					text: 'Ik heb mijn aangifte inkomstenbelasting gedaan met de hulp van Cash Vision en ik zal hun service zeker aanbevelen. Ze waren geduldig genoeg om al mijn vragen te beantwoorden en gaven ook suggesties om mij te helpen belasting te besparen.',
					name: 'Laxmikanth',
					image: user,
				},
				{
					id: 3,
					text: 'Ik had de beste ervaring met Cash Vision voor hypotheekadvies. Cash Vision was een grote hulp bij het beantwoorden van zelfs de kleinste vragen en was altijd bereikbaar. Mijn leenproces verliep zeer soepel dankzij Cash Vision. Ik zou Cash Vision zeker aanbevelen voor hypotheekdiensten.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 4,
					text: 'Pankaj, Cash Vision is de beste belastingadviseur die je in Nederland zult tegenkomen. Hij is enorm deskundig en biedt diepgaande inzichten in hoe je complexe zaken kunt aanpakken. Zeer kalm en zal geduldig naar je luisteren en je vragen oplossen. Sterk aanbevolen. Het was geweldig om met hem samen te werken voor het indienen van mijn jaarlijkse aangifte voor mijn eenmanszaak.',
					name: 'Rahul Kandoi',
					image: user,
				},
				{
					id: 5,
					text: 'Het was een zeer goede ervaring om contact te leggen met de medewerkers van Cash Vision voor het indienen van belastingaangiften voor mezelf en mijn partner. Ze legden alle benodigde informatie in detail uit en beantwoordden alle vragen en twijfels. Bedankt, Cash Vision.',
					name: 'Praveen gk',
					image: user,
				},
			],
		},
	},
	tax: {
		banner: {
			title: 'Maximaliseer uw belastingteruggave, minimaliseer uw zorgen',
			description:
				'Laat uw Indiase belastingadviseurs de complexiteit afhandelen, terwijl u zich concentreert op uw leven in Nederland.',
			cta: 'Begin nu!',
		},
		features: {
			title: 'Navigeren door Nederlandse belastingen: Een complex landschap',
			featureCards: [
				{
					title: 'Ervaren Indiase Professionals',
					description:
						'Wij begrijpen de unieke behoeften van Indiase expats in Nederland.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Diepgaande Kennis van Nederlandse Regelgeving',
					description:
						'Wij blijven op de hoogte van de nieuwste Nederlandse belasting- en hypotheekwetten, zodat u altijd het meest accurate advies ontvangt.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus op wat belangrijk is',
					description:
						'Laat ons uw financiën regelen, zodat u zich kunt concentreren op het opbouwen van uw leven in Nederland.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparante Communicatie',
					description:
						'Wij houden u op de hoogte en bespreken de details in elke stap. Ons team spreekt vloeiend zowel Hindi als Nederlands.',
					Icon: LuMessageSquare,
				},
			],
		},
		services: {
			title: 'Hoe kunnen wij u helpen?',
			description:
				'Vertel ons gewoon wat uw situatie is en laat de rest over aan Cash Vision.',
			buttons: [
				{
					text: 'Wijziging in Wet DBA',
					href: '/blog/wet-dba-what-it-means-for-freelancers-and-clients-in-the-netherlands',
				},
				{
					text: 'DGA-salaris',
					href: '/blog/dga-salary-current-norm-and-changes-in-2025',
				},
				{
					text: 'Belastingaftrekbare kosten',
					href: '/blog/tax-deductible-costs-after-purchasing-a-home-in-the-netherlands',
				},
				{
					text: 'Belastingaangifte',
					href: '/blog/filing-tax-returns-in-the-netherlands',
				},
				{
					text: 'Overdrachtsbelasting bij het kopen van een huis',
					href: '/blog/transfer-tax-on-purchasing-your-own-home-in-the-netherlands',
				},
				{
					text: 'De btw-periode begrijpen',
					href: '/blog/understanding-the-vat-period-after-starting-a-business',
				},
			],
			cardData: {
				cardTitle: `Nog steeds verdwaald?<br/>Laat ons u helpen`,
				cardDesc: `Navigeren door het belastingproces kan overweldigend zijn, maar wij staan klaar om u bij elke stap te begeleiden.`,
				image: services1,
				buttons: [
					{
						text: 'Maak een afspraak',
						href: '/book-appointment',
					},
				],
			},
		},
		mortgageProviders: {
			title: 'Uitgebreide belastingoplossingen op maat voor u',
		},
		testimonials: {
			title: 'Wat onze klanten van ons vinden',
			description:
				'Bij Cash Vision bieden we deskundige belastingbegeleiding en helpen we klanten de complexiteit te vereenvoudigen en hun financiële resultaten te optimaliseren. Vertrouw op onze ervaring om uw belastingplanning naadloos en zonder stress te laten verlopen.',
			testimonialsData: [
				{
					id: 1,
					text: 'Pankaj, Cash Vision is de beste belastingadviseur die je in Nederland zult tegenkomen. Hij is enorm deskundig en biedt diepgaande inzichten in hoe je complexe zaken kunt aanpakken. Zeer kalm en zal geduldig naar je luisteren en je vragen oplossen. Sterk aanbevolen. Het was geweldig om met hem samen te werken voor het indienen van mijn jaarlijkse aangifte voor mijn eenmanszaak.',
					name: 'Rahul Kandoi',
					image: user,
				},
				{
					id: 2,
					text: 'Het was een zeer goede ervaring om contact te leggen met de medewerkers van Cash Vision voor het indienen van belastingaangiften voor mezelf en mijn partner. Ze legden alle benodigde informatie in detail uit en beantwoordden alle vragen en twijfels. Bedankt, Cash Vision.',
					name: 'Praveen gk',
					image: user,
				},
				{
					id: 3,
					text: 'Ik ben het team van Cash Vision dankbaar voor hun advies dat me heeft geholpen het meeste uit mijn belastingteruggave te halen. Ik heb de afgelopen 3 jaar mijn belastingen via hen ingediend. Dit is een ander soort bedrijf vergeleken met de gemiddelde Nederlandse belastingadviseurs. Ze gaan verder dan alleen de basis en bieden een gepersonaliseerde service om u de best mogelijke teruggaven te bezorgen. In één geval hebben ze me zelfs op een zondag geholpen toen ik dringend advies nodig had en te laat was met mijn aangifte. Dit is een familiebedrijf en ze bieden ook financieel advies voor hypotheken en bedrijven. Ik zou dit aanraden aan iedereen die op zoek is naar een goede en betrouwbare service die altijd uw belangen vooropstelt, wat zeldzaam is om te vinden in Amsterdam.',
					name: 'Swati Bahuguna',
					image: user,
				},
				{
					id: 4,
					text: 'Cash Vision heeft me geholpen bij het indienen van mijn aangifte inkomstenbelasting. Ze zijn zeer goed op de hoogte van het Nederlandse belastingsysteem en hun service was snel en efficiënt. Over het algemeen is mijn ervaring met Cash Vision goed.',
					name: 'Sujeev Kumar',
					image: user,
				},
				{
					id: 5,
					text: 'Ik heb mijn aangifte inkomstenbelasting gedaan met de hulp van Cash Vision en ik zal hun service zeker aanbevelen. Ze waren geduldig genoeg om al mijn vragen te beantwoorden en gaven ook suggesties om mij te helpen belasting te besparen.',
					name: 'Laxmikanth',
					image: user,
				},
			],
		},
		resources: {
			title: 'Bronnen',
			cta: 'Bekijk alles',
			blogs: [
				{
					image: blog1,
					text: 'Waardestijging van woningen in Nederland.',
					link: '/blog/home-value-appreciation-in-the-netherlands',
				},
				{
					image: blog2,
					text: 'DGA-salaris: Huidige norm en veranderingen in 2025.',
					link: '/blog/dga-salary-current-norm-and-changes-in-2025',
				},
				{
					image: blog3,
					text: 'De btw-periode begrijpen na het starten van een bedrijf.',
					link: '/blog/understanding-the-vat-period-after-starting-a-business',
				},
			],
		},
		faq: {
			title: `Uw vragen <br class="lg:block hidden"/><span class="text-brown500">beantwoord</span>`,
			faqData: [
				{
					heading: 'Hoe kan ik mijn belastingteruggave maximaliseren?',
					desc:
						'Het maximaliseren van uw teruggave houdt in dat u gebruik maakt van alle in aanmerking komende aftrekken en\n' +
						'kredieten, bijdraagt aan pensioenregelingen en effectief belastingplan. \n' +
						'Wij kunnen helpen kansen te identificeren die specifiek zijn voor uw situatie.',
				},
				{
					heading:
						'Wat zijn veelvoorkomende belastingaftrekken die ik moet kennen?',
					desc:
						'Veelvoorkomende aftrekken zijn hypotheekrente, liefdadigheidsbijdragen, \n' +
						'medische kosten en bedrijfskosten. Wij helpen u ervoor te zorgen dat \n' +
						'u geen enkele aftrekpost mist.',
				},
				{
					heading: 'Hoe kan ik belastingboetes voorkomen?',
					desc:
						'Blijf compliant door op tijd aangifte te doen, indien nodig geschatte belastingbetalingen te doen \n' +
						'en nauwkeurige administratie bij te houden. Onze diensten omvatten begeleiding bij het \n' +
						'voorkomen van boetes.',
				},
				{
					heading: 'Hoe profiteer ik van belastingplanning?',
					desc:
						'Belastingplanning helpt u om uw belastingverplichting te minimaliseren, financiële beslissingen te optimaliseren \n' +
						'en verrassingen te voorkomen. Het is een essentieel onderdeel van financieel beheer.',
				},
				{
					heading:
						'Wat moet ik doen als ik achterstallige belastingen verschuldigd ben?',
					desc:
						'Als u achterstallige belastingen verschuldigd bent, neem dan direct contact met ons op. Wij kunnen helpen bij \n' +
						'het onderhandelen over betalingsplannen of het oplossen van geschillen met belastingautoriteiten.',
				},
			],
		},
	},
	mortgage: {
		banner: {
			title:
				'Navigeren door de Nederlandse hypotheekmarkt? Wij staan voor u klaar',
			description:
				'Laat uw Indiase hypotheekadviseurs de complexiteit afhandelen, terwijl u zich concentreert op uw leven in Nederland.',
			cta: 'Maak een afspraak',
		},
		features: {
			featureCards: [
				{
					title: 'Ervaren Indiase Professionals',
					description:
						'Wij begrijpen de unieke behoeften van Indiase expats in Nederland.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Diepgaande Kennis van Nederlandse Regelgeving',
					description:
						'Wij blijven op de hoogte van de nieuwste Nederlandse belasting- en hypotheekwetten, zodat u altijd het meest accurate advies ontvangt.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus op wat belangrijk is',
					description:
						'Laat ons uw financiën regelen, zodat u zich kunt concentreren op het opbouwen van uw leven in Nederland.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparante Communicatie',
					description:
						'Wij houden u op de hoogte en bespreken de details in elke stap. Ons team spreekt vloeiend zowel Hindi als Nederlands.',
					Icon: LuMessageSquare,
				},
			],
		},
		services: {
			title: 'Hoe kunnen wij u helpen?',
			description:
				'Vertel ons gewoon wat uw situatie is en laat de rest over aan Cash Vision.',
			buttons: [
				{
					text: 'Bereken maximale hypotheek',
					href: '/mortgage/maximum-mortgage-calculator',
				},
				{ text: 'Huidige rente', href: '/mortgage/mortgage-interest-rates' },
				{
					text: 'Koop uw eerste huis',
					href: '/blog/buying-a-house-in-the-netherlands',
				},
				{
					text: 'Een realistisch bod uitbrengen',
					href: '/blog/realistic-offer-on-a-house',
				},
				{ text: 'Koop uw tweede huis', href: '/blog/new-house-mortgage' },
				{
					text: 'Waardestijging van uw woning',
					href: '/blog/home-value-appreciation-in-the-netherlands',
				},
				{
					text: 'Wijzigingen in NHG en hypotheeklimiet',
					href: '/blog/changes-to-nhg-and-the-mortgage-limit-for-2024-and-2025-what-homebuyers-need-to-know',
				},
				{
					text: 'Hypotheektypes',
					href: '/blog/mortgage-types-in-the-netherlands-a-guide-from-cash-vision',
				},
			],
			cardData: {
				cardTitle: `Nog steeds verdwaald?<br/>Laat ons u helpen`,
				cardDesc: `Navigeren door het hypotheekproces kan overweldigend zijn, maar wij staan klaar om u bij elke stap te begeleiden.`,
				image: services1,
				buttons: [
					{
						text: 'Maak een afspraak',
						href: '/book-appointment',
					},
				],
			},
		},
		mortgageProviders: {
			title: 'Uitgebreide belastingoplossingen op maat voor u',
			desc: 'We vergelijken meer dan 40 banken, waaronder uw eigen bank, en vinden de beste deal voor u. Zowel nu als in de toekomst.',
		},
		testimonials: {
			title: 'Wat onze klanten van ons vinden',
			description:
				'Cash Vision biedt deskundig hypotheekadvies en helpt klanten bij het vinden van op maat gemaakte oplossingen voor hun financieringsbehoeften. Vertrouw op onze expertise om u moeiteloos door elke stap van het hypotheekproces te begeleiden.',
			testimonialsData: [
				{
					id: 1,
					text: 'We hebben een geweldige ervaring gehad met Cash Vision. Ze waren vanaf het begin professioneel en ondersteunend. Ze begeleidden ons door elke stap van het hypotheekproces met duidelijke uitleg en snelle antwoorden op onze vragen. Hun deskundig advies en toewijding maakten het proces echt stressvrij. We bevelen Cash Vision ten zeerste aan aan iedereen die hypotheekdiensten nodig heeft.',
					name: 'Sarbani Burman',
					image: user,
				},
				{
					id: 2,
					text: 'Soepel en professioneel. Alles werd duidelijk vanaf het eerste telefoongesprek. Ik hoefde me nergens zorgen over te maken en ik kreeg het beste tarief dat op de markt beschikbaar was. Ik zou Cash Vision zeker aanbevelen aan iedereen die op zoek is naar een hypotheekadviseur.',
					name: 'Rahul Bhardwaj',
					image: user,
				},
				{
					id: 3,
					text: 'Ik had de beste ervaring met Cash Vision voor hypotheekadvies. Cash Vision was een grote hulp bij het beantwoorden van zelfs de kleinste vragen en was altijd bereikbaar. Mijn leenproces verliep zeer soepel dankzij Cash Vision. Ik zou Cash Vision zeker aanbevelen voor hypotheekdiensten.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 4,
					text: 'Radhika en het team van Cash Vision waren enorm behulpzaam bij onze inspanningen om een huis te kopen en gaven uitstekend en tijdig hypotheekadvies. Ik zou hen aanbevelen als je op zoek bent naar een eigen woning. Van rentetarieven tot soepele communicatie met de bank en notaris, je kunt op hen rekenen.',
					name: 'Proma Nautiyal',
					image: user,
				},
				{
					id: 5,
					text: 'Ik wil graag mijn ervaring delen met Cash Vision, een bedrijf dat mij hypotheekadvies heeft gegeven. Radhika, die mij gedurende het hele proces heeft begeleid, bood een gepersonaliseerde service met veel aandacht voor detail. Ze legde geduldig elke stap van het proces uit en beantwoordde vriendelijk al mijn vragen. Ik voelde me op mijn gemak om al mijn vragen met haar te bespreken en advies in te winnen over wat het beste paste bij mijn financiële situatie. Ik beveel Cash Vision sterk aan voor hypotheekadvies.',
					name: 'Sudheer Yalla',
					image: user,
				},
			],
		},
		resources: {
			title: 'Bronnen',
			cta: 'Bekijk alles',
			blogs: [
				{
					image: blog1,
					text: 'Nieuw huis: Gaat de hypotheekrente ook mee?',
					link: '/blog/new-house-mortgage',
				},
				{
					image: blog2,
					text: 'Een huis kopen in Nederland.',
					link: '/blog/buying-a-house-in-the-netherlands',
				},
				{
					image: blog3,
					text: 'Een realistisch bod uitbrengen op een huis',
					link: '/blog/realistic-offer-on-a-house',
				},
			],
		},
		faq: {
			title: `Uw vragen <br class="lg:block hidden"/><span class="text-brown500">beantwoord</span>`,
			faqData: [
				{
					heading: 'Blijft de hypotheekrenteaftrek bestaan?',
					desc: 'Hoewel de toekomst onzeker is, suggereren de huidige beleidsmaatregelen geen directe veranderingen. Het is echter verstandig om goed geïnformeerd te blijven.',
				},
				{
					heading: 'Vergelijken jullie alleen rentetarieven?',
					desc: 'Wij analyseren zowel de rentetarieven als de totale hypotheekvoorwaarden om ervoor te zorgen dat u de beste deal krijgt.',
				},
				{
					heading: 'Hoe kan ik mijn maandelijkse betalingen berekenen?',
					desc: 'Uw nettobetaling is uw brutobetaling minus belastingvoordelen. Wij bieden tools om dit te vereenvoudigen.',
				},
				{
					heading: 'Kan ik mijn hypotheekrente behouden bij verhuizing?',
					desc: 'Sommige geldverstrekkers staan onder bepaalde voorwaarden rentetransfers toe.',
				},
				{
					heading: 'Wat zijn hypotheekrisicoklassen?',
					desc: "Risicoklassen, gebaseerd op de verhouding tussen lening en waarde, bepalen uw rente. Lagere risico's krijgen over het algemeen betere rentetarieven.",
				},
			],
		},
	},
	aboutUs: {
		banner: {
			heading: `Het gaat niet alleen om de cijfers,<span class="text-brown500"> wij weten wat uw geld nodig heeft</span>`,
			breadcrumbs: [
				{
					text: 'Home',
					link: '/',
				},
				{
					text: 'Over ons',
					link: '/about-us',
				},
			],
		},
		team: {
			title: 'Het Team',
			teamData: [
				{
					name: 'Pankaj Kumar Dhand, MSc',
					image: pankaj,
					description: [
						'Geboren en getogen in Nederland, heb ik zowel een Bachelor als een Master in Accountancy van de Universiteit van Amsterdam, waar mijn academische reis diep geworteld was in het Nederlandse financiële landschap. Mijn professionele pad omvat vijf jaar bij een gerenommeerd Big Four-bedrijf, waar ik een sterke expertise ontwikkelde in belasting- en financieel advies, en inzicht kreeg in de complexiteit van wereldwijde financiële operaties.',
						'Nu, als onderdeel van het Cash Vision-team, benut ik deze uitgebreide ervaring om diverse financiële landschappen te navigeren en cliënten te helpen hun financiële strategieën te optimaliseren, terwijl ik zorg voor naleving van de steeds veranderende regelgeving. Mijn werk omvat bedrijfsbelastingplanning, audits en financiële rapportage, waarbij ik oplossingen lever die zowel innovatief als praktisch zijn.',
						'Vloeiend in Hindi, Punjabi, Engels en Nederlands, bied ik een wereldwijde visie op mijn werk, waarmee ik in staat ben om contact te maken met een breed scala aan klanten en hun unieke financiële behoeften aan te pakken.\n',
					],
				},
				{
					name: 'Radhika Dhand, LL.B.',
					image: radhika,
					description: [
						'Geboren en getogen in Nederland, heb ik een diploma in Rechten (LL.B.) en breng ik een schat aan ervaring mee op diverse juridische gebieden. Gedurende mijn carrière heb ik drie jaar gewerkt met woningcorporaties, waar ik diepgaande kennis heb opgedaan van vastgoedrecht, financiële regelgeving en woningkaders. Daarna heb ik vier jaar bij een notaris gewerkt, waar ik mijn vaardigheden heb verfijnd in contractenrecht, estate planning en financiële naleving, en ervoor zorgde dat juridische processen in lijn waren met financiële best practices.\n',
						'Momenteel ben ik als onderdeel van het Cash Vision-team bezig met het leveren van op maat gemaakte juridische en financiële oplossingen. Mijn reis weerspiegelt een toewijding aan excellentie, probleemoplossing en een passie om een betekenisvolle impact te maken op onze cliënten en hun bedrijven.',
						'Vloeiend in Hindi, Punjabi, Engels en Nederlands, breng ik een wereldwijde visie die mij in staat stelt effectief te communiceren met klanten uit verschillende achtergronden, zodat hun juridische en financiële behoeften worden vervuld in een steeds meer verbonden wereld.\n',
					],
				},
			],
		},
		services: {
			title: `Uw Financiële&nbsp;<br class="lg:block hidden" />Kompas`,
			description:
				'Ons uitgebreide scala aan diensten om uw dromen waar te maken met onze op maat gemaakte oplossingen.',
			servicesDesc: [
				{
					title: 'Boekhouding',
					description:
						'Wij bieden een breed scala aan boekhoudkundige diensten die op uw behoeften zijn afgestemd.',
				},
				{
					title: 'Loonadministratie',
					description:
						'Volledige loonadministratiediensten voor kleine en grote bedrijven.',
				},
				{
					title: 'Inkomstenbelastingaangifte',
					description:
						'Professionele belastingaangifteservice om naleving en nauwkeurigheid te waarborgen.',
				},
				{
					title: 'Hypotheekadvies',
					description:
						'Deskundig hypotheekadvies om u te helpen de beste deals te bemachtigen.',
				},
			],
		},
		testimonials: {
			title: 'Wat onze klanten van ons vinden',
			description:
				'Cash Vision levert deskundig financieel advies en biedt persoonlijke oplossingen om cliënten te helpen hun doelen te bereiken. Vertrouw op hun ervaring om u door elke stap van uw financiële reis te begeleiden.',
			testimonialsData: [
				{
					id: 1,
					text: 'We hadden een geweldige ervaring met Cash Vision. Ze waren vanaf het begin professioneel en ondersteunend. Ze hebben ons door elke stap van het hypotheekproces begeleid met duidelijke uitleg en snelle antwoorden op onze vragen. Hun deskundig advies en toewijding maakten het proces echt stressvrij. Wij raden Cash Vision ten zeerste aan voor iedereen die hypotheekdiensten nodig heeft.',
					name: 'Sarbani Burman',
					image: user,
				},
				{
					id: 2,
					text: 'Ik had de beste ervaring met Cash Vision voor hypotheekadvies. Cash Vision was een grote hulp bij het beantwoorden van al mijn vragen, hoe eenvoudig ook, en was altijd bereikbaar. Dankzij Cash Vision verliep mijn leningproces zeer soepel. Ik zou Cash Vision zeker aanraden voor hypotheekdiensten.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 3,
					text: 'Cash Vision heeft mij geholpen bij het indienen van mijn aangifte inkomstenbelasting. Ze zijn zeer deskundig op het gebied van het Nederlandse belastingstelsel en hun service was snel en efficiënt. Mijn ervaring met Cash Vision is over het algemeen goed.',
					name: 'Sujeev Kumar',
					image: user,
				},
				{
					id: 4,
					text: 'Soepel en professioneel. Alles werd vanaf het eerste telefoontje duidelijk uitgelegd. Ik hoefde me nergens zorgen over te maken en ik kreeg het beste tarief dat op de markt beschikbaar was. Ik zou Cash Vision zeker aanraden aan iedereen die op zoek is naar een hypotheekadviseur.',
					name: 'Rahul Bhardwaj',
					image: user,
				},
				{
					id: 5,
					text: 'Ik heb mijn aangifte inkomstenbelasting ingediend met de hulp van Cash Vision en ik zou hun service zeker aanbevelen. Ze waren geduldig genoeg om al mijn vragen te beantwoorden en gaven ook suggesties om belasting te besparen.',
					name: 'Laxmikanth',
					image: user,
				},
			],
		},
	},
	faq: {
		title: 'Vragen? Wij Hebben de Antwoorden',
		subtitle:
			'Vind antwoorden op al je vragen over hypotheken en belastingen in Nederland.',
		tax: {
			title: 'Vragen over Belasting? Wij Hebben je Gedekt',
			subtitle:
				'Duidelijke en eenvoudige antwoorden op je meest voorkomende belastingvragen.',
			'algemene-belastingvragen': [
				{
					heading: 'Welke diensten bieden jullie voor belastingvoorbereiding?',
					content:
						'Wij bieden uitgebreide belastingvoorbereidingsdiensten, waaronder aangiftes voor particulieren en bedrijven, belastingplanning en adviesdiensten om ervoor te zorgen dat je voldoet aan de laatste belastingwetten en -regels.',
				},
				{
					heading: 'Hoe weet ik welke belastingformulieren ik moet invullen?',
					content:
						'De benodigde formulieren hangen af van je inkomstenbronnen, je aangiftestatus en specifieke aftrekken of kredieten. Tijdens ons consult bepalen we de juiste formulieren voor jouw situatie en regelen we het indieningsproces voor je.',
				},
				{
					heading: 'Wanneer moeten de belastingen worden ingediend?',
					content:
						'De gebruikelijke belastingtermijn voor particulieren en bedrijven is van 1 maart tot 1 juni. We houden je op de hoogte van deadlines en zorgen voor tijdige indiening.',
				},
				{
					heading:
						'Kunnen jullie helpen met achterstallige belastingen of belastingproblemen met de belastingdienst?',
					content:
						'Ja, wij zijn gespecialiseerd in het oplossen van belastingproblemen, inclusief achterstallige belastingen, belastingcontroles en schuldafspraken. We kunnen namens jou onderhandelen om de best mogelijke uitkomst te bereiken.',
				},
			],
			'belastingplanning-en-beschrijving': [
				{
					heading: 'Bieden jullie belastingplanning voor bedrijven aan?',
					content:
						'Ja, we bieden op maat gemaakte belastingplanning voor bedrijven, inclusief kleine ondernemingen en vennootschappen. Ons doel is om je fiscale positie te optimaliseren en af te stemmen op je bedrijfsdoelstellingen.',
				},
				{
					heading: 'Wat zijn de voordelen van belastingplanning?',
					content:
						'Effectieve belastingplanning kan je helpen geld te besparen, verrassingen tijdens de belastingperiode te voorkomen en ervoor te zorgen dat je voldoet aan de belastingwetten. Het stelt je ook in staat om het hele jaar door weloverwogen financiële beslissingen te nemen.',
				},
			],
			'belastingaftrek-en-tegoeden': [
				{
					heading: 'Welke aftrekken kan ik claimen op mijn belastingaangifte?',
					content:
						'Veel voorkomende aftrekken zijn onder andere hypotheekrente, liefdadigheidsdonaties, medische kosten en rente op studieleningen. Wij bekijken je financiële situatie om alle in aanmerking komende aftrekken te identificeren.',
				},
				{
					heading:
						'Wat is het verschil tussen een belastingaftrek en een belastingkrediet?',
					content:
						'Een belastingaftrek vermindert je belastbaar inkomen, terwijl een belastingkrediet direct het bedrag aan belastingen dat je verschuldigd bent, vermindert. Beide kunnen je belastingaanslag verlagen, maar belastingkredieten zijn over het algemeen gunstiger.',
				},
				{
					heading: 'Kan ik aftrekken claimen voor thuiswerkkosten?',
					content:
						'Ja, als je een deel van je huis uitsluitend voor zakelijke doeleinden gebruikt, kom je mogelijk in aanmerking voor thuiswerkaftrekken. Wij helpen je bepalen of je in aanmerking komt en berekenen de juiste aftrek.',
				},
			],
		},
		mortgage: {
			title: 'Vragen over Hypotheken? Wij Maken het Simpel',
			subtitle:
				'Vind antwoorden op al je vragen over het verkrijgen van een hypotheek in Nederland.',
			'hypotheek-basisprincipes': [
				{
					heading: 'Welke soorten hypotheken bieden jullie aan?',
					content:
						'Wij bieden verschillende hypotheekopties, waaronder hypotheken met een vaste rente, hypotheken met een variabele rente (ARMs), FHA-leningen, VA-leningen en meer. Wij helpen je de juiste hypotheek te kiezen op basis van je financiële situatie en doelen.',
				},
				{
					heading: 'Hoe kom ik in aanmerking voor een hypotheek?',
					content:
						'De kwalificatie hangt af van factoren zoals je kredietscore, inkomen, schuld-inkomensverhouding en arbeidsverleden. Wij begeleiden je door het proces en helpen je de vereisten te begrijpen en je kansen op goedkeuring te verbeteren.',
				},
				{
					heading:
						'Wat is het verschil tussen een hypotheek met vaste rente en een hypotheek met variabele rente?',
					content:
						'Een hypotheek met vaste rente heeft een constante rente en maandelijkse betaling gedurende de looptijd van de lening, terwijl een hypotheek met variabele rente (ARM) een rente heeft die periodiek kan veranderen op basis van marktomstandigheden.',
				},
			],
			hypotheekaanvraagproces: [
				{
					heading:
						'Welke documenten heb ik nodig om een hypotheek aan te vragen?',
					content:
						'Veelvoorkomende documenten zijn bewijs van inkomen (bijv. loonstrookjes, belastingaangiften), bewijs van activa (bijv. bankafschriften), kredietrapporten en identificatie. Wij verstrekken een gedetailleerde checklist tijdens het aanvraagproces.',
				},
				{
					heading:
						'Hoe lang duurt het om goedgekeurd te worden voor een hypotheek?',
					content:
						'Het goedkeuringsproces kan variëren van enkele dagen tot enkele weken, afhankelijk van de complexiteit van je financiële situatie. Wij houden je op de hoogte tijdens elke stap van het proces.',
				},
				{
					heading: 'Kan ik vooraf goedgekeurd worden voor een hypotheek?',
					content:
						'Ja, wij bieden diensten voor hypotheekvoorafkeuring, waarmee je een duidelijker beeld krijgt van hoeveel je kunt lenen en waarmee je een concurrerender koper wordt op de huizenmarkt.',
				},
			],
			'hypotheek-herfinanciering': [
				{
					heading: 'Wat is het herfinancieren van een hypotheek?',
					content:
						'Herfinancieren houdt in dat je je huidige hypotheek vervangt door een nieuwe, vaak om een lagere rente te krijgen, maandelijkse betalingen te verlagen of de looptijd van de lening te wijzigen. Wij helpen je bepalen of herfinanciering een goede optie voor je is.',
				},
				{
					heading:
						'Wanneer moet ik overwegen om mijn hypotheek te herfinancieren?',
					content:
						'Overweeg herfinanciering als de rentetarieven zijn gedaald, je kredietscore is verbeterd, of je toegang nodig hebt tot het eigen vermogen in je huis. Wij evalueren je situatie om te zien of herfinanciering financieel zinvol is.',
				},
				{
					heading: 'Wat zijn de kosten die gepaard gaan met herfinanciering?',
					content:
						'Herfinanciering brengt doorgaans kosten met zich mee, zoals aanvraagkosten, taxatiekosten en afsluitkosten. Wij geven een overzicht van de kosten en helpen je de voordelen af te wegen tegen de kosten.',
				},
			],
		},
	},
	tnc: {
		bannerTitle: 'Begrijp onze algemene voorwaarden',
		bannerSubtitle:
			'Duidelijke richtlijnen over hoe onze diensten werken en wat u van ons kunt verwachten.',
		title: 'Algemene voorwaarden voor Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Laatst bijgewerkt: 1 september 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'Welkom op de website van Cash Vision Tax and Mortgage Advisors ("wij," "ons," of "onze"). Deze Algemene Voorwaarden ("Voorwaarden") regelen uw toegang tot en gebruik van onze website (www.cash-vision.nl) en gerelateerde diensten. Door gebruik te maken van onze website, gaat u akkoord met deze Voorwaarden. Als u niet akkoord gaat met deze Voorwaarden, gebruik dan onze website niet.',
			},
			{
				heading: 'Aanvaarding van voorwaarden',
				text: 'Door toegang te krijgen tot of gebruik te maken van onze website, erkent u dat u deze Voorwaarden hebt gelezen, begrepen en ermee instemt gebonden te zijn aan deze Voorwaarden, evenals ons Privacybeleid en Cookiebeleid. Deze Voorwaarden gelden voor alle bezoekers, gebruikers en anderen die toegang hebben tot of gebruik maken van de website.',
			},
			{
				heading: 'Gebruik van de website',
				text: 'U stemt ermee in onze website alleen voor wettige doeleinden te gebruiken. U mag onze website niet gebruiken op een manier die:',
				subsections: [
					{
						subheading: '',
						text: 'Op enigerlei wijze in strijd is met toepasselijke lokale, nationale of internationale wetten of regelgeving;',
					},
					{
						subheading: '',
						text: 'Om opzettelijk materiaal te verzenden, ontvangen, uploaden, downloaden, gebruiken of hergebruiken dat niet voldoet aan onze inhoudsnormen;',
					},
					{
						subheading: '',
						text: 'Om zich voor te doen als of een poging te doen zich voor te doen als Cash Vision Tax and Mortgage Advisors, onze werknemers, een andere gebruiker of een andere persoon of entiteit;',
					},
					{
						subheading: '',
						text: 'Om deel te nemen aan gedrag dat het gebruik of het genot van de website door anderen beperkt of belemmert, of dat ons of gebruikers van de website kan schaden.',
					},
				],
			},
			{
				heading: '',
				text: 'We behouden ons het recht voor om uw toegang tot de website op elk moment en om welke reden dan ook te beëindigen of te beperken, zonder kennisgeving.',
			},
			{
				heading: 'Intellectuele eigendomsrechten',
				text: "Alle inhoud, functies en functionaliteit (inclusief maar niet beperkt tot tekst, afbeeldingen, logo's, pictogrammen, afbeeldingen en software) op de website zijn eigendom van Cash Vision Tax and Mortgage Advisors of zijn licentiegevers en zijn beschermd door internationale auteursrechten, handelsmerken, octrooien, handelsgeheimen en andere intellectuele eigendomswetten. U mag geen inhoud van onze website reproduceren, verspreiden, wijzigen, afgeleide werken maken, openbaar weergeven, openbaar uitvoeren, herpubliceren, downloaden, opslaan of verzenden zonder onze voorafgaande schriftelijke toestemming.",
			},
			{
				heading: 'Gebruikersaccounts',
				text: 'Om toegang te krijgen tot bepaalde functies van de website, kan het zijn dat u een account moet aanmaken. U stemt ermee in nauwkeurige en volledige informatie te verstrekken bij het aanmaken van een account en uw informatie indien nodig bij te werken. U bent verantwoordelijk voor het vertrouwelijk houden van uw accountgegevens en voor alle activiteiten die plaatsvinden onder uw account.',
			},
			{
				heading: '',
				text: 'U stemt ermee in ons onmiddellijk op de hoogte te stellen van ongeautoriseerd gebruik van uw account of enige andere inbreuk op de beveiliging. Wij zijn niet aansprakelijk voor enig verlies of schade die voortvloeit uit uw falen om uw accountgegevens te beschermen.',
			},
			{
				heading: 'Links naar derden',
				text: 'Onze website kan links bevatten naar websites of bronnen van derden. Deze links worden voor uw gemak aangeboden en betekenen niet dat wij de inhoud, producten, diensten of meningen op die websites onderschrijven. Wij hebben geen controle over de inhoud van websites van derden en zijn niet verantwoordelijk voor enig verlies of schade die kan voortvloeien uit uw gebruik daarvan.',
			},
			{
				heading: 'Beperking van aansprakelijkheid',
				text: 'Voor zover wettelijk toegestaan, zijn Cash Vision Tax and Mortgage Advisors, haar gelieerde ondernemingen en hun respectieve werknemers, agenten en licentiegevers niet aansprakelijk voor enige indirecte, incidentele, gevolgschade, speciale of bestraffende schade die voortvloeit uit of verband houdt met uw gebruik van, of onvermogen om de website of diensten te gebruiken. Dit omvat, maar is niet beperkt tot, schade voor verlies van winst, goodwill, gebruik, gegevens of andere immateriële verliezen.',
			},
			{
				heading: '',
				text: 'In geen geval zal onze totale aansprakelijkheid jegens u voor alle claims die voortvloeien uit of verband houden met uw gebruik van de website of diensten het bedrag overschrijden dat u, indien van toepassing, hebt betaald voor toegang tot de website of diensten.',
			},
			{
				heading: 'Schadeloosstelling',
				text: 'U stemt ermee in Cash Vision Tax and Mortgage Advisors, haar gelieerde ondernemingen en hun respectieve functionarissen, directeuren, werknemers, agenten en licentiegevers te vrijwaren, verdedigen en schadeloos te stellen van en tegen alle claims, aansprakelijkheden, schade, vonnissen, verliezen, kosten, uitgaven of vergoedingen (inclusief redelijke advocatenkosten) die voortvloeien uit of verband houden met uw schending van deze Voorwaarden of uw gebruik van de website, inclusief, maar niet beperkt tot, elk gebruik van de inhoud, diensten of producten van de website anders dan zoals uitdrukkelijk is toegestaan in deze Voorwaarden.',
			},
			{
				heading: 'Vrijwaring van garanties',
				text: 'De informatie op deze website wordt uitsluitend voor algemene informatieve doeleinden verstrekt. Wij doen geen uitspraken of geven geen garanties van welke aard dan ook, expliciet of impliciet, over de volledigheid, juistheid, betrouwbaarheid, geschiktheid of beschikbaarheid van de website of de informatie, producten, diensten of gerelateerde grafische afbeeldingen op de website voor welk doel dan ook. Uw gebruik van de website is op eigen risico.',
			},
			{
				heading: 'Toepasselijk recht',
				text: 'Deze Voorwaarden en eventuele geschillen die voortvloeien uit of verband houden met deze Voorwaarden, inclusief hun geldigheid, interpretatie of afdwingbaarheid, worden beheerst door en geïnterpreteerd in overeenstemming met de wetten van de staat of het land waarin Cash Vision Tax and Mortgage Advisors opereert, zonder rekening te houden met eventuele conflicterende wettelijke principes.',
			},
			{
				heading: 'Wijzigingen in de voorwaarden',
				text: 'We kunnen deze Voorwaarden van tijd tot tijd bijwerken om wijzigingen in onze praktijken of om andere operationele, juridische of regelgevende redenen weer te geven. Wanneer we wijzigingen aanbrengen, zullen we de bijgewerkte Voorwaarden op onze website plaatsen en de datum "Laatst bijgewerkt" bovenaan deze pagina bijwerken. Uw voortdurende gebruik van de website na wijzigingen betekent dat u akkoord gaat met de herziene Voorwaarden.',
			},
			{
				heading: 'Neem contact met ons op',
				text: 'Als u vragen of opmerkingen heeft over deze Voorwaarden, neem dan contact met ons op via:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},

	privacyPolicy: {
		bannerTitle: 'Uw privacy, onze prioriteit',
		bannerSubtitle:
			'Lees hoe we uw persoonlijke informatie beschermen en vertrouwelijkheid waarborgen.',
		title: 'Privacybeleid voor Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Laatst bijgewerkt: 1 september 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'Bij Cash Vision Tax and Mortgage Advisors hechten we veel waarde aan uw privacy en zetten we ons in voor de bescherming van uw persoonlijke informatie. Dit Privacybeleid legt uit hoe we uw gegevens verzamelen, gebruiken en beschermen wanneer u onze website bezoekt en gebruik maakt van onze diensten.',
			},
			{
				heading: 'Informatie die wij verzamelen',
				text: 'We kunnen de volgende soorten informatie verzamelen wanneer u onze website bezoekt of gebruik maakt van onze diensten:',
				subsections: [
					{
						subheading: 'Persoonlijke informatie',
						text: 'Dit omvat informatie zoals uw naam, e-mailadres, telefoonnummer, postadres en andere gegevens die u verstrekt bij het invullen van formulieren, het abonneren op onze nieuwsbrief of het contact met ons opnemen.',
					},
					{
						subheading: 'Financiële informatie',
						text: 'Wanneer u gebruik maakt van onze belasting- en hypotheekadviesdiensten, kunnen we gevoelige financiële informatie verzamelen, zoals belastingaangiften, inkomensgegevens en hypotheekgegevens.',
					},
					{
						subheading: 'Technische informatie',
						text: 'We verzamelen informatie over uw apparaat en hoe u interacteert met onze website. Dit kan uw IP-adres, browsertype, besturingssysteem en surfgedrag omvatten. We kunnen cookies en vergelijkbare volgtechnologieën gebruiken om deze informatie te verzamelen (zie ons Cookiebeleid voor meer details).',
					},
				],
			},
			{
				heading: 'Hoe wij uw informatie gebruiken',
				text: 'Wij gebruiken de verzamelde informatie voor de volgende doeleinden:',
				subsections: [
					{
						subheading: 'Om diensten te verlenen',
						text: 'We gebruiken uw persoonlijke en financiële informatie om belasting- en hypotheekadviesdiensten te verlenen, belastingaangiften voor te bereiden en in te dienen en te assisteren bij hypotheekaanvragen.',
					},
					{
						subheading: 'Om onze website te verbeteren',
						text: 'We gebruiken technische informatie om de prestaties van de website te analyseren, de gebruikerservaring te verbeteren en de veiligheid van onze website te waarborgen.',
					},
					{
						subheading: 'Om met u te communiceren',
						text: 'We kunnen uw contactgegevens gebruiken om te reageren op uw vragen, u updates, nieuwsbrieven of andere informatie met betrekking tot onze diensten te sturen.',
					},
					{
						subheading: 'Om te voldoen aan wettelijke verplichtingen',
						text: 'We kunnen uw informatie verwerken om te voldoen aan wettelijke en regelgevende vereisten.',
					},
				],
			},
			{
				heading: 'Hoe wij uw informatie delen',
				text: 'Wij verkopen, verhuren of verhandelen uw persoonlijke informatie niet aan derden. We kunnen uw informatie echter in de volgende omstandigheden delen:',
				subsections: [
					{
						subheading: 'Dienstverleners',
						text: 'We kunnen uw informatie delen met derden die ons ondersteunen bij het leveren van onze diensten, zoals IT-ondersteuning, betalingsverwerkers en financiële instellingen. Deze dienstverleners zijn gebonden aan geheimhoudingsverklaringen en mogen uw informatie alleen gebruiken voor de door ons gespecificeerde doeleinden.',
					},
					{
						subheading: 'Wettelijke vereisten',
						text: 'We kunnen uw informatie vrijgeven indien wettelijk vereist of in reactie op een juridisch proces, zoals een gerechtelijk bevel, dagvaarding of overheidsonderzoek.',
					},
					{
						subheading: 'Zakelijke overdrachten',
						text: 'In het geval van een fusie, overname of verkoop van een deel van of onze gehele onderneming, kan uw informatie worden overgedragen als onderdeel van die transactie. We zullen u op de hoogte stellen van een dergelijke overdracht en ervoor zorgen dat de nieuwe entiteit zich houdt aan dit Privacybeleid.',
					},
				],
			},
			{
				heading: 'Uw rechten en keuzes',
				text: 'U heeft de volgende rechten met betrekking tot uw persoonlijke informatie:',
				subsections: [
					{
						subheading: 'Toegang en correctie',
						text: 'U heeft het recht om toegang te krijgen tot en correcties aan te brengen in persoonlijke informatie die wij over u hebben. Als u uw informatie wilt bijwerken of corrigeren, neem dan contact met ons op.',
					},
					{
						subheading: 'Gegevensoverdraagbaarheid',
						text: 'U heeft het recht om een kopie van uw persoonlijke informatie op te vragen in een gestructureerd, algemeen gebruikt en machinaal leesbaar formaat.',
					},
					{
						subheading: 'Verwijdering',
						text: 'U kunt ons verzoeken uw persoonlijke informatie te verwijderen, behoudens bepaalde wettelijke of contractuele verplichtingen.',
					},
					{
						subheading: 'Bezwaar tegen verwerking',
						text: 'U heeft het recht om bezwaar te maken tegen de verwerking van uw persoonlijke informatie voor directe marketingdoeleinden of wanneer de verwerking is gebaseerd op legitieme belangen.',
					},
					{
						subheading: 'Intrekking van toestemming',
						text: 'Als u toestemming hebt gegeven voor de verwerking van uw persoonlijke informatie, heeft u het recht om uw toestemming op elk moment in te trekken.',
					},
				],
			},
			{
				heading: '',
				text: 'Om een van deze rechten uit te oefenen, neem contact met ons op via de onderstaande contactgegevens.',
			},
			{
				heading: 'Gegevensbeveiliging',
				text: 'Wij implementeren passende technische en organisatorische maatregelen om uw persoonlijke informatie te beschermen tegen ongeautoriseerde toegang, verlies of misbruik. Geen enkele methode van overdracht via het internet of elektronische opslag is echter volledig veilig, dus we kunnen absolute beveiliging niet garanderen.',
			},
			{
				heading: 'Bewaring van informatie',
				text: 'Wij bewaren uw persoonlijke informatie zolang als nodig is om de in dit Privacybeleid beschreven doeleinden te vervullen, te voldoen aan wettelijke verplichtingen, geschillen op te lossen en onze overeenkomsten te handhaven.',
			},
			{
				heading: 'Links naar derden',
				text: 'Onze website kan links bevatten naar websites van derden. Dit Privacybeleid is niet van toepassing op die websites, en wij zijn niet verantwoordelijk voor hun privacypraktijken. We raden u aan de privacyverklaringen van websites van derden die u bezoekt door te nemen.',
			},
			{
				heading: 'Privacy van kinderen',
				text: 'Onze website en diensten zijn niet bedoeld voor kinderen onder de 13 jaar. Wij verzamelen niet bewust persoonlijke informatie van kinderen jonger dan 13 jaar. Als we ontdekken dat we persoonlijke informatie van een kind onder de 13 jaar hebben verzameld, zullen we stappen ondernemen om die informatie te verwijderen.',
			},
			{
				heading: 'Wijzigingen in dit privacybeleid',
				text: 'We kunnen dit Privacybeleid van tijd tot tijd bijwerken om wijzigingen in onze praktijken of om andere operationele, juridische of regelgevende redenen weer te geven. Wanneer we dat doen, zullen we de bijgewerkte versie op onze website plaatsen en de datum "Laatst bijgewerkt" bovenaan deze pagina bijwerken.',
			},
			{
				heading: 'Neem contact met ons op',
				text: 'Als u vragen of zorgen heeft over dit Privacybeleid of onze gegevenspraktijken, neem dan contact met ons op via:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},

	cookiePolicy: {
		bannerTitle: 'Cookies voor een naadloze ervaring',
		bannerSubtitle:
			'Lees hoe we cookies gebruiken om uw browse-ervaring te verbeteren.',
		title: 'Cookiebeleid',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Laatst bijgewerkt: 1 september 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'Bij Cash Vision Tax and Mortgage Advisors respecteren we uw privacy en zijn we toegewijd aan transparantie over hoe we cookies op onze website gebruiken. Deze Cookieverklaring legt uit wat cookies zijn, hoe we ze gebruiken en welke opties u heeft om ze te beheren.',
			},
			{
				heading: 'Wat zijn cookies',
				text: 'Cookies zijn kleine tekstbestanden die op uw apparaat (computer, tablet of mobiel) worden opgeslagen wanneer u websites bezoekt. Ze worden veel gebruikt om websites efficiënter te laten werken en om informatie te verstrekken aan de eigenaren van de site.',
			},
			{
				heading: 'Hoe wij cookies gebruiken',
				text: 'Wij gebruiken cookies voor de volgende doeleinden:',
				subsections: [
					{
						subheading: 'Essentiële cookies',
						text: 'Deze cookies zijn noodzakelijk voor de juiste werking van de website. Ze helpen bij taken zoals paginanavigatie, veilige inlogprocessen en het inschakelen van basisfuncties. Zonder deze cookies kunnen sommige delen van de website mogelijk niet goed functioneren.',
					},
					{
						subheading: 'Prestaties- en analysecookies',
						text: 'Wij gebruiken deze cookies om informatie te verzamelen over hoe bezoekers met onze website omgaan. Dit helpt ons te begrijpen hoe gebruikers onze inhoud gebruiken, de prestaties van de website te verbeteren en de gebruikerservaring te verbeteren. We gebruiken tools zoals Google Analytics om deze informatie op anonieme en geaggregeerde wijze te verzamelen.',
					},
					{
						subheading: 'Functionele cookies',
						text: 'Deze cookies stellen onze website in staat om uw voorkeuren te onthouden (zoals uw voorkeurstaal of regio) en verbeterde, gepersonaliseerde functies te bieden. Ze kunnen ook worden gebruikt om wijzigingen die u hebt aangebracht in tekstgrootte, lettertypen en andere aanpasbare delen van de website te onthouden.',
					},
					{
						subheading: 'Advertentie- en targetingcookies',
						text: 'We kunnen deze cookies gebruiken om u relevante advertenties te tonen op basis van uw interesses. Ze kunnen ook worden gebruikt om het aantal keren dat u een advertentie ziet te beperken en de effectiviteit van advertentiecampagnes te meten. Deze cookies kunnen uw browseactiviteiten op verschillende websites volgen.',
					},
				],
			},
			{
				heading: 'Cookies van derden',
				text: "In sommige gevallen kunnen we gebruik maken van cookies van derden die door vertrouwde partners worden geleverd. Bijvoorbeeld, we kunnen video's van platforms zoals YouTube insluiten of inhoud delen op sociale mediaplatforms. Deze derde diensten kunnen cookies op uw apparaat plaatsen en we raden u aan hun cookiebeleid te bekijken.",
			},
			{
				heading: 'Cookies beheren',
				text: 'U heeft het recht om te beslissen of u cookies accepteert of weigert. U kunt uw cookievoorkeuren beheren via de instellingen van uw browser:',
				subsections: [
					{
						subheading: 'Cookies accepteren',
						text: 'De meeste webbrowsers accepteren automatisch cookies, maar u kunt uw browserinstellingen aanpassen om cookies te weigeren als u dat liever hebt. Houd er rekening mee dat het uitschakelen van cookies uw ervaring op onze website kan beïnvloeden.',
					},
					{
						subheading: 'Cookies verwijderen',
						text: 'U kunt cookies die al op uw apparaat staan verwijderen door de cache en cookies van uw browser te wissen.',
					},
				],
			},
			{
				heading: '',
				text: 'Voor meer informatie over het beheren van cookies in uw browser, raadpleegt u de helpdocumentatie van uw browser.',
			},
			{
				heading: 'Wijzigingen in deze cookieverklaring',
				text: 'We kunnen deze Cookieverklaring van tijd tot tijd bijwerken om wijzigingen in onze praktijken of om andere operationele, juridische of regelgevende redenen weer te geven. Wanneer we dat doen, zullen we de bijgewerkte versie op onze website plaatsen en de datum "Laatst bijgewerkt" bovenaan deze pagina bijwerken.',
			},
			{
				heading: 'Neem contact met ons op',
				text: 'Als u vragen heeft over ons gebruik van cookies of deze Cookieverklaring, neem dan contact met ons op via:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},
	disclaimer: {
		bannerTitle: 'Belangrijke informatie in één oogopslag',
		bannerSubtitle:
			'Begrijp de reikwijdte en beperkingen van het advies en de diensten die wij bieden.',
		title: 'Disclaimer voor Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Laatst bijgewerkt: 1 september 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'De informatie die door Cash Vision Tax and Mortgage Advisors ("wij," "ons," of "onze") op deze website (www.cash-vision.com) wordt verstrekt, is uitsluitend bedoeld voor algemene informatieve doeleinden. Hoewel we ernaar streven nauwkeurige, up-to-date informatie te verstrekken, doen we geen uitspraken of geven we geen garanties van welke aard dan ook, expliciet of impliciet, over de volledigheid, nauwkeurigheid, betrouwbaarheid, geschiktheid of beschikbaarheid van de website of de informatie, producten, diensten of gerelateerde grafische inhoud op de website voor enig doel.',
			},
			{
				heading: 'Geen professioneel advies',
				text: 'De inhoud op deze website is uitsluitend bedoeld voor algemene informatie en mag niet worden beschouwd als professioneel belasting-, financieel of juridisch advies. Gebruikers wordt geadviseerd een gekwalificeerde professional te raadplegen voordat zij beslissingen nemen op basis van de informatie op deze website. Uw gebruik van de informatie op deze website is op eigen risico.',
			},
			{
				heading: 'Geen garanties of waarborgen',
				text: 'Hoewel we ons best doen om de informatie op onze website nauwkeurig en actueel te houden, garanderen we niet dat de inhoud vrij zal zijn van fouten, weglatingen of onnauwkeurigheden. We garanderen ook niet dat onze website altijd beschikbaar zal zijn of vrij zal zijn van virussen of andere schadelijke componenten.',
			},
			{
				heading: 'Beperking van aansprakelijkheid',
				text: 'Cash Vision Tax and Mortgage Advisors, haar eigenaren, werknemers of gelieerde ondernemingen zijn in geen geval aansprakelijk voor enig verlies of schade, inclusief maar niet beperkt tot indirecte of gevolgschade, of enig verlies of schade die voortvloeit uit het gebruik van deze website of het vertrouwen op de verstrekte informatie. Dit omvat, maar is niet beperkt tot, financiële verliezen, bedrijfsstoringen of enige andere schade die voortvloeit uit het gebruik of het onvermogen om de website te gebruiken.',
			},
			{
				heading: 'Externe links',
				text: 'Deze website kan links bevatten naar websites of bronnen van derden. Deze links worden voor uw gemak verstrekt en betekenen niet dat wij de inhoud, producten, diensten of meningen op die websites onderschrijven. Wij hebben geen controle over de aard, inhoud en beschikbaarheid van die sites en zijn niet verantwoordelijk voor enig verlies of schade die kan voortvloeien uit uw gebruik ervan.',
			},
			{
				heading: 'Getuigenissen en aanbevelingen',
				text: 'Alle getuigenissen, aanbevelingen of beoordelingen die op deze website worden weergegeven, zijn de persoonlijke meningen van de individuen die ze geven. Ze vormen geen garantie, waarborg of voorspelling van de uitkomst van specifieke diensten die wij leveren. Resultaten kunnen variëren en uw ervaring kan verschillen van die vermeld in de getuigenissen.',
			},
			{
				heading: 'Wijzigingen in de disclaimer',
				text: 'Wij behouden ons het recht voor om deze disclaimer op elk moment zonder voorafgaande kennisgeving te wijzigen of bij te werken. Wanneer we wijzigingen aanbrengen, zullen we de datum "Laatst bijgewerkt" bovenaan deze pagina bijwerken. Uw voortgezet gebruik van de website na wijzigingen betekent dat u akkoord gaat met de herziene disclaimer.',
			},
			{
				heading: 'Neem contact met ons op',
				text: 'Als u vragen of opmerkingen heeft over deze disclaimer of de inhoud op onze website, neem dan contact met ons op via:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},

	copyright: {
		title: 'Copyright Statement for Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading:
					'© 2024 Cash Vision Tax and Mortgage Advisors. All Rights Reserved.',
				text: 'All content, including but not limited to text, graphics, images, logos, icons, and software, available on this website (www.cashvisionadvisors.com) is the property of Cash Vision Tax and Mortgage Advisors, or its content suppliers, and is protected by international copyright laws.',
			},
			{
				heading: 'Copyright Ownership',
				text: 'The content on this website is the exclusive property of Cash Vision Tax and Mortgage Advisors, unless otherwise stated. Unauthorized use, reproduction, distribution, or modification of any materials from this website is strictly prohibited without prior written consent from us.',
			},
			{
				heading: 'Limited License',
				text: 'You are granted a limited, non-exclusive, revocable license to access and use the content on this website for personal, non-commercial purposes only. This license does not permit you to:',
				subsections: [
					{
						subheading: '',
						text: 'Republish, distribute, or commercially exploit the content;',
					},
					{
						subheading: '',
						text: 'Create derivative works based on the content;',
					},
					{
						subheading: '',
						text: 'Use any data mining, robots, or similar data gathering and extraction tools;',
					},
					{
						subheading: '',
						text: 'Download or copy any content for the benefit of another individual or entity.',
					},
				],
			},
			{
				heading: '',
				text: 'Any other use of the content is prohibited without prior written permission from Cash Vision Tax and Mortgage Advisors.',
			},
			{
				heading: 'Trademarks',
				text: 'All trademarks, service marks, logos, and trade names displayed on this website are the property of Cash Vision Tax and Mortgage Advisors or their respective owners. Use of these marks without the express written permission of the trademark owner is strictly prohibited.',
			},
			{
				heading: 'User Contributions',
				text: 'If you submit any content, such as comments, feedback, or other information to our website, you grant Cash Vision Tax and Mortgage Advisors a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, and distribute such content for any purpose related to our business.',
			},
			{
				heading: 'Violations',
				text: 'Unauthorized use of any content on this website may violate copyright, trademark, and other laws. We reserve the right to pursue any legal remedies available to us for violations of our intellectual property rights.',
			},
			{
				heading: 'Contact Us',
				text: 'If you believe that any content on this website infringes on your copyright or other intellectual property rights, please contact us immediately at:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},
	governance: {
		bannerTitle: 'Governance die integriteit waarborgt',
		bannerSubtitle:
			'Ontdek onze inzet voor ethische praktijken, transparantie en goed ondernemingsbestuur.',
		title: 'Governanceverklaring voor www.cash-vision.nl',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Laatst bijgewerkt: 1 september 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'Bij Cash Vision Tax and Mortgage Advisors zijn we toegewijd aan het handhaven van hoge normen van governance, transparantie en verantwoordelijkheid in het beheer van onze website, www.cash-vision.nl. Deze Governanceverklaring schetst de principes en richtlijnen die ons online bestaan beheersen, zodat onze website in overeenstemming met onze waarden en wettelijke verplichtingen functioneert.',
			},
			{
				heading: 'Doel van de website',
				text: 'Het primaire doel van www.cash-vision.nl is het verstrekken van informatie over onze belasting- en hypotheekadviesdiensten, het delen van inzichten en het fungeren als contactpunt voor potentiële en bestaande klanten. Wij streven ernaar ervoor te zorgen dat de informatie die op onze website wordt gepresenteerd nauwkeurig, relevant en actueel is.',
			},
			{
				heading: 'Contentbeheer',
				text: '',
				subsections: [
					{
						subheading: 'Nauwkeurigheid en betrouwbaarheid',
						text: 'Wij streven ernaar nauwkeurige en betrouwbare inhoud op onze website te bieden. Alle informatie met betrekking tot onze diensten, inclusief belasting- en hypotheekadvies, wordt beoordeeld en goedgekeurd door gekwalificeerde professionals binnen onze organisatie.',
					},
					{
						subheading: 'Contentupdates',
						text: 'Wij werken onze website regelmatig bij om de laatste informatie, ontwikkelingen in de branche en wijzigingen in onze diensten te weerspiegelen. Als u verouderde of onnauwkeurige informatie opmerkt, neem dan contact met ons op zodat we dit snel kunnen corrigeren.',
					},
					{
						subheading: 'Externe links',
						text: 'Onze website kan links bevatten naar websites van derden voor informatieve doeleinden. Deze links impliceren niet onze goedkeuring van de inhoud of diensten die door deze externe sites worden aangeboden, en wij zijn niet verantwoordelijk voor hun inhoud of privacypraktijken.',
					},
				],
			},
			{
				heading: 'Naleving en wettelijke normen',
				text: '',
				subsections: [
					{
						subheading: 'Gegevensbescherming en privacy',
						text: 'Wij zetten ons in voor de bescherming van de privacy van onze websitegebruikers. Onze praktijken voor gegevensverzameling en -verwerking voldoen aan de toepasselijke wetgeving inzake gegevensbescherming, waaronder de Algemene Verordening Gegevensbescherming (AVG). Raadpleeg ons Privacybeleid voor meer informatie.',
					},
					{
						subheading: 'Toegankelijkheid',
						text: 'Wij zetten ons in om ervoor te zorgen dat onze website toegankelijk is voor alle gebruikers, inclusief mensen met een handicap. We werken voortdurend aan het verbeteren van de toegankelijkheid van onze site in overeenstemming met erkende normen en richtlijnen.',
					},
					{
						subheading: 'Auteursrecht en intellectueel eigendom',
						text: "Alle inhoud op onze website, inclusief tekst, afbeeldingen, logo's en afbeeldingen, is beschermd door auteursrecht en intellectuele eigendomswetten. Ongeoorloofd gebruik of reproductie van deze inhoud is verboden.",
					},
				],
			},
			{
				heading: 'Websitebeveiliging',
				text: '',
				subsections: [
					{
						subheading: 'Gegevensbeveiliging',
						text: 'We implementeren robuuste beveiligingsmaatregelen om onze website en de gegevens van gebruikers te beschermen tegen ongeoorloofde toegang, cyberaanvallen en andere beveiligingsbedreigingen. Dit omvat het gebruik van encryptie, firewalls en regelmatige beveiligingsaudits.',
					},
					{
						subheading: 'Verantwoordelijkheden van gebruikers',
						text: 'Gebruikers zijn verantwoordelijk voor ervoor te zorgen dat ze geen virussen of andere schadelijke componenten introduceren op de website. Wij raden gebruikers aan passende voorzorgsmaatregelen te nemen, zoals het gebruik van up-to-date antivirussoftware bij het surfen op internet.',
					},
				],
			},
			{
				heading: 'Betrokkenheid en feedback van gebruikers',
				text: '',
				subsections: [
					{
						subheading: 'Gebruikersfeedback',
						text: 'Wij waarderen feedback van bezoekers en klanten van onze website. Als u opmerkingen, suggesties of zorgen heeft over onze website of diensten, neem dan contact met ons op via de beschikbare kanalen.',
					},
					{
						subheading: 'Opmerkingen en bijdragen',
						text: 'Als onze website interactieve functies bevat, zoals commentaarsecties of blogs, verwachten wij dat gebruikers respectvol deelnemen en zich houden aan onze richtlijnen voor inhoud. Wij behouden ons het recht voor om inhoud te modereren of te verwijderen die deze richtlijnen schendt.',
					},
				],
			},
			{
				heading: 'Continue verbetering',
				text: 'Wij zetten ons in voor de continue verbetering van onze website. We evalueren en actualiseren onze governancepraktijken regelmatig om ervoor te zorgen dat ze in lijn zijn met de beste praktijken in de branche, wettelijke vereisten en de behoeften van onze gebruikers. Feedback van belanghebbenden speelt een cruciale rol in dit voortdurende proces.',
			},
			{
				heading: 'Contactgegevens',
				text: 'Voor vragen of opmerkingen met betrekking tot de governance van www.cash-vision.nl, of als u meer informatie nodig heeft, neem dan contact met ons op via:',
				subsections: [
					{
						subheading: 'Cash Vision Tax and Mortgage Advisors',
						text: `Burgemeester Stramanweg 101, 2.0.7 1101 AA Amsterdam`,
					},
					{
						subheading: '',
						text: `0203086761`,
					},
					{
						subheading: '',
						text: `info@cash-vision.nl`,
					},
				],
			},
		],
	},

	downloads: {
		title: 'Downloads',
		content: {
			heading: 'Downloads',
			files: [
				{
					name: 'Annual Report 2023',
					description:
						'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue, quam velit venenatis sem.',
					url: 'path/to/annual_report_2023.pdf',
				},
				{
					name: 'Sustainability Report 2023',
					description:
						'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue, quam velit venenatis sem.',
					url: 'path/to/sustainability_report_2023.pdf',
				},
				{
					name: 'Governance Guidelines',
					description:
						'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue, quam velit venenatis sem.',
					url: 'path/to/governance_guidelines.pdf',
				},
			],
		},
	},
	contactus: {
		banner: {
			title: 'Vragen? We zijn hier om te helpen',
			subtitle:
				'Neem contact op met uw vertrouwde Indiase adviseurs voor vragen over hypotheken of belastingen in Nederland.',
		},
		contactUsInfo: {
			title: 'Kom langs of bel ons',
			contactInfoData: [
				{
					icon: SlLocationPin,
					content: [
						{
							heading: 'Amsterdam',
							subheading: `Burgemeester Stramanweg 101, 2.0.7, <br/>1101 AA Amsterdam`,
						},
						{
							heading: 'Eindhoven',
							subheading: `Flight Forum 40, <br/>5657 Eindhoven<br/><br/>`,
						},
						{
							heading: 'Openingstijden',
							subheading: `Ma - Vr 9:00 - 18:00 <br /> Za - Zo Gesloten`,
						},
					],
				},
				{
					icon: IoCallOutline,
					content: [
						{
							heading: 'Belasting & Hypotheek',
							subheading: `020-3086761`,
						},
					],
				},
				{
					icon: AiOutlineLock,
					content: [
						{
							heading: 'KVK-nummer',
							subheading: `87201151`,
						},
						{
							heading: 'Kifid-nummer',
							subheading: `300.018443`,
						},
						{
							heading: 'AFM-vergunningnummer',
							subheading: '12049095',
						},
					],
				},
				{
					icon: MdOutlineEmail,
					content: [
						{
							heading: 'Belasting',
							subheading: `info@cash-vision.nl`,
						},
						{
							heading: 'Hypotheek',
							subheading: `mortgage@cash-vision.nl`,
						},
					],
				},
			],
			secondTitle: 'Volg ons op sociale media',
			socials: [
				{
					icon: IoLogoFacebook,
					title: 'Facebook',
					link: 'https://www.facebook.com/Cashvisiontaxmortgage/',
				},
				{
					icon: FaSquareInstagram,
					title: 'Instagram',
					link: 'https://www.instagram.com/cash_visionnl/',
				},
				{
					icon: FaLinkedin,
					title: 'LinkedIn',
					link: 'https://www.linkedin.com/company/cash-vision-tax-mortgage-advisors?originalSubdomain=nl',
				},
			],
			thirdTitle: 'Liever een gesprek?',
			description:
				'U kunt op elk moment een gesprek met ons inplannen op een tijdstip dat u uitkomt. We praten graag met u.',
			cta: 'Maak een afspraak',
		},
		contactForm: {
			title: 'Heeft u vragen of opmerkingen?',
			fields: [
				{ type: 'text', name: 'fName', placeholder: 'Voornaam' },
				{ type: 'text', name: 'lName', placeholder: 'Achternaam' },
				{
					type: 'number',
					name: 'phone',
					placeholder: 'Telefoonnummer',
				},
				{ type: 'email', name: 'email', placeholder: 'Uw e-mailadres' },
				{
					type: 'textarea',
					name: 'message',
					placeholder: 'Hoe kunnen we u helpen?',
				},
			],
			cta: {
				initial: 'Verzenden',
				loading: 'Bezig met verzenden',
				final: 'Verzonden',
			},
		},
	},
	mortgageInterestProviders: {
		title: 'Vind de Juiste Hypotheekaanbieders voor Uw Behoeften',
		subtitle:
			'Blader door onze uitgebreide lijst van hypotheekrenteaanbieders, afgestemd op uw leven in Nederland.',
	},
	footer: {
		'Over Ons': [
			{
				link: 'Ons Team',
				href: '/about-us',
			},
			{
				link: 'Contact',
				href: '/contact-us',
			},
		],
		Hypotheek: [
			{
				link: 'Rekenmachine',
				href: '/mortgage/maximum-mortgage-calculator',
			},
			{
				link: 'Rentepercentages',
				href: '/mortgage/mortgage-interest-rates',
			},
			{
				link: 'Rente Aanbieders',
				href: '/mortgage/providers',
			},
			{
				link: 'Inloggen voor Klanten',
				href: 'https://clientportal.cash-vision.nl/login',
			},
			{
				link: 'Kenniscentrum',
				href: '/knowledge-hub/mortgage',
			},
			{
				link: 'Hypotheek FAQs',
				href: '/faq/mortgage',
			},
		],
		Belasting: [
			{
				link: 'Kenniscentrum',
				href: '/knowledge-hub/tax',
			},
			{
				link: 'Belasting FAQs',
				href: '/faq/tax',
			},
		],
		'Juridische Zaken': [
			{
				link: 'Privacybeleid',
				href: '/privacy-policy',
			},
			{
				link: 'Algemene Voorwaarden',
				href: '/tnc',
			},
			{
				link: 'Vrijwaring',
				href: '/disclaimer',
			},
			{
				link: 'Cookiebeleid',
				href: 'cookie-policy',
			},
			{
				link: 'Bestuur',
				href: '/governance',
			},
		],
	},
	bottomFooter: {
		Legalities: [
			{
				link: 'Privacybeleid',
				href: '/privacy-policy',
			},
			{
				link: 'Algemene Voorwaarden',
				href: '/tnc',
			},
			{
				link: 'Vrijwaring',
				href: '/disclaimer',
			},
			{
				link: 'Cookiebeleid',
				href: 'cookie-policy',
			},
			{
				link: 'Bestuur',
				href: '/governance',
			},
		],
	},
	tabNavigationLabels: {
		All: 'Alle',
		Tax: 'Belasting',
		Mortgage: 'Hypotheek',
	},
}

export default nl
