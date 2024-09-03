import { headers } from 'next/headers'

export const staticPagesContent = {
	faq: {
		title: 'FAQs',
		tax: {
			general: [
				{
					heading: 'FAQ 1',
					content: 'Lorem Ipsum',
				},
				{
					heading: 'FAQ 2',
					content: 'Lorem Ipsum',
				},
			],
			'income-tax': [
				{
					heading: 'FAQ 3',
					content: 'Lorem Ipsum',
				},
			],
		},
		mortgage: {
			general: [
				{
					heading: 'FAQ 1',
					content: 'Lorem Ipsum',
				},
				{
					heading: 'FAQ 2',
					content: 'Lorem Ipsum',
				},
			],
			expat: [
				{
					heading: 'FAQ 3',
					content: 'Lorem Ipsum',
				},
			],
		},
	},
	tnc: {
		title: 'Terms and Conditions',
		content: [
			{
				heading: 'Introduction',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
			},
			{
				heading: 'Intellectual Property Rights',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
			},
			{
				heading: 'Restrictions',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
			},
		],
	},
	privacyPolicy: {
		title: 'Privacy Policy',
		content: [
			{
				heading: 'Introduction',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
			},
			{
				heading: 'Information We Collect',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
				subsections: [
					{
						subheading: 'Personal Information',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
					},
					{
						subheading: 'Usage Data',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
					},
				],
			},
			{
				heading: 'How We Use Your Information',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.',
			},
			{
				heading: 'Sharing Your Information',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lacinia arcu et nulla. Nulla vitae mauris non felis mollis faucibus.',
			},
			{
				heading: 'Security of Your Information',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sed felis eget velit aliquet sagittis id consectetur purus.',
			},
			{
				heading: 'Your Data Protection Rights',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue, quam velit venenatis sem.',
				subsections: [
					{
						subheading: 'Right to Access',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla aliquet, metus id luctus aliquet, tortor velit posuere nunc, at venenatis felis orci in risus.',
					},
					{
						subheading: 'Right to Rectification',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare lacinia nulla, eget tincidunt nunc posuere ut.',
					},
					{
						subheading: 'Right to Erasure',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus imperdiet, nulla et dictum interdum, nisi lorem egestas odio.',
					},
					{
						subheading: 'Right to Restrict Processing',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed id justo ultricies sapien fermentum fringilla.',
					},
					{
						subheading: 'Right to Data Portability',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel gravida arcu. Vestibulum feugiat, sapien ultrices fermentum congue, quam velit venenatis sem.',
					},
					{
						subheading: 'Right to Object',
						text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla aliquet, metus id luctus aliquet, tortor velit posuere nunc, at venenatis felis orci in risus.',
					},
				],
			},
			{
				heading: 'Changes to This Privacy Policy',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
			},
			{
				heading: 'Contact Us',
				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
			},
		],
	},
	cookiePolicy: {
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
						text: `0639406777`,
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
						text: `0639406777`,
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
						text: `0639406777`,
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
		title: 'Governance',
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
}
