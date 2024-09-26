import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const config: Config = {
	content: ['./src/{app,ui}/**/*.{ts,tsx}'],
	theme: {
		extend: {
			colors: {
				ink: '#000',
				canvas: '#fff',

				accent: '#000',
				btnPrimary: '',
				btnSecondary: '',
				btnDestructive: '',
				btnOutline: '',
				btnGray: '',

				lightBrown: '#E6AA94',
				darkBrown: '#6A2E19',

				categoryBrown: "#472F0D",

				lightBlue: '#EBF2F7',
				blue: '#C4D9E6',
				darkBlue: '#2C3F5D',
				footerBlue: "#1E0E62",
				darkBlue900: "#121925",
				blue300: "#C4D9E6",
				blue700: "#5691B8",

				lightGray: 'rgba(21, 20, 57, 0.4)',
				beige: 'rgba(253, 250, 246, 1)',
				"beige-light": 'rgba(252, 246, 237, 1)',
				"beige-dark": 'rgba(212, 140, 39, 1)',
				beige200: "rgba(252, 246, 237, 1)",
				beige500: "rgba(247, 232, 211, 1)",
				beige550: 'rgba(241, 214, 177, 1)',
				beige600: "rgba(228, 177, 106, 1)",
				beige700: "rgba(212, 140, 39, 1)",
				brown0:"rgba(250, 238, 234, 1)",
				brown200: "rgba(230, 170, 148, 1)",
				brown300: "rgba(220, 136, 105, 1)",
				brown500: "rgba(177, 77, 41, 1)",
			},
			clipPath: { 'wavy-corner': 'polygon(0 0, 250px 0, 290px 20px, 250px 40px, 290px 60px, 250px 80px, 290px 100px, 300px 200px, 0 200px)', },
			padding: {
				sides: "125px",
				mobileSides: "40px"
			},
			fontFamily: {
				poppins: ['Poppins', 'sans-serif'],
				dm_Sans: ['DM Sans', 'sans-serif'],
				product_sans: ['Product Sans', 'sans-serif'],
			},
			maxHeight: {
				fold: 'calc(100svh - var(--header-height))',
			},
			backgroundImage: {
				'primary-gradient':
					'linear-gradient(186.66deg, #425E8C 5.23%, #2C3F5D 76.44%)',
				'destructive-gradient':
					'linear-gradient(116.92deg, #E0B8A9 -1.96%, #B14D29 56.02%)',
				'banner-gradient': 'linear-gradient(103.71deg, rgba(247, 232, 211, 1) 20%, #F7E8D3 40%, #E4B16A 100%)',

				'banner-gradient-reversed':
					'linear-gradient(103.71deg, #F7E8D3 23.44%, rgba(173, 162, 148, 0) 100%)',
			},
			boxShadow: {
				all: '0 4px 12px rgba(0, 0, 0, 0.04), 0 -4px 12px rgba(0, 0, 0, 0.04), 4px 0 12px rgba(0, 0, 0, 0.04), -4px 0 12px rgba(0, 0, 0, 0.04)',
				'inset-custom': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)',
				footer: "0 0 10px rgba(0,0,0,0.1)"
			},
		},
	},
	plugins: [
		plugin(function ({ addVariant }) {
			addVariant('header-open', 'body:has(#header-open:checked) &')
			addVariant('header-closed', 'body:has(#header-open:not(:checked)) &')
		}),
		plugin(function ({ addUtilities }) {
			addUtilities({
				'.clip-wavy-corner': {
					clipPath: 'polygon(0 0, 250px 0, 290px 20px, 250px 40px, 290px 60px, 250px 80px, 290px 100px, 300px 200px, 0 200px)',
				},
			});
		}),
	],
	safelist: [{ pattern: /action.*/ }, 'ghost'],
}

export default config
