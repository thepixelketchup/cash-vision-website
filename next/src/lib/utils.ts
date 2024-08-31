import { twMerge } from 'tailwind-merge'
import { clsx, type ClassValue } from 'clsx'

export const cx = (...classNames: string[]) =>
	classNames.filter(Boolean).join(" ");

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function nl2br(str?: string) {
	if (!str) return ''
	return str.split('\n').join('<br>')
}

export function slug(str: string) {
	return str
		.toLowerCase()
		.replace(/[\s\W]+/g, '-')
		.replace(/^-+/, '')
		.replace(/-+$/, '')
}

export const formatSubcategoryName = (name: string) => {
	return name.includes('-')
		? name
			.split('-')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ')
		: name.charAt(0).toUpperCase() + name.slice(1)
}

export const importAllImages = (r: any): Record<string, string> => {
	let images: Record<string, string> = {};
	r.keys().forEach((item: string) => {
		images[item.replace('./', '')] = r(item).default;
	});
	return images;
}