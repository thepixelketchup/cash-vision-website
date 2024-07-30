import React from 'react'

interface Content {
	heading: string
	text: string
	subsections?: { subheading: string; text: string }[]
}

interface StaticPageProps {
	title: string
	content: Content[]
}

const StaticPage: React.FC<StaticPageProps> = ({ title, content }) => {
	return (
		<div className="mx-auto max-w-4xl p-4">
			<h1 className="mb-6 text-3xl font-bold">{title}</h1>
			{content.map((section, index) => (
				<div key={index} className="mb-6">
					<h2 className="mb-2 text-2xl font-semibold">{section.heading}</h2>
					<p className="mb-4">{section.text}</p>
					{section.subsections && (
						<div className="ml-4">
							{section.subsections.map((subsection, subIndex) => (
								<div key={subIndex} className="mb-4">
									<h3 className="mb-1 text-xl font-medium">
										{subsection.subheading}
									</h3>
									<p>{subsection.text}</p>
								</div>
							))}
						</div>
					)}
				</div>
			))}
		</div>
	)
}

export default StaticPage
