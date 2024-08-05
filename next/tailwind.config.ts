import plugin from 'tailwindcss/plugin'
import type { Config } from 'tailwindcss'

const config: Config = {
	content: ['./src/{app,ui}/**/*.{ts,tsx}'],
	theme: {
		extend: {
			colors: {
				ink: '#000',
				canvas: '#fff',

				accent: '#000',
				btnPrimary: "",
				btnSecondary: "",
				btnDestructive: "",
				btnOutline: "",
				btnGray: "",
			},
			fontFamily: {},
			maxHeight: {
				fold: 'calc(100svh - var(--header-height))',
			},
			backgroundImage: {
				'primary-gradient': 'linear-gradient(186.66deg, #425E8C 5.23%, #2C3F5D 76.44%)',
				'destructive-gradient': 'linear-gradient(116.92deg, #E0B8A9 -1.96%, #B14D29 56.02%)',
				'banner-gradient': "linear-gradient(103.71deg, #F7E8D3 32.55%, #E4B16A 100%)"
			}
		},
	},
	plugins: [
		plugin(function ({ addVariant }) {
			addVariant('header-open', 'body:has(#header-open:checked) &')
			addVariant('header-closed', 'body:has(#header-open:not(:checked)) &')
		}),
	],
	safelist: [{ pattern: /action.*/ }, 'ghost'],
}

export default config
