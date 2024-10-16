import { LanguageProvider } from '@/context/LanguageContext'
import '@/styles/app.css'
import CookieConsent from '@/ui/CookieConsent'
import Footer from '@/ui/footer'
import Header from '@/ui/header'
import SkipToContent from '@/ui/SkipToContent'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { VisualEditing } from 'next-sanity'
import { DM_Sans, Poppins } from 'next/font/google'
import { draftMode } from 'next/headers'
import Script from 'next/script'
import GoogleAnalytics from "@/Analytics/Analytics";

const poppins = Poppins({
	subsets: ['latin', 'latin-ext'],
	weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
})

const dm_sans = DM_Sans({
	subsets: ['latin', 'latin-ext'],
	weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
})

export const metadata: Metadata = {
	icons: {
		icon: ['/favicon.png'],
	},
	title: 'Cash Vision',
}

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
		<head><GoogleAnalytics/></head>
			<body className={`${dm_sans.className} ${poppins.className}`}>
				<LanguageProvider>
					<SkipToContent />
					<Header />
					<CookieConsent />

					<main id="main-content" tabIndex={-1}>
						{children}
					</main>
					<Footer className="bg-beige-light" />
				</LanguageProvider>

				<Analytics />
				<SpeedInsights />
				<Script
					src="//code.tidio.co/6ldousdhdfsvriygosxf1i7xbnzjhuuf.js"
					async
				></Script>
				{draftMode().isEnabled && <VisualEditing />}
			</body>
		</html>
	)
}
