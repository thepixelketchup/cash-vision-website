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

const en = {
	headerMenu: [
		{
			text: 'Tax',
			href: '/tax',
		},
		{
			text: 'Mortgage',
			href: '/mortgage',
		},
		{
			text: 'About Us',
			href: '/about-us',
		},
		{
			text: 'Knowledge Hub',
			href: '/knowledge-hub',
		},
		{
			text: 'News',
			href: '/news',
		},
	],
	headerCTA: 'Book An Appointment',
	bottomBanner: {
		title: 'Want to get personal advice?',
		description: `There are no charges applied to this call. Please <br class="hidden sm:block" /> feel free to schedule it at your own convenience.`,
		cta: 'Book an Appointment',
	},
	home: {
		hero: {
			title: `Navigating Dutch <span class="text-brown500">Taxes <br class="lg:block hidden" /> and Mortgages?</span>`,
			subtitle: '"We\'re Your Indian Advisors"',
			description: `Seamless Tax Filling and Mortgage Solutions <br class="lg:block hidden" />by Indian Experts`,
			cta: 'Get Started Now!',
			features: ['Reliable', 'Personal', 'Friendly'],
		},
		stats: {
			numbers: {
				'Total Clients': '150',
				'Mortgage Applications': '100+',
				Rated: '5.0',
			},
			title: `Your Financial Journey, <br class="md:block hidden" /><span class="text-brown500">Our Expertise</span>`,
			description: `<strong>You're not alone.</strong> At <strong>CashVision</strong>, we understand your unique challenges. As fellow Indians, we speak your language, both literally and culturally. Our deep understanding of Indian financial practices combined with our expertise in the Dutch system ensures you get the best possible advice.`,
			buttons: [
				{ text: 'Mortgage Advice', link: '/mortgage' },
				{ text: 'Tax Advice', link: '/tax' },
			],
		},
		services: {
			title: `How can we <span class="text-brown500">Help?</span>`,
			cardData: {
				one: {
					cardTitle: 'Hassle-Free Mortgages',
					cardDesc:
						'We guide you through the entire mortgage process, from finding the best rates to securing the right loan for your needs.',
					image: services1,
					buttons: [
						{
							text: 'Buy your first house',
							href: '/blog/buying-a-house-in-the-netherlands',
						},
						{
							text: 'Forward existing interest rate',
							href: '/blog/new-house-mortgage',
						},
						{
							text: 'Home Value Appreciation',
							href: '/blog/home-value-appreciation-in-the-netherlands',
						},
					],
				},
				two: {
					cardTitle: 'Tax Filing and Optimization',
					cardDesc:
						'We handle all aspects of tax filing, ensuring you meet all deadlines and claim all eligible deductions.',
					image: services2,
					buttons: [
						{
							text: 'Information on Tax',
							href: '/blog/tax-deductions-for-sole-proprietorships-in-the-netherlands',
						},
						{
							text: 'Filing Tax Returns',
							href: '/blog/filing-tax-returns-in-the-netherlands',
						},
					],
				},
			},
		},
		features: {
			desc1:
				"Simplify your financial life in the Netherlands with our expert tax and mortgage services. Our team of Indian professionals is well-versed in Dutch regulations and committed to finding the most suitable solutions for you. From tax filing and optimization to securing the best mortgage deal, we've got you covered.",
			desc2:
				'Contact us today for a free consultation and take the first step towards financial freedom.',
			featureCards: [
				{
					title: 'Experienced Indian Professional',
					description:
						'We understand the unique needs of Indian expats in the Netherlands.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Deep Knowledge of Dutch Regulations',
					description:
						'We stay up-to-date on the latest Dutch tax and mortgage laws to ensure you receive the most accurate advice.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus on What Matters',
					description:
						'Let us handle your finances so you can focus on building your life in the Netherlands.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparent Communication',
					description:
						'We keep you informed and discuss details in every step. Our team is fluent in both Hindi and Dutch',
					Icon: LuMessageSquare,
				},
			],
			cta: 'Talk to us!',
		},
		testimonials: {
			title: 'What our clients think of us',
			description:
				'Cash Vision delivers expert financial advice, offering personalized solutions to help clients achieve their goals. Trust their experience to guide you through every step of your financial journey.',
			testimonialsData: [
				{
					id: 1,
					text: "Radhika and the Cash Vision team were super helpful with our house buying efforts and provided excellent and timely mortgage advice. I would recommend them if you're looking to get your own place. Right from interest rates to smooth banking and notary communication, you can count on them.",
					name: 'Proma Nautiyal',
					image: user,
				},
				{
					id: 2,
					text: 'I have filed my income tax return with the help of Cash Vision and I will definitely recommend their service. They were patient enough to answer all my questions and also provided suggestions to help me save tax.',
					name: 'Laxmikanth',
					image: user,
				},
				{
					id: 3,
					text: 'I had the best experience with Cash Vision for mortgage advice. Cash Vision was a great help with answering all the silliest questions and was reachable anytime. My loan process was very smooth because of Cash Vision. I would definitely recommend Cash Vision for mortgage services.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 4,
					text: 'Pankaj, Cash Vision is the best tax advisor you may ever come across in the Netherlands. He is extremely knowledgeable and provides deep insights on how to handle complex matters. Very calm and will patiently listen and solve your queries. Strongly recommended. Loved working with him for filing my one-man company annual return.',
					name: 'Rahul Kandoi',
					image: user,
				},
				{
					id: 5,
					text: 'It was a very good experience to connect with Cash Vision employees to file tax returns for myself and my partner. They explained in detail all the required information and answered all questions and doubts. Thanks, Cash Vision.',
					name: 'Praveen gk',
					image: user,
				},
			],
		},
	},
	tax: {
		banner: {
			title: 'Maximize Your Tax Returns, Minimize Your Worries',
			description:
				'Let your Indian Tax Advisors handle the complexities, while you focus on your life in Netherlands.',
			cta: 'Get Started Now!',
		},
		features: {
			title: 'Navigating Dutch Taxes: A Complex Landscape',
			featureCards: [
				{
					title: 'Experienced Indian Professional',
					description:
						'We understand the unique needs of Indian expats in the Netherlands.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Deep Knowledge of Dutch Regulations',
					description:
						'We stay up-to-date on the latest Dutch tax and mortgage laws to ensure you receive the most accurate advice.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus on What Matters',
					description:
						'Let us handle your finances so you can focus on building your life in the Netherlands.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparent Communication',
					description:
						'We keep you informed and discuss details in every step. Our team is fluent in both Hindi and Dutch',
					Icon: LuMessageSquare,
				},
			],
		},
		services: {
			title: 'How can we help you?',
			description:
				'Just tell us what your situation is and leave the rest to Cash Vision.',
			buttons: [
				{
					text: 'Change on Wet DBA',
					href: '/blog/wet-dba-what-it-means-for-freelancers-and-clients-in-the-netherlands',
				},
				{
					text: 'DGA Salary',
					href: '/blog/dga-salary-current-norm-and-changes-in-2025',
				},
				{
					text: 'Tax deductible costs',
					href: '/blog/tax-deductible-costs-after-purchasing-a-home-in-the-netherlands',
				},
				{
					text: 'Tax Filing',
					href: '/blog/filing-tax-returns-in-the-netherlands',
				},
				{
					text: 'Transfer tax on purchasing home',
					href: '/blog/transfer-tax-on-purchasing-your-own-home-in-the-netherlands',
				},
				{
					text: 'Understanding VAT period',
					href: '/blog/understanding-the-vat-period-after-starting-a-business',
				},
			],
			cardData: {
				cardTitle: `Are you still lost?<br/>Let us help you`,
				cardDesc: `Navigating the tax process can be overwhelming, but we're here to guide you every step of the way.`,
				image: services1,
				buttons: [
					{
						text: 'Book Appointment',
						href: '/book-appointment',
					},
				],
			},
		},
		mortgageProviders: {
			title: 'Comprehensive Tax Solutions Tailored for You',
		},
		testimonials: {
			title: 'What our clients think of us',
			description:
				'At Cash Vision, we offer expert tax guidance, helping clients simplify complexities and optimize their financial outcomes. Rely on our experience to make your tax planning seamless and stress-free.',
			testimonialsData: [
				{
					id: 1,
					text: 'Pankaj, Cash Vision is the best tax advisor you may ever come across in the Netherlands. He is extremely knowledgeable and provides deep insights on how to handle complex matters. Very calm and will patiently listen and solve your queries. Strongly recommended. Loved working with him for filing my one-man company annual return.',
					name: 'Rahul Kandoi',
					image: user,
				},
				{
					id: 2,
					text: 'It was a very good experience to connect with Cash Vision employees to file tax returns for myself and my partner. They explained in detail all the required information and answered all questions and doubts. Thanks, Cash Vision.',
					name: 'Praveen gk',
					image: user,
				},
				{
					id: 3,
					text: "I am grateful to the Cash Vision team for their advice that has helped me get the most out of my tax return. I've filed my taxes with them for the last 3 years. This is a different business compared to your average Dutch tax advisors. They go above and beyond with their personalised service to get you the best returns possible. In one case, they even helped me out on a Sunday when I needed some urgent advice and was late in filing my return. This is a family business and they also offer Financial advice for home loans and businesses. I'd recommend this to anyone that is looking for good and reliable service that keeps your best interest at heart with everything they do, which is rare to find in Amsterdam.",
					name: 'Swati Bahuguna',
					image: user,
				},
				{
					id: 4,
					text: 'Cash Vision helped me in filing my Income tax return. They are very knowledgeable on the Dutch taxation system and their service was quick and efficient. Overall my experience with Cash Vision is good.',
					name: 'Sujeev Kumar',
					image: user,
				},
				{
					id: 5,
					text: 'I have filed my income tax return with the help of Cash Vision and I will definitely recommend their service. They were patient enough to answer all my questions and also provided suggestions to help me save tax.',
					name: 'Laxmikanth',
					image: user,
				},
			],
		},
		resources: {
			title: 'Resources',
			cta: 'View All',
			blogs: [
				{
					image: blog1,
					text: 'Home value appreciations in Netherlands.',
					link: '/blog/home-value-appreciation-in-the-netherlands',
				},
				{
					image: blog2,
					text: 'DGA Salary: Current Norm and Changes in 2025.',
					link: '/blog/dga-salary-current-norm-and-changes-in-2025',
				},
				{
					image: blog3,
					text: 'Understanding the VAT period after starting a business.',
					link: '/blog/understanding-the-vat-period-after-starting-a-business',
				},
			],
		},
		faq: {
			title: `Your questions <br class="lg:block hidden"/><span class="text-brown500">answered</span>`,
			faqData: [
				{
					heading: 'How Can I Maximize My Tax Refund?',
					desc:
						'Maximizing your refund involves utilizing all eligible deductions and \n' +
						'credits, contributing to retirement accounts, and effective tax planning. \n' +
						'We can help identify opportunities specific to your situation.',
				},
				{
					heading: 'What Are Common Tax Deductions I Should Know About?',
					desc:
						'Common deductions include mortgage interest, charitable contributions, \n' +
						'medical expenses, and business-related costs. We’ll help you ensure \n' +
						'you’re not missing any.',
				},
				{
					heading: 'How Can I Avoid Tax Penalties?',
					desc:
						'Stay compliant by filing on time, making estimated tax payments if \n' +
						'required, and keeping accurate records. Our services include guidance on \n' +
						'avoiding penalties.',
				},
				{
					heading: 'How Does Tax Planning Benefit Me?',
					desc:
						'Tax planning helps you minimize tax liability, optimize financial decisions, \n' +
						'and avoid surprises. It’s an essential part of financial management.',
				},
				{
					heading: 'What Should I Do If I Owe Back Taxes?',
					desc:
						'If you owe back taxes, contact us immediately. We can assist with \n' +
						'negotiating payment plans or resolving disputes with tax authorities.',
				},
			],
		},
	},
	mortgage: {
		banner: {
			title: "Navigating the Dutch Mortgage Market? We've Got You Covered",
			description:
				'Let your Indian Mortgage Advisors handle the complexities, while you focus on your life in Netherlands.',
			cta: 'Book an Appointment',
		},
		features: {
			featureCards: [
				{
					title: 'Experienced Indian Professional',
					description:
						'We understand the unique needs of Indian expats in the Netherlands.',
					Icon: IoShieldCheckmark,
				},
				{
					title: 'Deep Knowledge of Dutch Regulations',
					description:
						'We stay up-to-date on the latest Dutch tax and mortgage laws to ensure you receive the most accurate advice.',
					Icon: FaBriefcase,
				},
				{
					title: 'Focus on What Matters',
					description:
						'Let us handle your finances so you can focus on building your life in the Netherlands.',
					Icon: TfiTarget,
				},
				{
					title: 'Transparent Communication',
					description:
						'We keep you informed and discuss details in every step. Our team is fluent in both Hindi and Dutch',
					Icon: LuMessageSquare,
				},
			],
		},
		services: {
			title: 'How can we help you?',
			description:
				'Just tell us what your situation is and leave the rest to Cash Vision.',
			buttons: [
				{
					text: 'Calculate maximum Mortgage',
					href: '/mortgage/maximum-mortgage-calculator',
				},
				{
					text: 'Current Interest Rate',
					href: '/mortgage/mortgage-interest-rates',
				},
				{
					text: 'Buy your first house',
					href: '/blog/buying-a-house-in-the-netherlands',
				},
				{
					text: 'Making a realistic offer',
					href: '/blog/realistic-offer-on-a-house',
				},
				{ text: 'Buy your second house', href: '/blog/new-house-mortgage' },
				{
					text: 'Home value appreciation',
					href: '/blog/home-value-appreciation-in-the-netherlands',
				},
				{
					text: 'Changes to NHG and Mortgage limit',
					href: '/blog/changes-to-nhg-and-the-mortgage-limit-for-2024-and-2025-what-homebuyers-need-to-know',
				},
				{
					text: 'Mortgage Types',
					href: '/blog/mortgage-types-in-the-netherlands-a-guide-from-cash-vision',
				},
			],
			cardData: {
				cardTitle: `Are you still lost?<br/>Let us help you`,
				cardDesc: `Navigating the mortgage process can be overwhelming, but we're here to guide you every step of the way.`,
				image: services1,
				buttons: [
					{
						text: 'Book Appointment',
						href: '/book-appointment',
					},
				],
			},
		},
		mortgageProviders: {
			title: 'Comprehensive Tax Solutions Tailored for You',
			desc: 'We compare more than 40 banks, including your bank, and find the best deal for you. Now and in the future.',
		},
		testimonials: {
			title: 'What our clients think of us',
			description:
				'Cash Vision provides expert mortgage advice, helping clients find tailored solutions for their home financing needs. Trust our expertise to guide you through every step of the mortgage process with ease.',
			testimonialsData: [
				{
					id: 1,
					text: 'We had a great experience working with Cash Vision. They were professional and supportive from the very beginning. They guided us through every step of the mortgage process with clear explanations and prompt responses to our queries. Their expert advice and dedication made the process really stress-free. We highly recommend Cash Vision to anyone in need of mortgage services.',
					name: 'Sarbani Burman',
					image: user,
				},
				{
					id: 2,
					text: "Smooth and professional. Everything was made clear from the first phone call. I didn't have to worry about anything and I got the best rate available in the market. I would definitely recommend Cash Vision to anyone who is looking out for a mortgage advisor.",
					name: 'Rahul Bhardwaj',
					image: user,
				},
				{
					id: 3,
					text: 'I had the best experience with Cash Vision for mortgage advice. Cash Vision was a great help with answering all the silliest questions and was reachable anytime. My loan process was very smooth because of Cash Vision. I would definitely recommend Cash Vision for mortgage services.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 4,
					text: "Radhika and the Cash Vision team were super helpful with our house buying efforts and provided excellent and timely mortgage advice. I would recommend them if you're looking to get your own place. Right from interest rates to smooth banking and notary communication, you can count on them.",
					name: 'Proma Nautiyal',
					image: user,
				},
				{
					id: 5,
					text: 'I would like to share my experience with Cash Vision, a firm that provided me with mortgage advice. Radhika, who assisted me throughout the process, offered a personalised service with great attention to detail. She patiently explained every step of the process and kindly answered all of my questions. I felt comfortable discussing all my queries with her and seeking guidance on what best suited my financial condition. I strongly recommend Cash Vision for mortgage advice.',
					name: 'Sudheer Yalla',
					image: user,
				},
			],
		},
		resources: {
			title: 'Resources',
			cta: 'View All',
			blogs: [
				{
					image: blog1,
					text: 'New house: Will the mortgage interest also move?',
					link: '/blog/new-house-mortgage',
				},
				{
					image: blog2,
					text: 'Buying a house in the Netherlands.',
					link: '/blog/buying-a-house-in-the-netherlands',
				},
				{
					image: blog3,
					text: 'Making a realistic offer on a house',
					link: '/blog/realistic-offer-on-a-house',
				},
			],
		},
		faq: {
			title: `Your questions <br class="lg:block hidden"/><span class="text-brown500">answered</span>`,
			faqData: [
				{
					heading: 'Will Mortgage Interest Deduction Remain?',
					desc:
						'While the future is uncertain, current policies suggest no immediate \n' +
						"changes. However, it's wise to stay informed.",
				},
				{
					heading: 'Do You Only Compare Interest Rates?',
					desc:
						'We analyze both interest rates and overall mortgage terms to ensure the \n' +
						'best deal.',
				},
				{
					heading: 'How Can I Calculate My Monthly Payments?',
					desc:
						'Your net payment is your gross payment minus tax benefits. We offer \n' +
						'tools to simplify this.',
				},
				{
					heading: 'Can I Keep My Mortgage Rate When Moving?',
					desc: 'Some lenders allow rate transfers under certain conditions.',
				},
				{
					heading: 'What Are Mortgage Risk Classes?',
					desc:
						'Risk classes, based on loan-to-value ratios, determine your interest rate, \n' +
						'with lower risks generally getting better rates.',
				},
			],
		},
	},
	aboutUs: {
		banner: {
			heading: `It's not just about the numbers,<span class="text-brown500"> we know what your money needs</span>`,
			breadcrumbs: [
				{
					text: 'Home',
					link: '/',
				},
				{
					text: 'About Us',
					link: '/about-us',
				},
			],
		},
		team: {
			title: 'The Team',
			teamData: [
				{
					name: 'Pankaj Kumar Dhand, MSc',
					image: pankaj,
					description: [
						"Born and raised in the Netherlands, I hold both a Bachelor's and Master's in Accountancy from the University of Amsterdam, where my academic journey was deeply rooted in the Dutch financial landscape. My professional path includes five years at a renowned Big Four firm, where I developed a strong expertise in tax and financial advisory, gaining insights into the complexities of global financial operations.",
						'Now, as part of the Cash Vision team, I leverage this extensive experience to navigate diverse financial landscapes, helping clients optimise their financial strategies while ensuring compliance with ever-changing regulations. My work spans corporate tax planning, audits, and financial reporting, delivering solutions that are both innovative and practical.',
						'Fluent in Hindi, Punjabi, English, and Dutch, I offer a global perspective to my work, enabling me to connect with a wide range of clients and address their unique financial needs.\n',
					],
				},
				{
					name: 'Radhika Dhand, LL.B.',
					image: radhika,
					description: [
						'Born and raised in the Netherlands, I hold a Law degree (LL.B.) and bring a wealth of experience across various legal sectors. Over the course of my career, I spent three years working with housing associations, where I gained in-depth knowledge of property law, financial regulations, and housing frameworks. This was followed by four years at a notary office, where I refined my skills in contract law, estate planning, and financial compliance, ensuring that legal processes aligned with financial best practices.\n',
						'Currently, as part of the Cash Vision team, I am immersed in delivering tailored legal and financial solutions. My journey reflects a commitment to excellence, problem-solving, and a passion for making a meaningful impact on our clients and their businesses.',
						'Fluent in Hindi, Punjabi, English, and Dutch, I bring a global perspective that enables me to communicate effectively with clients from diverse backgrounds, ensuring their legal and financial needs are met in an increasingly interconnected world.\n',
					],
				},
			],
		},
		services: {
			title: `Your Financial&nbsp;<br class="lg:block hidden" />Compass`,
			description:
				'Our comprehensive range of services to turn your dreams into reality with our tailored solutions.',
			servicesDesc: [
				{
					title: 'Accounting',
					description:
						'We provide a wide range of accounting services tailored to your needs.',
				},
				{
					title: 'Payrolling',
					description:
						'Complete payroll services for small and large businesses.',
				},
				{
					title: 'Income Tax Filing',
					description:
						'Professional tax filing services to ensure compliance and accuracy.',
				},
				{
					title: 'Mortgage Advice',
					description:
						'Expert mortgage advice to help you secure the best deals.',
				},
			],
		},
		testimonials: {
			title: 'What our clients think of us',
			description:
				'Cash Vision delivers expert financial advice, offering personalized solutions to help clients achieve their goals. Trust their experience to guide you through every step of your financial journey.',
			testimonialsData: [
				{
					id: 1,
					text: 'We had a great experience working with Cash Vision. They were professional and supportive from the very beginning. They guided us through every step of the mortgage process with clear explanations and prompt responses to our queries. Their expert advice and dedication made the process really stress-free. We highly recommend Cash Vision to anyone in need of mortgage services.',
					name: 'Sarbani Burman',
					image: user,
				},
				{
					id: 2,
					text: 'I had the best experience with Cash Vision for mortgage advice. Cash Vision was a great help with answering all the silliest questions and was reachable anytime. My loan process was very smooth because of Cash Vision. I would definitely recommend Cash Vision for mortgage services.',
					name: 'Narayan Reddy',
					image: user,
				},
				{
					id: 3,
					text: 'Cash Vision helped me in filing my Income tax return. They are very knowledgeable on the Dutch taxation system and their service was quick and efficient. Overall my experience with Cash Vision is good.',
					name: 'Sujeev Kumar',
					image: user,
				},
				{
					id: 4,
					text: "Smooth and professional. Everything was made clear from the first phone call. I didn't have to worry about anything and I got the best rate available in the market. I would definitely recommend Cash Vision to anyone who is looking out for a mortgage advisor.",
					name: 'Rahul Bhardwaj',
					image: user,
				},
				{
					id: 5,
					text: 'I have filed my income tax return with the help of Cash Vision and I will definitely recommend their service. They were patient enough to answer all my questions and also provided suggestions to help me save tax.',
					name: 'Laxmikanth',
					image: user,
				},
			],
		},
	},
	faq: {
		title: "Have Questions? We've Got the Answers",
		subtitle:
			'Find answers to all your queries about mortgages and taxes in the Netherlands.',
		tax: {
			title: "Tax Questions? We've Got You Covered",
			subtitle: 'Clear and simple answers to your most common tax questions.',
			'general-tax-questions': [
				{
					heading: 'What services do you offer for tax preparation?',
					content:
						'We offer comprehensive tax preparation services, including individual and business tax returns, tax planning, and advisory services to ensure compliance with the latest tax laws and regulations.',
				},
				{
					heading: 'How do I know which tax forms I need to file?',
					content:
						"The forms you need depend on your income sources, filing status, and specific deductions or credits. During our consultation, we'll determine the appropriate forms for your situation and handle the filing process for you.",
				},
				{
					heading: 'When are taxes due?',
					content:
						"The typical tax deadline for individuals and businesses is from the first of March till the first of June. We'll keep you informed about deadlines and ensure timely filing.",
				},
				{
					heading:
						'Can you help with past due taxes or tax problems with the IRS?',
					content:
						'Yes, we specialize in resolving tax issues, including past due taxes, IRS audits, and tax debt settlements. We can negotiate on your behalf to reach the best possible outcome.',
				},
			],
			'tax-planning-and-strategy': [
				{
					heading: 'Do you offer tax planning for businesses?',
					content:
						'Yes, we provide tailored tax planning services for businesses, including small businesses and corporations. Our goal is to optimize your tax position and align it with your business objectives.',
				},
				{
					heading: 'What are the benefits of tax planning?',
					content:
						'Effective tax planning can help you save money, avoid surprises at tax time, and ensure compliance with tax laws. It also allows you to make informed financial decisions throughout the year.',
				},
			],
			'tax-deductions-and-credits': [
				{
					heading: 'What deductions can I claim on my tax return?',
					content:
						"Common deductions include those for mortgage interest, charitable contributions, medical expenses, and student loan interest. We'll review your financial situation to identify all eligible deductions.",
				},
				{
					heading:
						'What is the difference between a tax deduction and a tax credit?',
					content:
						'A tax deduction reduces your taxable income, while a tax credit directly reduces the amount of tax you owe. Both can lower your tax bill, but tax credits are generally more beneficial.',
				},
				{
					heading: 'Can I claim deductions for home office expenses?',
					content:
						"Yes, if you use part of your home exclusively for business purposes, you may be eligible for home office deductions. We'll help you determine if you qualify and calculate the appropriate deduction.",
				},
			],
		},
		mortgage: {
			title: 'Mortgage Queries? Let’s Simplify It',
			subtitle:
				'Find answers to all your questions about getting a mortgage in the Netherlands.',
			'mortgage-basics': [
				{
					heading: 'What types of mortgages do you offer?',
					content:
						"We offer various mortgage options, including fixed-rate mortgages, adjustable-rate mortgages (ARMs), FHA loans, VA loans, and more. We'll help you choose the right mortgage based on your financial situation and goals.",
				},
				{
					heading: 'How do I qualify for a mortgage?',
					content:
						"Qualification depends on factors such as your credit score, income, debt-to-income ratio, and employment history. We'll guide you through the process, helping you understand the requirements and improve your chances of approval.",
				},
				{
					heading:
						'What is the difference between a fixed-rate and adjustable-rate mortgage?',
					content:
						'A fixed-rate mortgage has a consistent interest rate and monthly payment throughout the loan term, while an adjustable-rate mortgage (ARM) has an interest rate that can change periodically based on market conditions.',
				},
			],
			'mortgage-application-process': [
				{
					heading: 'What documents do I need to apply for a mortgage?',
					content:
						"Common documents include proof of income (e.g., pay stubs, tax returns), proof of assets (e.g., bank statements), credit reports, and identification. We'll provide a detailed checklist during the application process.",
				},
				{
					heading: 'How long does it take to get approved for a mortgage?',
					content:
						"The approval process can take anywhere from a few days to a few weeks, depending on the complexity of your financial situation. We'll keep you informed every step of the way.",
				},
				{
					heading: 'Can I get pre-approved for a mortgage?',
					content:
						'Yes, we offer mortgage pre-approval services, which can give you a clearer idea of how much you can borrow and make you a more competitive buyer in the housing market.',
				},
			],
			'mortgage-refinancing': [
				{
					heading: 'What is mortgage refinancing?',
					content:
						'Refinancing involves replacing your current mortgage with a new one, often to secure a lower interest rate, reduce monthly payments, or change the loan term. We can help you determine if refinancing is a good option for you.',
				},
				{
					heading: 'When should I consider refinancing my mortgage?',
					content:
						"Consider refinancing if interest rates have dropped, your credit score has improved, or you need to access equity in your home. We'll evaluate your situation to see if refinancing makes financial sense.",
				},
				{
					heading: 'What are the costs associated with refinancing?',
					content:
						"Refinancing typically involves costs such as application fees, appraisal fees, and closing costs. We'll provide a breakdown of the expenses and help you weigh the benefits against the costs.",
				},
			],
		},
	},
	tnc: {
		bannerTitle: 'Understand Our Terms and Conditions',
		bannerSubtitle:
			'Clear guidelines on how our services work and what you can expect from us.',
		title: 'Terms and Conditions for Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Last Updated: September 01, 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'Welcome to the website of Cash Vision Tax and Mortgage Advisors ("we," "us," or "our"). These Terms and Conditions ("Terms") govern your access to and use of our website (www.cash-vision.nl) and any related services. By using our website, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, please do not use our website.',
			},
			{
				heading: 'Acceptance of Terms',
				text: 'By accessing or using our website, you acknowledge that you have read, understood, and agree to be bound by these Terms, as well as our Privacy Policy and Cookie Policy. These Terms apply to all visitors, users, and others who access or use the website.',
			},
			{
				heading: 'Use of the Website',
				text: 'You agree to use our website for lawful purposes only. You may not use our website in any way that:',
				subsections: [
					{
						subheading: '',
						text: 'In any way that violates any applicable local, national, or international law or regulation;',
					},
					{
						subheading: '',
						text: 'To send, knowingly receive, upload, download, use, or re-use any material that does not comply with our content standards;',
					},
					{
						subheading: '',
						text: 'To impersonate or attempt to impersonate Cash Vision Tax and Mortgage Advisors, our employees, another user, or any other person or entity;',
					},
					{
						subheading: '',
						text: "To engage in any conduct that restricts or inhibits anyone's use or enjoyment of the website, or which may harm us or users of the website.",
					},
				],
			},
			{
				heading: '',
				text: 'We reserve the right to terminate or restrict your access to the website at any time for any reason, without notice.',
			},
			{
				heading: 'Intellectual Property Rights',
				text: 'All content, features, and functionality (including but not limited to text, graphics, logos, icons, images, and software) on the website are owned by Cash Vision Tax and Mortgage Advisors or its licensors and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the content on our website without our prior written consent.',
			},
			{
				heading: 'User Accounts',
				text: 'To access certain features of the website, you may be required to create an account. You agree to provide accurate and complete information when creating an account and to update your information as necessary. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
			},
			{
				heading: '',
				text: 'You agree to notify us immediately of any unauthorized use of your account or any other breach of security. We are not liable for any loss or damage arising from your failure to protect your account credentials.',
			},
			{
				heading: 'Third-Party Links',
				text: 'Our website may contain links to third-party websites or resources. These links are provided for your convenience and do not signify our endorsement of the content, products, services, or views expressed on those websites. We have no control over the content of third-party sites and are not responsible for any loss or damage that may arise from your use of them.',
			},
			{
				heading: 'Limitation of Liability',
				text: 'To the fullest extent permitted by law, Cash Vision Tax and Mortgage Advisors, its affiliates, and their respective employees, agents, and licensors will not be liable for any indirect, incidental, consequential, special, or punitive damages arising out of or in connection with your use of, or inability to use, the website or services. This includes, but is not limited to, damages for loss of profits, goodwill, use, data, or other intangible losses.',
			},
			{
				heading: '',
				text: 'In no event shall our total liability to you for all claims arising from or related to your use of the website or services exceed the amount paid by you, if any, for accessing the website or services.',
			},
			{
				heading: 'Indemnification',
				text: "You agree to indemnify, defend, and hold harmless Cash Vision Tax and Mortgage Advisors, its affiliates, and their respective officers, directors, employees, agents, and licensors from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the website, including, but not limited to, any use of the website’s content, services, or products other than as expressly authorized in these Terms.",
			},
			{
				heading: 'Disclaimers',
				text: 'The information provided on this website is for general informational purposes only. We make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website for any purpose. Your use of the website is at your own risk.',
			},
			{
				heading: 'Governing Law',
				text: 'These Terms and any disputes arising out of or relating to them, including their validity, interpretation, or enforceability, will be governed by and construed in accordance with the laws of the state or country in which Cash Vision Tax and Mortgage Advisors operates, without giving effect to any principles of conflicts of law.',
			},
			{
				heading: 'Changes to Terms',
				text: 'We may update these Terms from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will post the updated Terms on our website and update the "Last Updated" date at the top of this page. Your continued use of the website after any changes constitutes your acceptance of the revised Terms.',
			},
			{
				heading: 'Contact Us',
				text: 'If you have any questions or concerns about these Terms, please contact us at:',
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
		bannerTitle: 'Your Privacy, Our Priority',
		bannerSubtitle:
			'Learn how we protect your personal information and ensure confidentiality.',
		title: 'Privacy Policy for Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Last Updated: September 01, 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'At Cash Vision Tax and Mortgage Advisors, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website and interact with our services.',
			},
			{
				heading: 'Information We Collect',
				text: 'We may collect the following types of information when you visit our website or use our services:',
				subsections: [
					{
						subheading: 'Personal Information',
						text: 'This includes information such as your name, email address, phone number, mailing address, and other details you provide when filling out forms, subscribing to our newsletter, or contacting us.',
					},
					{
						subheading: 'Financial Information',
						text: 'When you engage our tax and mortgage advisory services, we may collect sensitive financial information, such as tax records, income details, and mortgage data.',
					},
					{
						subheading: 'Technical Information',
						text: 'We collect information about your device and how you interact with our website. This may include your IP address, browser type, operating system, and browsing behavior. We may use cookies and similar tracking technologies to collect this information (see our Cookie Policy for more details).',
					},
				],
			},
			{
				heading: 'How We Use Your Information',
				text: 'We use the information we collect for the following purposes:',
				subsections: [
					{
						subheading: 'To Provide Services',
						text: 'We use your personal and financial information to provide tax and mortgage advisory services, prepare and file tax returns, and assist with mortgage applications.',
					},
					{
						subheading: 'To Improve Our Website',
						text: 'We use technical information to analyze website performance, enhance user experience, and ensure the security of our website.',
					},
					{
						subheading: 'To Communicate with You',
						text: 'We may use your contact information to respond to your inquiries, send you updates, newsletters, or other information related to our services.',
					},
					{
						subheading: 'To Comply with Legal Obligations',
						text: 'We may need to process your information to comply with legal and regulatory requirements.',
					},
				],
			},
			{
				heading: 'How We Share Your Information',
				text: 'We do not sell, rent, or trade your personal information to third parties. However, we may share your information in the following circumstances:',
				subsections: [
					{
						subheading: 'Service Providers',
						text: 'We may share your information with third-party service providers who assist us in providing our services, such as IT support, payment processors, and financial institutions. These service providers are bound by confidentiality agreements and are only permitted to use your information for the purposes specified by us.',
					},
					{
						subheading: 'Legal Requirements',
						text: 'We may disclose your information if required by law or in response to a legal process, such as a court order, subpoena, or government investigation.',
					},
					{
						subheading: 'Business Transfers',
						text: 'In the event of a merger, acquisition, or sale of all or a portion of our business, your information may be transferred as part of that transaction. We will notify you of any such transfer and ensure that the new entity adheres to this Privacy Policy.',
					},
				],
			},
			{
				heading: 'Your Rights and Choices',
				text: 'You have the following rights regarding your personal information:',
				subsections: [
					{
						subheading: 'Access and Correction',
						text: 'You have the right to access and correct any personal information we hold about you. If you need to update or correct your information, please contact us.',
					},
					{
						subheading: 'Data Portability',
						text: 'You have the right to request a copy of your personal information in a structured, commonly used, and machine-readable format.',
					},
					{
						subheading: 'Deletion',
						text: 'You may request that we delete your personal information, subject to certain legal or contractual obligations.',
					},
					{
						subheading: 'Objection to Processing',
						text: 'You have the right to object to the processing of your personal information for direct marketing purposes or when processing is based on legitimate interests.',
					},
					{
						subheading: 'Withdrawal of Consent',
						text: 'If you have provided consent for the processing of your personal information, you have the right to withdraw your consent at any time.',
					},
				],
			},
			{
				heading: '',
				text: 'To exercise any of these rights, please contact us using the contact information provided below.',
			},
			{
				heading: 'Data Security',
				text: 'We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, loss, or misuse. However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.',
			},
			{
				heading: 'Retention of Information',
				text: 'We will retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, comply with legal obligations, resolve disputes, and enforce our agreements.',
			},
			{
				heading: 'Third-Party Links',
				text: 'Our website may contain links to third-party websites. This Privacy Policy does not apply to those websites, and we are not responsible for their privacy practices. We encourage you to review the privacy policies of any third-party sites you visit.',
			},
			{
				heading: "Children's Privacy",
				text: 'Our website and services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.',
			},
			{
				heading: 'Changes to This Privacy Policy',
				text: 'We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we do, we will post the updated version on our website and update the "Last Updated" date at the top of this page.',
			},
			{
				heading: 'Contact Us',
				text: 'If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:',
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
		bannerTitle: 'Cookies for a Seamless Experience',
		bannerSubtitle:
			'Learn how we use cookies to enhance your browsing experience.',
		title: 'Cookie Policy',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Last Updated: September 01, 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'At Cash Vision Tax and Mortgage Advisors, we respect your privacy and are committed to being transparent about how we use cookies on our website. This Cookie Statement explains what cookies are, how we use them, and your options for managing them.',
			},
			{
				heading: 'What Are Cookies',
				text: 'Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit websites. They are widely used to make websites work more efficiently, as well as to provide information to the site owners.',
			},
			{
				heading: 'How We Use Cookies',
				text: 'We use cookies for the following purposes:',
				subsections: [
					{
						subheading: 'Essential Cookies',
						text: 'These cookies are necessary for the website to function correctly. They help with tasks such as page navigation, secure login, and enabling basic features. Without these cookies, some parts of the website may not function properly.',
					},
					{
						subheading: 'Performance and Analytics Cookies',
						text: "We use these cookies to gather information about how visitors interact with our website. This helps us understand how users engage with our content, improve our website's performance, and enhance user experience. We use tools like Google Analytics to collect this information in an anonymous and aggregated form.",
					},
					{
						subheading: 'Functional Cookies',
						text: "These cookies allow our website to remember your preferences (such as your preferred language or region) and provide enhanced, personalized features. They may also be used to remember changes you've made to text size, fonts, and other customizable parts of the website.",
					},
					{
						subheading: 'Advertising and Targeting Cookies',
						text: 'We may use these cookies to deliver relevant advertisements to you based on your interests. They can also be used to limit the number of times you see an ad and measure the effectiveness of advertising campaigns. These cookies may track your browsing activities across different websites.',
					},
				],
			},
			{
				heading: 'Third-Party Cookies',
				text: 'In some cases, we may use third-party cookies provided by trusted partners. For example, we may embed videos from platforms like YouTube or share content on social media platforms. These third-party services may place cookies on your device, and we encourage you to review their cookie policies.',
			},
			{
				heading: 'Managing Cookies',
				text: 'You have the right to decide whether to accept or reject cookies. You can manage your cookie preferences through your browser settings:',
				subsections: [
					{
						subheading: 'Accepting Cookies',
						text: 'Most web browsers automatically accept cookies, but you can modify your browser settings to decline cookies if you prefer. Please note that disabling cookies may impact your experience on our website.',
					},
					{
						subheading: 'Deleting Cookies',
						text: "You can delete cookies that are already on your device by clearing your browser's cache and cookies.",
					},
				],
			},
			{
				heading: '',
				text: "For more information on how to manage cookies in your browser, please refer to your browser's help documentation.",
			},
			{
				heading: 'Changes to This Cookie Statement',
				text: 'We may update this Cookie Statement from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we do, we will post the updated version on our website and update the "Last Updated" date at the top of this page.',
			},
			{
				heading: 'Contact Us',
				text: 'If you have any questions about our use of cookies or this Cookie Statement, please contact us at:',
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
		bannerTitle: 'Important Information at a Glance',
		bannerSubtitle:
			'Understand the scope and limitations of the advice and services we provide.',
		title: 'Disclaimer for Cash Vision Tax and Mortgage Advisors',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Last Updated: September 01, 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'The information provided by Cash Vision Tax and Mortgage Advisors ("we," "us," or "our") on this website (www.cash-vision.com) is for general informational purposes only. While we strive to provide accurate, up-to-date information, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website for any purpose.',
			},
			{
				heading: 'No Professional Advice',
				text: 'The content on this website is intended for general information only and should not be considered as professional tax, financial, or legal advice. Users are advised to consult with a qualified professional before making any decisions based on the information provided on this website. Your use of the information on this website is at your own risk.',
			},
			{
				heading: 'No Guarantees or Warranties',
				text: 'While we endeavor to keep the information on our website accurate and up-to-date, we do not guarantee that the content will be free from errors, omissions, or inaccuracies. We also do not guarantee that our website will be available at all times or free of viruses or other harmful components.',
			},
			{
				heading: 'Limitation of Liability',
				text: 'In no event will Cash Vision Tax and Mortgage Advisors, its owners, employees, or affiliates be liable for any loss or damage, including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from the use of this website or reliance on the information provided. This includes, but is not limited to, financial losses, business interruptions, or any other damages resulting from the use or inability to use the website.',
			},
			{
				heading: 'External Links',
				text: 'This website may contain links to third-party websites or resources. These links are provided for your convenience and do not signify that we endorse the content, products, services, or views expressed on those websites. We have no control over the nature, content, and availability of those sites, and we are not responsible for any loss or damage that may arise from your use of them.',
			},
			{
				heading: 'Testimonials and Endorsements',
				text: 'Any testimonials, endorsements, or reviews featured on this website are the personal opinions of the individuals providing them. They do not represent a guarantee, warranty, or prediction of the outcome of any specific services we provide. Results may vary, and your experience may differ from those mentioned in the testimonials.',
			},
			{
				heading: 'Changes to the Disclaimer',
				text: 'We reserve the right to modify or update this Disclaimer at any time without prior notice. When we make changes, we will update the "Last Updated" date at the top of this page. Your continued use of the website after any changes constitutes your acceptance of the revised Disclaimer.',
			},
			{
				heading: 'Contact Us',
				text: 'If you have any questions or concerns about this Disclaimer or the content on our website, please contact us at:',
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
		bannerTitle: 'Governance That Ensures Integrity',
		bannerSubtitle:
			'Explore our commitment to ethical practices, transparency, and corporate governance.',
		title: 'Governance Statement for www.cash-vision.nl',
		content: [
			{
				heading: '',
				text: '',
				subsections: [
					{
						subheading: 'Last Updated: September 01, 2024',
						text: '',
					},
				],
			},
			{
				heading: '',
				text: 'At Cash Vision Tax and Mortgage Advisors, we are committed to maintaining high standards of governance, transparency, and accountability in the management of our website, www.cash-vision.nl. This Governance Statement outlines the principles and guidelines that govern our online presence, ensuring that our website operates in a manner consistent with our values and legal obligations.',
			},
			{
				heading: 'Purpose of the Website',
				text: 'The primary purpose of www.cash-vision.nl is to provide information about our tax and mortgage advisory services, share insights, and serve as a point of contact for potential and existing clients. We aim to ensure that the information presented on our website is accurate, relevant, and up-to-date.',
			},
			{
				heading: 'Content Management',
				text: '',
				subsections: [
					{
						subheading: 'Accuracy and Reliability',
						text: 'We strive to provide accurate and reliable content on our website. All information related to our services, including tax and mortgage advice, is reviewed and approved by qualified professionals within our organization.',
					},
					{
						subheading: 'Content Updates',
						text: 'We regularly update our website content to reflect the latest information, industry developments, and changes in our services. If you notice any outdated or inaccurate information, please contact us so we can address it promptly.',
					},
					{
						subheading: 'External Links',
						text: 'Our website may contain links to third-party websites for informational purposes. These links do not signify our endorsement of the content or services provided by these external sites, and we are not responsible for their content or privacy practices.',
					},
				],
			},
			{
				heading: 'Compliance and Legal Standards',
				text: '',
				subsections: [
					{
						subheading: 'Data Protection and Privacy',
						text: 'We are committed to protecting the privacy of our website users. Our data collection and processing practices comply with applicable data protection laws, including the General Data Protection Regulation (GDPR). For more information, please refer to our Privacy Policy.',
					},
					{
						subheading: 'Accessibility',
						text: 'We are dedicated to ensuring that our website is accessible to all users, including those with disabilities. We continuously work to improve the accessibility of our site in line with recognized standards and guidelines.',
					},
					{
						subheading: 'Copyright and Intellectual Property',
						text: 'All content on our website, including text, graphics, logos, and images, is protected by copyright and intellectual property laws. Unauthorized use or reproduction of this content is prohibited.',
					},
				],
			},
			{
				heading: 'Website Security',
				text: '',
				subsections: [
					{
						subheading: 'Data Security',
						text: "We implement robust security measures to protect our website and users' data from unauthorized access, cyberattacks, and other security threats. This includes using encryption, firewalls, and regular security audits.",
					},
					{
						subheading: 'User Responsibilities',
						text: 'Users are responsible for ensuring that they do not introduce viruses or other harmful components to the website. We recommend that users take appropriate precautions, such as using up-to-date antivirus software, when browsing the internet.',
					},
				],
			},
			{
				heading: 'User Engagement and Feedback',
				text: '',
				subsections: [
					{
						subheading: 'User Feedback',
						text: 'We value feedback from our website visitors and clients. If you have any comments, suggestions, or concerns regarding our website or services, please contact us through the provided channels.',
					},
					{
						subheading: 'Comments and Contributions',
						text: 'If our website includes any interactive features, such as comment sections or blogs, we expect users to engage respectfully and in line with our content guidelines. We reserve the right to moderate or remove any content that violates these guidelines.',
					},
				],
			},
			{
				heading: 'Continuous Improvement',
				text: 'We are committed to the continuous improvement of our website. We regularly review and update our website governance practices to ensure they align with industry best practices, legal requirements, and the needs of our users. Feedback from stakeholders plays a crucial role in this ongoing process.',
			},
			{
				heading: 'Contact Information',
				text: 'For any questions or concerns related to the governance of www.cash-vision.nl, or if you need further information, please contact us at:',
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
			title: "Got Questions? We're Here to Help",
			subtitle:
				'Connect with your trusted Indian advisors for any mortgage or tax inquiries in the Netherlands.',
		},
		contactUsInfo: {
			title: 'Come visit us or call us',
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
							heading: 'Opening Hours',
							subheading: `Mon - Fri 9:00 am - 6:00 pm <br /> Sat - Sun Closed`,
						},
					],
				},
				{
					icon: IoCallOutline,
					content: [
						{
							heading: 'Tax & Mortgage',
							subheading: `020-3086761`,
						},
					],
				},
				{
					icon: AiOutlineLock,
					content: [
						{
							heading: 'KVK Number',
							subheading: `87201151`,
						},
						{
							heading: 'Kifid Number',
							subheading: `300.018443`,
						},
						{
							heading: 'AFM License Number',
							subheading: '12049095',
						},
					],
				},
				{
					icon: MdOutlineEmail,
					content: [
						{
							heading: 'Tax',
							subheading: `info@cash-vision.nl`,
						},
						{
							heading: 'Mortgage',
							subheading: `mortgage@cash-vision.nl`,
						},
					],
				},
			],
			secondTitle: 'Follow us on Socials',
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
					title: 'Linkedin',
					link: 'https://www.linkedin.com/company/cash-vision-tax-mortgage-advisors?originalSubdomain=nl',
				},
			],
			thirdTitle: 'Prefer a call?',
			description:
				'You can schedule a call with us at anytime at your preferred time slot. We would love to talk to you.',
			cta: 'Book an Appointment',
		},
		contactForm: {
			title: 'Do you have any question or comments?',
			fields: [
				{ type: 'text', name: 'fName', placeholder: 'First Name' },
				{ type: 'text', name: 'lName', placeholder: 'Last Name' },
				{
					type: 'number',
					name: 'phone',
					placeholder: 'Phone Number',
				},
				{ type: 'email', name: 'email', placeholder: 'Your email' },
				{
					type: 'textarea',
					name: 'message',
					placeholder: 'How can we help?',
				},
			],
			cta: {
				initial: 'Send',
				loading: 'Sending',
				final: 'Sent',
			},
		},
	},
	mortgageInterestProviders: {
		title: 'Find the Right Mortgage Providers for Your Needs',
		subtitle:
			'Browse our comprehensive list of mortgage interest providers tailored for your life in the Netherlands.',
	},
	footer: {
		'About Us': [
			{
				link: 'Team',
				href: '/about-us',
			},
			{
				link: 'Contact Us',
				href: '/contact-us',
			},
		],
		Mortgage: [
			{
				link: 'Calculator',
				href: '/mortgage/maximum-mortgage-calculator',
			},
			{
				link: 'Interest Rates',
				href: '/mortgage/mortgage-interest-rates',
			},
			{
				link: 'Interest Providers',
				href: '/mortgage/providers',
			},
			{
				link: 'Client Login',
				href: 'https://clientportal.cash-vision.nl/login',
			},
			{
				link: 'Knowledge Hub',
				href: '/knowledge-hub/mortgage',
			},
			{
				link: 'Mortgage FAQs',
				href: '/faq/mortgage',
			},
		],
		Tax: [
			{
				link: 'Knowledge Hub',
				href: '/knowledge-hub/tax',
			},
			{
				link: 'Tax FAQs',
				href: '/faq/tax',
			},
		],
		Legalities: [
			{
				link: 'Privacy Policy',
				href: '/privacy-policy',
			},
			{
				link: 'Terms & Conditions',
				href: '/tnc',
			},
			{
				link: 'Disclaimer',
				href: '/disclaimer',
			},
			{
				link: 'Cookie Policy',
				href: 'cookie-policy',
			},
			{
				link: 'Governance',
				href: '/governance',
			},
		],
	},
	bottomFooter: {
		Legalities: [
			{
				link: 'Privacy Policy',
				href: '/privacy-policy',
			},
			{
				link: 'Terms & Conditions',
				href: '/tnc',
			},
			{
				link: 'Disclaimer',
				href: '/disclaimer',
			},
			{
				link: 'Cookie Policy',
				href: 'cookie-policy',
			},
			{
				link: 'Governance',
				href: '/governance',
			},
		],
	},
	tabNavigationLabels: {
		All: 'All',
		Tax: 'Tax',
		Mortgage: 'Mortgage',
	},
}

export default en
