'use client'

import en from '@/locales/en'
import nl from '@/locales/nl'
import React, {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react'

type Translations = typeof en | typeof nl

interface LanguageContextProps {
	language: String
	translations: Translations
	switchLanguage: (lang: string) => void
}

const LanguageContext = createContext<LanguageContextProps | undefined>(
	undefined,
)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
	const [language, setLanguage] = useState<string>('en')
	const [translations, setTranslations] = useState<Translations>(en)

	const switchLanguage = (lang: string) => {
		setLanguage(lang)
		setTranslations(lang === 'en' ? en : nl)
		localStorage.setItem('preferredLanguage', lang)
	}

	useEffect(() => {
		const storedLanguage = localStorage.getItem('preferredLanguage')
		if (storedLanguage) {
			switchLanguage(storedLanguage)
		}
	}, [])

	return (
		<LanguageContext.Provider
			value={{ language, translations, switchLanguage }}
		>
			{children}
		</LanguageContext.Provider>
	)
}

export const useLanguage = (): LanguageContextProps => {
	const context = useContext(LanguageContext)
	if (!context) {
		throw new Error('useLanguage must be used within a LanguageProvider')
	}
	return context
}
